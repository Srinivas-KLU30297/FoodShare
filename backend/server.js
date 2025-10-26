import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import passport from 'passport'
import session from 'express-session'
import { createServer } from 'http'
import { Server } from 'socket.io'
import { sequelize } from './models/index.js'
import authRoutes from './routes/auth.js'
import donationRoutes from './routes/donation.js'  // ✅ FIXED - matches filename
import receiverRoutes from './routes/receiver.js'
import profileRoutes from './routes/profile.js'
import notificationRoutes from './routes/notification.js'
import ratingRoutes from './routes/rating.js'
import dashboardRoutes from './routes/dashboard.js'  // ✅ FIXED - matches filename
import { setupSocketHandlers } from './socket/socketHandler.js'
import { startExpiryChecker } from './jobs/expiryChecker.js'

dotenv.config()

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
})

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static('uploads'))

// Session for passport
app.use(session({
  secret: process.env.JWT_SECRET || 'session_secret',
  resave: false,
  saveUninitialized: false
}))

// Initialize passport
app.use(passport.initialize())
app.use(passport.session())

// Make io available in routes
app.set('io', io)

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/donations', donationRoutes)
app.use('/api/dashboard', dashboardRoutes)
app.use('/api/receiver', receiverRoutes)
app.use('/api/profile', profileRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/ratings', ratingRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Food Donation API is running' })
})

// Socket.IO setup
setupSocketHandlers(io)

// Database connection and server start
const PORT = process.env.PORT || 5000

sequelize.authenticate()
  .then(() => {
    console.log('✅ Database connection successful')
    return sequelize.sync({ alter: true })
  })
  .then(() => {
    console.log('✅ Database tables created/synced')
    
    httpServer.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`)
      console.log(`📡 Socket.IO ready for real-time updates`)
      console.log(`🔐 Google OAuth enabled`)
      
      // Start expiry checker
      startExpiryChecker(io)
    })
  })
  .catch(err => {
    console.error('❌ Database error:', err)
    process.exit(1)
  })
