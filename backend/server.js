import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'
import connectDB from './config/db.js'
import User from './models/User.js'
import authRoutes from './routes/authRoutes.js'
import volunteerRoutes from './routes/volunteerRoutes.js'
import foodClaimRoutes from './routes/foodClaimRoutes.js'
import { seedSampleFoodListings } from './controllers/foodClaimController.js'

dotenv.config()

const seedDemoAdmin = async () => {
  const existing = await User.findOne({ email: 'admin@resqmeal.com' })
  if (!existing) {
    const hashedPassword = await bcrypt.hash('Admin@1234', 12)
    await User.create({
      name: 'Demo Admin',
      email: 'admin@resqmeal.com',
      phone: '01700000000',
      password: hashedPassword,
      role: 'admin',
      isVerified: true,
      isApproved: true,
    })
    console.log('Demo admin seeded: admin@resqmeal.com / Admin@1234')
  }
}

const app = express()

// Middleware MUST come before routes
app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
)

app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/volunteer', volunteerRoutes)
app.use('/api', foodClaimRoutes)

// Health check route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to ResQMeal API!',
  })
})

// Start server after database connects
const startServer = async () => {
  try {
    await connectDB()
    await seedSampleFoodListings()
    await seedDemoAdmin()

    const PORT = process.env.PORT || 5000

    app.listen(PORT, () => {
      console.log('🚀 ResQMeal Backend Server Started!')
      console.log(`🌐 Server running at http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()
