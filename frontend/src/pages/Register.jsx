
import { Link } from 'react-router-dom'

function Register() {
  return (
    <div className="min-h-screen bg-[#F3EBDD] flex items-center justify-center px-4 py-10">

      <div className="bg-[#FFFCF5] border border-[#E8DDC9] shadow-xl rounded-3xl w-full max-w-lg p-8 sm:p-10">

        {/* Logo and Heading */}
        <div className="text-center mb-8">

          <div className="text-5xl mb-3">
            🌱
          </div>

          <h1 className="text-4xl font-bold text-[#237A45]">
            Join ResQMeal
          </h1>

          <p className="text-[#7A756A] mt-2">
            Create your account and make a difference.
          </p>

        </div>

        {/* Registration Form */}
        <form className="space-y-5">

          {/* Full Name */}
          <div>
            <label className="block text-sm font-semibold text-[#625E54] mb-2">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full px-4 py-3 rounded-xl border border-[#DED3BF] bg-white text-gray-700 outline-none focus:ring-2 focus:ring-[#6B8F71]"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-[#625E54] mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full px-4 py-3 rounded-xl border border-[#DED3BF] bg-white text-gray-700 outline-none focus:ring-2 focus:ring-[#6B8F71]"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-[#625E54] mb-2">
              Phone Number
            </label>

            <input
              type="tel"
              placeholder="Enter your phone number"
              className="w-full px-4 py-3 rounded-xl border border-[#DED3BF] bg-white text-gray-700 outline-none focus:ring-2 focus:ring-[#6B8F71]"
              required
            />
          </div>

          {/* Account Type */}
          <div>
            <label className="block text-sm font-semibold text-[#625E54] mb-2">
              Register As
            </label>

            <select
              className="w-full px-4 py-3 rounded-xl border border-[#DED3BF] bg-white text-gray-700 outline-none focus:ring-2 focus:ring-[#6B8F71]"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select your account type
              </option>

              <option value="donor">Donor</option>
              <option value="ngo">NGO</option>
              <option value="volunteer">Volunteer</option>

            </select>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-[#625E54] mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Create a password"
              className="w-full px-4 py-3 rounded-xl border border-[#DED3BF] bg-white text-gray-700 outline-none focus:ring-2 focus:ring-[#6B8F71]"
              required
              minLength={8}
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-semibold text-[#625E54] mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Confirm your password"
              className="w-full px-4 py-3 rounded-xl border border-[#DED3BF] bg-white text-gray-700 outline-none focus:ring-2 focus:ring-[#6B8F71]"
              required
              minLength={8}
            />
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-start gap-3 text-sm text-[#625E54]">
            <input
              type="checkbox"
              className="mt-1 accent-[#237A45]"
              required
            />

            <p>
              I agree to the Terms and Conditions and Privacy Policy.
            </p>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-[#237A45] text-white py-3 rounded-xl font-semibold text-lg hover:bg-[#195D34] transition duration-300"
          >
            Create Account
          </button>

        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-[#7A756A] mt-7">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-[#237A45] font-semibold hover:underline"
          >
            Login here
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

export default Register

