import LandingNavbar from './LandingNavbar'
import Hero from './Hero'

function Home() {
  return (
    <main className="min-h-screen bg-[#F3EBDD] dark:bg-[#171D19] transition-colors duration-300">

      <LandingNavbar />

      <Hero />

    </main>
  )
}

export default Home