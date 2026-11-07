
import { useTheme } from '../../context/ThemeContext'

function ThemeToggle() {

  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      className="flex items-center gap-2 px-4 py-2 rounded-full
        border border-[#DED3BF] bg-[#FFFCF5]
        text-[#625E54] hover:bg-[#F3EBDD]
        transition-all duration-300"
    >
      <span className="text-lg">
        {theme === 'light' ? '🌙' : '☀️'}
      </span>

      <span className="text-sm font-semibold">
        {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
      </span>
    </button>
  )
}

export default ThemeToggle
