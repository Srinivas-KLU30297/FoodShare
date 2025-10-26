import { sequelize } from '../models/index.js'
import jwt from 'jsonwebtoken'

export const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ error: 'No token provided' })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // Get user from database
    const [users] = await sequelize.query(
      'SELECT id, full_name, email, role, donor_type, receiver_type FROM users WHERE id = ?',
      { replacements: [decoded.id] }
    )

    if (users.length === 0) {
      return res.status(401).json({ error: 'User not found' })
    }

    req.user = users[0]
    next()
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
}
