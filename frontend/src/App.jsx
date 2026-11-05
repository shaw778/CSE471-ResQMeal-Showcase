
import { Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'

function Home() {
  return (
    <div className="min-h-screen bg-[#F3EBDD] flex items-center justify-center px-4 py-10">

      <div className="bg-[#FFFCF5] border border-[#E8DDC9] w-full max-w-3xl rounded-3xl shadow-xl px-6 py-12 sm:px-12 sm:py-16 text-center">

        {/* Logo */}
        <div className="text-6xl mb-5">
          🌱
        </div>

        {/* Project Name */}
        <h1 className="text-5xl sm:text-6xl font-bold text-[#237A45] tracking-tight">
          ResQMeal
        </h1>

        {/* Subtitle */}
        <p className="text-[#7A756A] text-lg sm:text-2xl mt-4">
          Smart Surplus Food Rescue Network
        </p>

        {/* Divider */}
        <div className="w-20 h-1 bg-[#6B8F71] rounded-full mx-auto mt-7"></div>

        {/* Description */}
        <p className="text-[#625E54] text-base sm:text-xl leading-relaxed mt-8 max-w-xl mx-auto">
          Connecting surplus food with people who need it.
          Together, we can reduce food waste and fight hunger.
        </p>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-5 mt-10">

          <Link
            to="/login"
            className="w-full sm:w-44 bg-[#237A45] text-white py-4 rounded-xl font-semibold text-lg hover:bg-[#195D34] hover:shadow-lg transition-all duration-300"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="w-full sm:w-44 border-2 border-[#6B8F71] text-[#237A45] py-4 rounded-xl font-semibold text-lg hover:bg-[#F3EBDD] hover:shadow-lg transition-all duration-300"
          >
            Register
          </Link>

        </div>

        {/* Footer */}
        <p className="text-[#A49A87] text-sm mt-12">
          ResQMeal – Food for everyone. Waste for no one.
        </p>

      </div>

    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  )
}

export default App
