import { sequelize } from '../models/index.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import crypto from 'crypto'
import { v4 as uuidv4 } from 'uuid'

// SIGNUP - WITH UUID GENERATION
export const signup = async (req, res) => {
  try {
    const { full_name, email, password, mobile_number, role, donor_type, receiver_type } = req.body

    console.log('Signup request:', req.body)

    const [existing] = await sequelize.query(
      'SELECT id FROM users WHERE email = ?',
      { replacements: [email] }
    )

    if (existing.length > 0) {
      return res.status(400).json({ error: 'User already exists' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const userId = uuidv4()

    const [result] = await sequelize.query(
      `INSERT INTO users (id, full_name, email, password_hash, phone, role, donor_type, receiver_type, createdAt, updatedAt) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      { 
        replacements: [
          userId,
          full_name, 
          email, 
          hashedPassword,
          mobile_number,
          role, 
          donor_type || null, 
          receiver_type || null
        ]
      }
    )

    res.status(201).json({ 
      message: 'User registered successfully',
      userId: userId 
    })
  } catch (error) {
    console.error('Signup error:', error)
    res.status(500).json({ error: error.message })
  }
}

// LOGIN - WITH EXPIRES_AT
export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const [users] = await sequelize.query(
      'SELECT * FROM users WHERE email = ?',
      { replacements: [email] }
    )

    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const user = users[0]

    const validPassword = await bcrypt.compare(password, user.password_hash)
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const accessToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '15m' })
    const refreshToken = jwt.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' })

    // Generate UUID and expires_at
    const refreshTokenId = uuidv4()
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days

    await sequelize.query(
      'INSERT INTO refresh_tokens (id, user_id, token, expires_at, createdAt, updatedAt) VALUES (?, ?, ?, ?, NOW(), NOW())',
      { replacements: [refreshTokenId, user.id, refreshToken, expiresAt] }
    )

    delete user.password_hash
    delete user.password

    res.json({
      accessToken,
      refreshToken,
      user
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: error.message })
  }
}

// REFRESH TOKEN
export const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body

    if (!refreshToken) {
      return res.status(401).json({ error: 'Refresh token required' })
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET)

    const [tokens] = await sequelize.query(
      'SELECT * FROM refresh_tokens WHERE token = ? AND user_id = ?',
      { replacements: [refreshToken, decoded.id] }
    )

    if (tokens.length === 0) {
      return res.status(403).json({ error: 'Invalid refresh token' })
    }

    const accessToken = jwt.sign({ id: decoded.id }, process.env.JWT_SECRET, { expiresIn: '15m' })

    res.json({ accessToken })
  } catch (error) {
    res.status(403).json({ error: 'Invalid refresh token' })
  }
}

// LOGOUT
export const logout = async (req, res) => {
  try {
    const { refreshToken } = req.body

    await sequelize.query(
      'DELETE FROM refresh_tokens WHERE token = ?',
      { replacements: [refreshToken] }
    )

    res.json({ message: 'Logged out successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// SEND OTP
export const sendOTP = async (req, res) => {
  try {
    const { email } = req.body

    const [users] = await sequelize.query(
      'SELECT id FROM users WHERE email = ?',
      { replacements: [email] }
    )

    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' })
    }

    const otp = crypto.randomInt(100000, 999999).toString()

    await sequelize.query(
      'INSERT INTO otps (email, otp) VALUES (?, ?) ON DUPLICATE KEY UPDATE otp = ?, created_at = NOW()',
      { replacements: [email, otp, otp] }
    )

    console.log(`📧 OTP for ${email}: ${otp}`)

    res.json({ message: 'OTP sent successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// VERIFY OTP
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body

    const [otps] = await sequelize.query(
      'SELECT * FROM otps WHERE email = ? AND otp = ? AND created_at > DATE_SUB(NOW(), INTERVAL 10 MINUTE)',
      { replacements: [email, otp] }
    )

    if (otps.length === 0) {
      return res.status(400).json({ error: 'Invalid or expired OTP' })
    }

    res.json({ message: 'OTP verified successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// RESET PASSWORD
export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body

    const [otps] = await sequelize.query(
      'SELECT * FROM otps WHERE email = ? AND otp = ?',
      { replacements: [email, otp] }
    )

    if (otps.length === 0) {
      return res.status(400).json({ error: 'Invalid OTP' })
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10)

    await sequelize.query(
      'UPDATE users SET password_hash = ? WHERE email = ?',
      { replacements: [hashedPassword, email] }
    )

    await sequelize.query(
      'DELETE FROM otps WHERE email = ?',
      { replacements: [email] }
    )

    res.json({ message: 'Password reset successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
