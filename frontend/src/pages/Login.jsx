
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const [showPassword, setShowPassword] = useState(false)

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Handle login
  const handleSubmit = async (e) => {
    e.preventDefault()

    setMessage('')
    setMessageType('')

    setLoading(true)

    try {
      // Login API will be connected in the next step
      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed.')
      }

     // Save authentication token
     sessionStorage.setItem('token', data.token)

     // Save logged-in user information
     sessionStorage.setItem('user', JSON.stringify(data.user))

     // Display welcome message
     setMessage(`Welcome back, ${data.user.name}!`)
     setMessageType('success')

    } catch (error) {
      setMessage(
        error.message || 'Unable to connect to the server. Please try again.'
      )
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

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
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-[#625E54] mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              autoComplete="email"
              className="w-full px-4 py-3 rounded-xl border border-[#DED3BF] bg-white text-gray-700 outline-none focus:ring-2 focus:ring-[#6B8F71]"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-[#625E54] mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="w-full px-4 py-3 pr-16 rounded-xl border border-[#DED3BF] bg-white text-gray-700 outline-none focus:ring-2 focus:ring-[#6B8F71]"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#237A45] hover:text-[#195D34]"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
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

          {/* Success / Error Message */}
          {message && (
            <div
              role="alert"
              className={`p-3 rounded-xl text-sm text-center ${
                messageType === 'success'
                  ? 'bg-green-100 text-green-800 border border-green-200'
                  : 'bg-red-100 text-red-700 border border-red-200'
              }`}
            >
              {message}
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#237A45] text-white py-3 rounded-xl font-semibold text-lg hover:bg-[#195D34] transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Logging In...' : 'Login'}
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
