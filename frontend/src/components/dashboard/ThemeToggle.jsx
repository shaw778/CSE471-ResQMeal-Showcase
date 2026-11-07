
import { useTheme } from '../../context/ThemeContext'
import { Sun, Moon } from 'lucide-react'

function ThemeToggle() {

  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="
        flex items-center justify-center gap-2
        w-10 h-10 sm:w-auto sm:h-auto
        sm:px-4 sm:py-2.5
        rounded-full
        border border-[#DED3BF] dark:border-[#3D4A40]
        bg-[#FFFCF5] dark:bg-[#293A30]
        text-[#625E54] dark:text-[#E0E6DF]
        hover:bg-[#F3EBDD] dark:hover:bg-[#35483A]
        transition-all duration-300
        shrink-0
      "
    >

      {isDark ? (
        <Sun
          size={19}
          strokeWidth={1.8}
          className="text-amber-500"
        />
      ) : (
        <Moon
          size={19}
          strokeWidth={1.8}
          className="text-[#237A45] dark:text-[#A5D6A7]"
        />
      )}

      <span className="hidden sm:inline text-sm font-semibold">
        {isDark ? 'Light Mode' : 'Dark Mode'}
      </span>

    </button>
  )
}

export default ThemeToggle
