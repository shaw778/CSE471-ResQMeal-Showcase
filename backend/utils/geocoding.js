// Address lookup with two free OpenStreetMap-based providers.
//
// Photon is tried first and Nominatim second. Hosted apps often share an
// outbound IP, so one provider can rate-limit requests even when the app
// itself is making very few. Falling back to the other provider keeps
// typed-address food posting working in that situation.

const PHOTON_SEARCH_URL = 'https://photon.komoot.io/api/'
const PHOTON_REVERSE_URL = 'https://photon.komoot.io/reverse'
const NOMINATIM_SEARCH_URL = 'https://nominatim.openstreetmap.org/search'
const NOMINATIM_REVERSE_URL = 'https://nominatim.openstreetmap.org/reverse'

// Nominatim's usage policy asks for an identifying user agent with contact.
const USER_AGENT =
  'ResQMeal/1.0 (BRAC University CSE471 academic project; contact: masfiquilislam77@gmail.com)'

const REQUEST_TIMEOUT_MS = 5000
const CACHE_TTL_MS = 24 * 60 * 60 * 1000
const CACHE_LIMIT = 500

const cache = new Map()

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const cacheGet = (key) => {
  const entry = cache.get(key)
  if (!entry) return undefined
  if (Date.now() - entry.at > CACHE_TTL_MS) {
    cache.delete(key)
    return undefined
  }
  // Refresh insertion order so frequently used entries survive trimming.
  cache.delete(key)
  cache.set(key, entry)
  return entry.value
}

const cacheSet = (key, value) => {
  cache.set(key, { at: Date.now(), value })
  while (cache.size > CACHE_LIMIT) {
    cache.delete(cache.keys().next().value)
  }
}

const fetchJsonOnce = async (url) => {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  try {
    const response = await fetch(url, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
      signal: controller.signal,
    })
    if (!response.ok) {
      const error = new Error(`HTTP ${response.status}`)
      error.status = response.status
      throw error
    }
    return await response.json()
  } finally {
    clearTimeout(timer)
  }
}

// One retry for transient failures (network, timeout, 429, 5xx).
const fetchJson = async (url) => {
  try {
    return await fetchJsonOnce(url)
  } catch (error) {
    const transient =
      !error.status || error.status === 429 || error.status >= 500
    if (!transient) throw error
    await sleep(400)
    return fetchJsonOnce(url)
  }
}

const uniqueParts = (parts) => {
  const seen = new Set()
  return parts.filter((part) => {
    const value = String(part || '').trim()
    if (!value || seen.has(value.toLowerCase())) return false
    seen.add(value.toLowerCase())
    return true
  })
}

const photonLabel = (properties = {}) =>
  uniqueParts([
    properties.name,
    properties.housenumber && properties.street
      ? `${properties.housenumber} ${properties.street}`
      : properties.street,
    properties.district,
    properties.city,
    properties.county,
    properties.state,
    properties.postcode,
    properties.country,
  ]).join(', ')

const searchPhoton = async (address, limit) => {
  const url = new URL(PHOTON_SEARCH_URL)
  url.searchParams.set('q', address)
  url.searchParams.set('limit', String(limit))
  url.searchParams.set('lang', 'en')
  // Bias ranking toward Dhaka without excluding matches elsewhere.
  url.searchParams.set('lat', '23.8103')
  url.searchParams.set('lon', '90.4125')

  const data = await fetchJson(url)
  const results = (data.features || [])
    .map((feature) => {
      const [lng, lat] = feature.geometry?.coordinates || []
      return {
        label: photonLabel(feature.properties),
        lat: Number(lat),
        lng: Number(lng),
        countryCode: feature.properties?.countrycode,
      }
    })
    .filter(
      (item) =>
        item.label && Number.isFinite(item.lat) && Number.isFinite(item.lng),
    )

  // Prefer Bangladesh matches when the provider returns a mix.
  results.sort(
    (a, b) =>
      Number(b.countryCode === 'BD') - Number(a.countryCode === 'BD'),
  )
  return results.map(({ countryCode, ...item }) => item)
}

const searchNominatim = async (address, limit) => {
  const url = new URL(NOMINATIM_SEARCH_URL)
  url.searchParams.set('q', address)
  url.searchParams.set('format', 'jsonv2')
  url.searchParams.set('limit', String(limit))
  url.searchParams.set('countrycodes', 'bd')

  const results = await fetchJson(url)
  if (!Array.isArray(results)) return []
  return results
    .map((item) => ({
      label: item.display_name,
      lat: Number(item.lat),
      lng: Number(item.lon),
    }))
    .filter(
      (item) =>
        item.label && Number.isFinite(item.lat) && Number.isFinite(item.lng),
    )
}

// Address -> [{ label, lat, lng }]. Throws only if every provider fails.
export const searchAddress = async (address, limit = 5) => {
  const query = String(address || '').trim()
  if (!query) return []

  const key = `search:${limit}:${query.toLowerCase()}`
  const cached = cacheGet(key)
  if (cached) return cached

  const providers = [
    ['Photon', searchPhoton],
    ['Nominatim', searchNominatim],
  ]
  let lastError

  for (const [name, search] of providers) {
    try {
      const results = await search(query, limit)
      if (results.length) {
        cacheSet(key, results)
        return results
      }
      // A successful empty answer from one provider may still be found
      // by the other, so keep going.
    } catch (error) {
      lastError = error
      console.error(`Geocoding via ${name} failed:`, error.message)
    }
  }

  if (lastError) throw new Error('Geocoding service unavailable.')
  cacheSet(key, [])
  return []
}

const reversePhoton = async (lat, lng) => {
  const url = new URL(PHOTON_REVERSE_URL)
  url.searchParams.set('lat', String(lat))
  url.searchParams.set('lon', String(lng))
  url.searchParams.set('lang', 'en')

  const data = await fetchJson(url)
  const feature = data.features?.[0]
  return feature ? photonLabel(feature.properties) : ''
}

const reverseNominatim = async (lat, lng) => {
  const url = new URL(NOMINATIM_REVERSE_URL)
  url.searchParams.set('lat', String(lat))
  url.searchParams.set('lon', String(lng))
  url.searchParams.set('format', 'jsonv2')

  const result = await fetchJson(url)
  return result.display_name || ''
}

// Coordinates -> address string, or '' when no provider knows the place.
// Throws only if every provider fails.
export const reverseAddress = async (lat, lng) => {
  const key = `reverse:${Number(lat).toFixed(5)},${Number(lng).toFixed(5)}`
  const cached = cacheGet(key)
  if (cached !== undefined) return cached

  const providers = [
    ['Photon', reversePhoton],
    ['Nominatim', reverseNominatim],
  ]
  let lastError

  for (const [name, reverse] of providers) {
    try {
      const address = await reverse(lat, lng)
      if (address) {
        cacheSet(key, address)
        return address
      }
    } catch (error) {
      lastError = error
      console.error(`Reverse geocoding via ${name} failed:`, error.message)
    }
  }

  if (lastError) throw new Error('Reverse geocoding service unavailable.')
  cacheSet(key, '')
  return ''
}
