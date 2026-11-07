
import { useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import ThemeToggle from './ThemeToggle'

function Navbar({ role, onMenuClick }) {

  const [showProfile, setShowProfile] = useState(false)
  const { isDark } = useTheme()

  const roleNames = {
    donor: 'Donor',
    ngo: 'NGO',
    volunteer: 'Volunteer',
    admin: 'Admin',
  }

  const roleName = roleNames[role] || 'User'

  return (
    <header className="
      bg-[#FFFCF5] dark:bg-[#202923]
      border-b border-[#E8DDC9] dark:border-[#3D4A40]
      px-5 sm:px-8 py-4
      flex items-center justify-between
    ">

      {/* Left side */}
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
            Dashboard
          </h2>

          <p className="text-xs text-[#7A756A] dark:text-[#A8B5A9]">
            Welcome to your {roleName} workspace
          </p>
        </div>

      </div>

      {/* Right side */}
      <div className="flex items-center gap-3 sm:gap-4">

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="text-xl text-[#237A45] dark:text-[#A5D6A7]"
        >
          ♧
        </button>

        {/* Profile */}
        <div className="relative">

          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2"
          >

            <div className="w-10 h-10 rounded-full bg-[#E8F0E8] dark:bg-[#35483A] flex items-center justify-center text-xl">
              👤
            </div>

            <span className="hidden sm:block text-sm font-semibold text-[#625E54] dark:text-[#E0E6DF]">
              {roleName}
            </span>

            <span className="text-[#7A756A] dark:text-[#A8B5A9]">⌄</span>

          </button>

          {showProfile && (
            <div className="
              absolute right-0 top-14 w-44
              bg-white dark:bg-[#29342D]
              border border-[#E8DDC9] dark:border-[#3D4A40]
              rounded-xl shadow-lg z-50 p-2
            ">

              <button
                onClick={() => setShowProfile(false)}
                className="w-full text-left px-3 py-2 rounded-lg text-sm text-[#625E54] dark:text-[#E0E6DF] hover:bg-[#F3EBDD] dark:hover:bg-[#35483A]"
              >
                My Profile
              </button>

              <button
                onClick={() => setShowProfile(false)}
                className="w-full text-left px-3 py-2 rounded-lg text-sm text-[#625E54] dark:text-[#E0E6DF] hover:bg-[#F3EBDD] dark:hover:bg-[#35483A]"
              >
                Settings
              </button>

            </div>
          )}

        </div>

      </div>

    </header>
  )
}

export default Navbar
