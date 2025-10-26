import express from 'express'
import passport from 'passport'
import { Strategy as GoogleStrategy } from 'passport-google-oauth20'
import { sequelize } from '../models/index.js'
import {
  signup,
  login,
  refreshToken,
  logout,
  sendOTP,
  verifyOTP,
  resetPassword
} from '../controllers/authController.js'

const router = express.Router()

// Configure Google OAuth Strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:5000/api/auth/google/callback'
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      // Find user with raw SQL
      const [users] = await sequelize.query(
        'SELECT * FROM users WHERE email = ?',
        { replacements: [profile.emails[0].value] }
      )
      
      let user = users[0]
      
      if (!user) {
        // Create new user
        await sequelize.query(
          `INSERT INTO users (full_name, email, phone, role, donor_type, email_verified) 
           VALUES (?, ?, ?, ?, ?, ?)`,
          { 
            replacements: [
              profile.displayName,
              profile.emails[0].value,
              '0000000000',
              'donor',
              'Individual',
              true
            ]
          }
        )
        
        // Get the created user
        const [newUsers] = await sequelize.query(
          'SELECT * FROM users WHERE email = ?',
          { replacements: [profile.emails[0].value] }
        )
        user = newUsers[0]
      }
      
      return done(null, user)
    } catch (error) {
      return done(error, null)
    }
  }
))

passport.serializeUser((user, done) => done(null, user.id))
passport.deserializeUser(async (id, done) => {
  const [users] = await sequelize.query(
    'SELECT * FROM users WHERE id = ?',
    { replacements: [id] }
  )
  done(null, users[0])
})

// Regular auth routes
router.post('/signup', signup)
router.post('/login', login)
router.post('/send-otp', sendOTP)
router.post('/verify-otp', verifyOTP)
router.post('/reset-password', resetPassword)
router.post('/logout', logout)
router.post('/refresh-token', refreshToken)

// Google OAuth routes
router.get('/google', passport.authenticate('google', { 
  scope: ['profile', 'email'],
  session: false 
}))

router.get('/google/callback', 
  passport.authenticate('google', { session: false, failureRedirect: `${process.env.FRONTEND_URL}/login` }),
  async (req, res) => {
    const jwt = require('jsonwebtoken')
    const accessToken = jwt.sign({ id: req.user.id }, process.env.JWT_SECRET, { expiresIn: '15m' })
    const refreshToken = jwt.sign({ id: req.user.id }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' })

    await sequelize.query(
      'INSERT INTO refresh_tokens (user_id, token) VALUES (?, ?)',
      { replacements: [req.user.id, refreshToken] }
    )

    res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${accessToken}&refresh=${refreshToken}`)
  }
)

export default router
