
import { Link } from 'react-router-dom'

function Login() {
  return (
    <div className="min-h-screen bg-[#F3EBDD] flex items-center justify-center px-4 py-10">

      <div className="bg-[#FFFCF5] border border-[#E8DDC9] shadow-xl rounded-3xl w-full max-w-md p-8 sm:p-10">

        {/* Logo and Heading */}
        <div className="text-center mb-8">

          <div className="text-5xl mb-3">
            🌱
          </div>

          <h1 className="text-4xl font-bold text-[#237A45]">
            ResQMeal
          </h1>

          <p className="text-[#7A756A] mt-2">
            Welcome back!
          </p>

          <p className="text-[#625E54] text-sm mt-1">
            Login to continue making a difference.
          </p>

        </div>

        {/* Login Form */}
        <form className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-[#625E54] mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-xl border border-[#DED3BF] bg-white text-gray-700 outline-none focus:ring-2 focus:ring-[#6B8F71]"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-[#625E54] mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-xl border border-[#DED3BF] bg-white text-gray-700 outline-none focus:ring-2 focus:ring-[#6B8F71]"
              required
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <button
              type="button"
              className="text-sm text-[#237A45] font-medium hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-[#237A45] text-white py-3 rounded-xl font-semibold text-lg hover:bg-[#195D34] transition duration-300"
          >
            Login
          </button>

        </form>

        {/* Registration Link */}
        <p className="text-center text-sm text-[#7A756A] mt-7">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="text-[#237A45] font-semibold hover:underline"
          >
            Register here
          </Link>
        </p>

        {/* Back to Home */}
        <div className="text-center mt-5">
          <Link
            to="/"
            className="text-sm text-[#8B8170] hover:text-[#237A45]"
          >
            ← Back to Home
          </Link>
        </div>

      </div>

    </div>
  )
}

export default Login
