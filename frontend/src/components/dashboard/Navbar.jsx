
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

function Navbar({ onMenuClick }) {

  const [showProfile, setShowProfile] = useState(false)

  const navigate = useNavigate()

  // Handle Logout
  const handleLogout = () => {

    // Remove authentication information
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')

    // Close profile menu
    setShowProfile(false)

    // Redirect to homepage
    navigate('/', { replace: true })
  }

  return (
    <header className="
      bg-[#FFFCF5] dark:bg-[#202923]
      border-b border-[#E8DDC9] dark:border-[#3D4A40]
      px-5 sm:px-8 py-4
      flex items-center justify-between
      transition-colors duration-300
    ">

      {/* Left Side */}
      <div className="flex items-center gap-4">

        <button
          onClick={onMenuClick}
          className="lg:hidden text-2xl text-[#237A45] dark:text-[#A5D6A7]"
          aria-label="Open navigation"
        >
          ☰
        </button>

        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#237A45] dark:text-[#A5D6A7]">
            ResQMeal Dashboard
          </h2>

          <p className="text-xs text-[#7A756A] dark:text-[#A8B5A9]">
            Smart Surplus Food Rescue Network
          </p>
        </div>

      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3 sm:gap-4">

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="text-xl text-[#237A45] dark:text-[#A5D6A7]"
        >
          🔔
        </button>

        {/* Account Menu */}
        <div className="relative">

          <button
            type="button"
            onClick={() => setShowProfile(!showProfile)}
            aria-expanded={showProfile}
            className="flex items-center gap-2"
          >

            <div className="
              w-10 h-10 rounded-full
              bg-[#E8F0E8] dark:bg-[#35483A]
              flex items-center justify-center text-xl
            ">
              👤
            </div>

            <span className="hidden sm:block text-sm font-semibold text-[#625E54] dark:text-[#E0E6DF]">
              My Account
            </span>

            <span className="text-[#7A756A] dark:text-[#A8B5A9]">
              ⌄
            </span>

          </button>

          {/* Dropdown */}
          {showProfile && (

            <div className="
              absolute right-0 top-14 w-52
              bg-[#FFFCF5] dark:bg-[#202923]
              border border-[#E8DDC9] dark:border-[#3D4A40]
              rounded-xl shadow-lg z-50 p-2
            ">

              <button
                type="button"
                onClick={() => {
                  setShowProfile(false)
                  navigate('/dashboard/profile')
                }}
                className="
                  w-full text-left px-3 py-3 rounded-lg text-sm
                  text-[#625E54] dark:text-[#E0E6DF]
                  hover:bg-[#F3EBDD] dark:hover:bg-[#35483A]
                "
              >
                👤 My Profile
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowProfile(false)
                  navigate('/dashboard/settings')
                }}
                className="
                  w-full text-left px-3 py-3 rounded-lg text-sm
                  text-[#625E54] dark:text-[#E0E6DF]
                  hover:bg-[#F3EBDD] dark:hover:bg-[#35483A]
                "
              >
                ⚙️ Settings
              </button>

              <div className="border-t border-[#E8DDC9] dark:border-[#3D4A40] my-2" />

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="
                  w-full text-left px-3 py-3 rounded-lg text-sm
                  font-semibold
                  text-red-600 dark:text-red-400
                  hover:bg-red-50 dark:hover:bg-red-950
                  transition-colors
                "
              >
                🚪 Logout
              </button>

            </div>

          )}

        </div>

      </div>

    </header>
  )
}

export default Navbar
