
import { Routes, Route, Link } from 'react-router-dom'

import Login from './pages/Login'
import Register from './pages/Register'

import ThemeToggle from './components/dashboard/ThemeToggle'
import DashboardLayout from './components/dashboard/DashboardLayout'

import CommonDashboard from './pages/dashboard/CommonDashboard.jsx'

// ======================================
// HOMEPAGE
// ======================================

function Home() {
  return (
    <div className="
      min-h-screen
      bg-[#F3EBDD] dark:bg-[#171D19]
      flex items-center justify-center
      px-4 py-10
      transition-colors duration-300
    ">

      {/* Theme Toggle */}
      <div className="fixed top-5 right-5 z-50">
        <ThemeToggle />
      </div>

      {/* Homepage Card */}
      <div className="
        bg-[#FFFCF5] dark:bg-[#202923]
        border border-[#E8DDC9] dark:border-[#3D4A40]
        w-full max-w-3xl
        rounded-3xl shadow-xl
        px-6 py-12 sm:px-12 sm:py-16
        text-center
        transition-colors duration-300
      ">

        <div className="text-6xl mb-5">
          🌱
        </div>

        <h1 className="
          text-5xl sm:text-6xl font-bold
          text-[#237A45] dark:text-[#A5D6A7]
          tracking-tight
        ">
          ResQMeal
        </h1>

        <p className="
          text-[#7A756A] dark:text-[#A8B5A9]
          text-lg sm:text-2xl mt-4
        ">
          Smart Surplus Food Rescue Network
        </p>

        <div className="
          w-20 h-1 bg-[#6B8F71]
          rounded-full mx-auto mt-7
        " />

        <p className="
          text-[#625E54] dark:text-[#E0E6DF]
          text-base sm:text-xl
          leading-relaxed mt-8 max-w-xl mx-auto
        ">
          Connecting surplus food with people who need it.
          Together, we can reduce food waste and fight hunger.
        </p>

        {/* Navigation Buttons */}
        <div className="
          flex flex-col sm:flex-row
          justify-center items-center
          gap-5 mt-10
        ">

          <Link
            to="/login"
            className="
              w-full sm:w-44
              bg-[#237A45] dark:bg-[#39834D]
              text-white py-4 rounded-xl
              font-semibold text-lg
              hover:bg-[#195D34] dark:hover:bg-[#4B9A5E]
              hover:shadow-lg
              transition-all duration-300
            "
          >
            Login
          </Link>

          <Link
            to="/register"
            className="
              w-full sm:w-44
              border-2 border-[#6B8F71] dark:border-[#81C784]
              text-[#237A45] dark:text-[#A5D6A7]
              py-4 rounded-xl
              font-semibold text-lg
              hover:bg-[#F3EBDD] dark:hover:bg-[#293A30]
              transition-all duration-300
            "
          >
            Register
          </Link>

        </div>

        <p className="
          text-[#A49A87] dark:text-[#A8B5A9]
          text-sm mt-12
        ">
          ResQMeal – Food for everyone. Waste for no one.
        </p>

      </div>
    </div>
  )
}


// ======================================
// COMING SOON PAGE
// ======================================

function ComingSoon() {
  return (
    <div className="
      min-h-[60vh]
      bg-[#F3EBDD] dark:bg-[#171D19]
      transition-colors duration-300
    ">

      <div className="
        bg-[#FFFCF5] dark:bg-[#202923]
        border border-[#E8DDC9] dark:border-[#3D4A40]
        rounded-2xl p-8 sm:p-12
        shadow-sm
        transition-colors duration-300
      ">

        <div className="text-4xl mb-5">
          🚧
        </div>

        <h2 className="
          text-2xl sm:text-3xl font-bold
          text-[#237A45] dark:text-[#A5D6A7]
        ">
          Coming Soon
        </h2>

        <p className="
          text-[#7A756A] dark:text-[#A8B5A9]
          mt-4 leading-relaxed
        ">
          This feature will be developed as part of the ResQMeal modules.
        </p>

        <Link
          to="/dashboard"
          className="
            inline-block mt-6
            font-semibold
            text-[#237A45] dark:text-[#A5D6A7]
            hover:underline
          "
        >
          ← Back to Dashboard
        </Link>

      </div>

    </div>
  )
}


// ======================================
// APPLICATION ROUTES
// ======================================

function App() {
  return (
    <Routes>

      {/* Public Pages */}
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />


      {/* Common Dashboard */}
      <Route
        path="/dashboard"
        element={<DashboardLayout />}
      >

        {/* Main Dashboard */}
        <Route
          index
          element={<CommonDashboard />}
        />

        {/* Common Navigation Pages */}
        <Route path="food" element={<ComingSoon />} />

        <Route path="map" element={<ComingSoon />} />

        <Route path="how-it-works" element={<ComingSoon />} />

        <Route path="impact" element={<ComingSoon />} />

        <Route path="my-workspace" element={<ComingSoon />} />

        <Route path="profile" element={<ComingSoon />} />

        <Route path="notifications" element={<ComingSoon />} />

        <Route path="settings" element={<ComingSoon />} />

      </Route>

    </Routes>
  )
}

export default App
