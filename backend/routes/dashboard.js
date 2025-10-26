import express from 'express'
import { sequelize } from '../models/index.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

// GET DASHBOARD STATS
router.get('/stats', authenticate, async (req, res) => {
  try {
    const userId = req.user.id

    // Total Donations
    const [totalResult] = await sequelize.query(
      `SELECT COUNT(*) as count FROM donations WHERE donor_id = ?`,
      { replacements: [userId] }
    )

    // Active Donations
    const [activeResult] = await sequelize.query(
      `SELECT COUNT(*) as count FROM donations WHERE donor_id = ? AND status = 'available'`,
      { replacements: [userId] }
    )

    // Completed Donations
    const [completedResult] = await sequelize.query(
      `SELECT COUNT(*) as count FROM donations WHERE donor_id = ? AND status = 'completed'`,
      { replacements: [userId] }
    )

    // Impact Score (total people fed)
    const [impactResult] = await sequelize.query(
      `SELECT COALESCE(SUM(enough_for), 0) as total FROM donations WHERE donor_id = ?`,
      { replacements: [userId] }
    )

    const stats = {
      totalDonations: totalResult[0].count || 0,
      activeDonations: activeResult[0].count || 0,
      completedDonations: completedResult[0].count || 0,
      impactScore: impactResult[0].total || 0
    }

    console.log('📊 Dashboard stats:', stats)
    res.json(stats)

  } catch (error) {
    console.error('❌ Dashboard stats error:', error)
    res.status(500).json({ error: 'Failed to fetch dashboard stats' })
  }
})

// GET MY DONATIONS (for donor dashboard)
router.get('/my-donations', authenticate, async (req, res) => {
  try {
    const userId = req.user.id

    const [donations] = await sequelize.query(
      `SELECT * FROM donations WHERE donor_id = ? ORDER BY created_at DESC`,
      { replacements: [userId] }
    )

    console.log(`📦 User ${userId} has ${donations.length} donations`)
    res.json(donations)

  } catch (error) {
    console.error('❌ Fetch donations error:', error)
    res.status(500).json({ error: 'Failed to fetch donations' })
  }
})

export default router
