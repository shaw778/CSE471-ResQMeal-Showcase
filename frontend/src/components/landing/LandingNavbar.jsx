
import { Link } from 'react-router-dom'
import {
  Sun,
  Moon,
  Menu,
  X,
  Sprout
} from 'lucide-react'
import { useState } from 'react'
import { useTheme } from '../../context/ThemeContext'

function LandingNavbar() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  const isDark = theme === 'dark'

  return (
    <nav className="
      sticky top-0 z-50
      bg-[#F3EBDD]/95 dark:bg-[#171D19]/95
      backdrop-blur-md
      border-b border-[#E8DDC9] dark:border-[#3D4A40]
      transition-colors duration-300
    ">

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">

            <Sprout
              size={42}
              strokeWidth={2}
              className="text-[#237A45] dark:text-[#A5D6A7]"
              aria-hidden="true"
            />

            <span className="
              text-2xl sm:text-3xl font-extrabold tracking-tight
              text-[#237A45] dark:text-[#A5D6A7]
            ">
              ResQMeal
            </span>

          </Link>


          {/* Desktop Navigation */}
          <div className="
            hidden md:flex items-center gap-8
            text-sm font-semibold
          ">

            <a
              href="#how-it-works"
              className="text-[#625E54] dark:text-[#E0E6DF] hover:text-[#237A45] dark:hover:text-[#A5D6A7] transition"
            >
              How it works
            </a>

            <a
              href="#roles"
              className="text-[#625E54] dark:text-[#E0E6DF] hover:text-[#237A45] dark:hover:text-[#A5D6A7] transition"
            >
              Who it's for
            </a>

            <a
              href="#impact"
              className="text-[#625E54] dark:text-[#E0E6DF] hover:text-[#237A45] dark:hover:text-[#A5D6A7] transition"
            >
              Impact
            </a>

          </div>


          {/* Right Side */}
          <div className="flex items-center gap-3 sm:gap-4">

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="
                w-10 h-10 rounded-full
                flex items-center justify-center
                text-[#237A45] dark:text-[#A5D6A7]
                hover:bg-[#E8E1D5] dark:hover:bg-[#293A30]
                transition
              "
            >
              {isDark
                ? <Sun size={20} strokeWidth={1.8} />
                : <Moon size={20} strokeWidth={1.8} />
              }
            </button>


            {/* Login */}
            <Link
              to="/login"
              className="
                hidden sm:block text-sm font-semibold
                text-[#625E54] dark:text-[#E0E6DF]
                hover:text-[#237A45] dark:hover:text-[#A5D6A7]
                transition
              "
            >
              Log in
            </Link>


            {/* Join */}
            <Link
              to="/register"
              className="
                bg-[#237A45] hover:bg-[#195D34]
                text-white px-5 py-2.5
                rounded-xl text-sm font-semibold
                transition
              "
            >
              Join
            </Link>


            {/* Mobile Menu */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="
                md:hidden
                text-[#237A45] dark:text-[#A5D6A7]
                p-1
              "
            >
              {menuOpen
                ? <X size={23} />
                : <Menu size={23} />
              }
            </button>

          </div>

        </div>


        {/* Mobile Navigation */}
        {menuOpen && (

          <div className="
            md:hidden flex flex-col gap-4
            pt-5 pb-2 text-sm font-semibold
            border-t border-[#E8DDC9] dark:border-[#3D4A40]
            mt-4
          ">

            <a
              href="#how-it-works"
              onClick={() => setMenuOpen(false)}
              className="text-[#625E54] dark:text-[#E0E6DF]"
            >
              How it works
            </a>

            <a
              href="#roles"
              onClick={() => setMenuOpen(false)}
              className="text-[#625E54] dark:text-[#E0E6DF]"
            >
              Who it's for
            </a>

            <a
              href="#impact"
              onClick={() => setMenuOpen(false)}
              className="text-[#625E54] dark:text-[#E0E6DF]"
            >
              Impact
            </a>

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="text-[#625E54] dark:text-[#E0E6DF]"
            >
              Log in
            </Link>

          </div>

        )}

      </div>

    </nav>
  )
}

export default LandingNavbar
