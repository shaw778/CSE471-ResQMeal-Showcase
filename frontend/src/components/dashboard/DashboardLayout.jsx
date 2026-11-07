
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

function DashboardLayout() {

  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#F3EBDD] dark:bg-[#171D19] flex transition-colors duration-300">

      {/* Common Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        closeSidebar={() => setIsSidebarOpen(false)}
      />

      {/* Main Dashboard Area */}
      <div className="flex-1 min-w-0 flex flex-col">

        {/* Common Navbar */}
        <Navbar
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        {/* Page Content */}
        <main className="flex-1 p-5 sm:p-8 bg-[#F3EBDD] dark:bg-[#171D19] transition-colors duration-300">

          <Outlet />

        </main>

      </div>

    </div>
  )
}

export default DashboardLayout
