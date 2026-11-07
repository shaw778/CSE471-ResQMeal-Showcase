
import { NavLink } from 'react-router-dom'

function Sidebar({ isOpen, closeSidebar }) {

  const menuItems = [
    { name: 'Overview', path: '/dashboard', icon: '🏠' },
    { name: 'Explore Food', path: '/dashboard/food', icon: '🍱' },
    { name: 'Nearby Map', path: '/dashboard/map', icon: '📍' },
    { name: 'How It Works', path: '/dashboard/how-it-works', icon: '🔄' },
    { name: 'Community Impact', path: '/dashboard/impact', icon: '🌍' },
  ]

  const accountItems = [
    { name: 'My Workspace', path: '/dashboard/my-workspace', icon: '💼' },
    { name: 'My Profile', path: '/dashboard/profile', icon: '👤' },
    { name: 'Notifications', path: '/dashboard/notifications', icon: '🔔' },
    { name: 'Settings', path: '/dashboard/settings', icon: '⚙️' },
  ]

  const renderMenu = (items) =>
    items.map((item) => (
      <NavLink
        key={item.path}
        to={item.path}
        end={item.path === '/dashboard'}
        onClick={closeSidebar}
        className={({ isActive }) =>
          `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
            isActive
              ? 'bg-[#237A45] text-white shadow-md'
              : 'text-[#625E54] hover:bg-[#F3EBDD] hover:text-[#237A45]'
          }`
        }
      >
        <span>{item.icon}</span>
        <span>{item.name}</span>
      </NavLink>
    ))

  return (
    <>
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed lg:sticky top-0 left-0 z-50
          h-screen w-72 shrink-0
          bg-[#FFFCF5] dark:bg-[#202923] border-r border-[#E8DDC9] dark:border-[#3D4A40]
          flex flex-col transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >

        {/* Logo */}
        <div className="px-7 py-7 border-b border-[#E8DDC9]">
          <h1 className="text-3xl font-bold text-[#237A45]">
            🌱 ResQMeal
          </h1>

          <p className="text-xs text-[#7A756A] mt-2">
            Smart Surplus Food Rescue Network
          </p>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2">

          <p className="text-xs font-bold text-[#A49A87] uppercase px-3 mb-4">
            Main Menu
          </p>

          {renderMenu(menuItems)}

          <div className="pt-6">
            <p className="text-xs font-bold text-[#A49A87] uppercase px-3 mb-4">
              My Account
            </p>

            {renderMenu(accountItems)}
          </div>

        </nav>

        {/* Footer */}
        <div className="p-5 border-t border-[#E8DDC9]">
          <p className="text-xs text-[#A49A87] text-center">
            ResQMeal © 2026
          </p>

          <p className="text-xs text-[#A49A87] text-center mt-1">
            Food for everyone. Waste for no one.
          </p>
        </div>

      </aside>
    </>
  )
}

export default Sidebar

