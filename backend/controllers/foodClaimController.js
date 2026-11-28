import FoodListing from '../models/FoodListing.js'
import Claim from '../models/Claim.js'

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Initial seed helper to populate sample listings matching the Figma design
export const seedSampleFoodListings = async () => {
  const count = await FoodListing.countDocuments()
  if (count === 0) {
    await FoodListing.insertMany([
      {
        foodName: 'Chicken biryani',
        foodCategory: 'Cooked Meal',
        donorName: 'Dhanmondi Kitchen',
        quantity: '40 servings',
        servingsCount: 40,
        pickupLocation: 'Dhanmondi - 1.2 km',
        pickupDeadline: 'By 9:00 PM',
        freshnessNote: 'Prepared today - Safe to share',
        status: 'Available',
      },
      {
        foodName: 'Fresh bread & rolls',
        foodCategory: 'Bakery',
        donorName: 'Bread & Beyond',
        quantity: '50 portions',
        servingsCount: 50,
        pickupLocation: 'Dhanmondi - 1.8 km',
        pickupDeadline: 'By 8:30 PM',
        freshnessNote: 'Prepared today - Safe to share',
        status: 'Available',
      },
      {
        foodName: 'Rice & vegetable curry',
        foodCategory: 'Vegetarian',
        donorName: 'Community Table',
        quantity: '30 servings',
        servingsCount: 30,
        pickupLocation: 'Kalabagan - 2.4 km',
        pickupDeadline: 'By 9:30 PM',
        freshnessNote: 'Prepared today - Safe to share',
        status: 'Available',
      },
    ])
    console.log('Sample food listings seeded successfully!')
  }
}

// @desc    Get food listings (defaults to Available; supports ?status=Claimed|All)
// @route   GET /api/food/available
export const getAvailableFoodListings = async (req, res) => {
  try {
    const { category, search, status } = req.query
    const filter = {}

    if (status && status !== 'All') {
      filter.status = status
    } else if (!status) {
      filter.status = 'Available'
    }

    if (category && category !== 'All food types') {
      filter.foodCategory = category
    }

    if (search && search.trim()) {
      const safeRegex = { $regex: escapeRegex(search.trim()), $options: 'i' }
      filter.$or = [{ foodName: safeRegex }, { donorName: safeRegex }]
    }

    const listings = await FoodListing.find(filter).sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      count: listings.length,
      data: listings,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Submit a claim for an available food listing (NGO action)
// @route   POST /api/claims/request
export const submitFoodClaim = async (req, res) => {
  try {
    const { foodListingId, ngoName, requestedServings, notes } = req.body
    const trimmedNgo = (ngoName || '').trim()

    if (!trimmedNgo) {
      return res.status(400).json({
        success: false,
        message: 'NGO name is required to submit a claim.',
      })
    }

    if (!foodListingId || foodListingId.length !== 24) {
      return res.status(400).json({
        success: false,
        message: 'Valid foodListingId is required.',
      })
    }

    const foodItem = await FoodListing.findById(foodListingId)
    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: 'Food listing not found.',
      })
    }

    if (foodItem.status !== 'Available') {
      return res.status(409).json({
        success: false,
        message: `This listing is already ${foodItem.status} and cannot be claimed.`,
      })
    }

    // Prevent duplicate active Pending claim by the same NGO on the same listing
    const existingPending = await Claim.findOne({
      foodListingId: foodItem._id,
      ngoName: trimmedNgo,
      status: 'Pending',
    })

    if (existingPending) {
      return res.status(409).json({
        success: false,
        message: `You already have an active pending claim (${existingPending.claimReference}) for this listing.`,
      })
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000)
    const claimReference = `RQ-${randomSuffix}`

    const newClaim = await Claim.create({
      foodListingId: foodItem._id,
      ngoName: trimmedNgo,
      claimReference,
      requestedServings: requestedServings || foodItem.servingsCount,
      notes: notes || 'Standard NGO relief pickup',
      status: 'Pending',
    })

    return res.status(201).json({
      success: true,
      message: 'Claim request submitted and pending donor confirmation.',
      data: newClaim,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Get claims by NGO name (strictly filtered by ngoName)
// @route   GET /api/claims/ngo or /api/claims/ngo/:ngoName
export const getNgoClaims = async (req, res) => {
  try {
    let ngo = req.params.ngoName || req.query.ngoName || ''
    if (ngo.includes(':') || ngo === 'undefined') {
      ngo = ''
    }

    const filter = ngo ? { ngoName: ngo.trim() } : {}

    const claims = await Claim.find(filter)
      .populate('foodListingId')
      .sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      count: claims.length,
      data: claims,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Get all pending (or filtered) claims for Donor Review
// @route   GET /api/claims/review-queue
export const getDonorReviewQueue = async (req, res) => {
  try {
    const { status } = req.query
    const filter = status ? { status } : { status: 'Pending' }

    const claims = await Claim.find(filter)
      .populate('foodListingId')
      .sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      count: claims.length,
      data: claims,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Review & Confirm/Reject claim (Donor action)
// @route   PATCH /api/claims/review or /api/claims/:id/review
export const reviewClaim = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    if (!['Confirmed', 'Rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Review status must be either "Confirmed" or "Rejected".',
      })
    }

    let claim = null
    if (id && id.length === 24) {
      claim = await Claim.findById(id)
    }

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: 'Claim not found.',
      })
    }

    if (claim.status !== 'Pending') {
      return res.status(400).json({
        success: false,
        message: `Cannot review this claim because it is already ${claim.status}.`,
      })
    }

    const foodItem = await FoodListing.findById(claim.foodListingId)
    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: 'Associated food listing not found.',
      })
    }

    if (status === 'Confirmed') {
      if (foodItem.status !== 'Available') {
        return res.status(409).json({
          success: false,
          message: `Cannot confirm because listing is already ${foodItem.status}.`,
        })
      }

      claim.status = 'Confirmed'
      await claim.save()

      // Move listing from Available to Claimed
      foodItem.status = 'Claimed'
      await foodItem.save()

      // Auto-reject any other pending claims for the same listing
      await Claim.updateMany(
        {
          foodListingId: foodItem._id,
          _id: { $ne: claim._id },
          status: 'Pending',
        },
        { status: 'Rejected' }
      )
    } else {
      claim.status = 'Rejected'
      await claim.save()
    }

    return res.status(200).json({
      success: true,
      message:
        status === 'Confirmed'
          ? 'Claim confirmed! Food listing moved from Available to Claimed.'
          : 'Claim rejected. Food listing remains Available.',
      data: claim,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Cancel an active claim (NGO action)
// @route   PATCH /api/claims/cancel or /api/claims/:id/cancel
export const cancelClaim = async (req, res) => {
  try {
    const { id } = req.params

    let claim = null
    if (id && id.length === 24) {
      claim = await Claim.findById(id)
    }

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: 'Claim not found.',
      })
    }

    if (claim.status !== 'Pending' && claim.status !== 'Confirmed') {
      return res.status(400).json({
        success: false,
        message: `Cannot cancel a claim that is already ${claim.status}.`,
      })
    }

    const wasConfirmed = claim.status === 'Confirmed'
    claim.status = 'Cancelled'
    await claim.save()

    // Restore listing to Available if this claim had locked it as Claimed
    if (wasConfirmed) {
      await FoodListing.findByIdAndUpdate(claim.foodListingId, {
        status: 'Available',
      })
    }

    return res.status(200).json({
      success: true,
      message: wasConfirmed
        ? 'Claim cancelled and food listing restored to Available.'
        : 'Pending claim cancelled.',
      data: claim,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}
