import { sequelize } from '../models/index.js'

export const createRating = async (req, res) => {
  try {
    const { donor_id, donation_id, stars, comment } = req.body
    const receiver_id = req.user.id
    
    await sequelize.query(`
      INSERT INTO ratings (donor_id, receiver_id, donation_id, stars, comment)
      VALUES (?, ?, ?, ?, ?)
    `, {
      replacements: [donor_id, receiver_id, donation_id, stars, comment]
    })
    
    res.status(201).json({ message: 'Rating submitted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const getDonorRating = async (req, res) => {
  try {
    const { donorId } = req.params
    
    const [ratings] = await sequelize.query(`
      SELECT stars FROM ratings 
      WHERE donor_id = ?
      ORDER BY created_at DESC
      LIMIT 10
    `, {
      replacements: [donorId]
    })
    
    if (ratings.length === 0) {
      return res.json({ avgRating: 0, badge: 'New Donor', totalRatings: 0 })
    }
    
    const avgRating = ratings.reduce((sum, r) => sum + r.stars, 0) / ratings.length
    
    let badge = '⚠️ Needs Improvement'
    if (avgRating >= 4.5) badge = '🥇 Trusted Donor'
    else if (avgRating >= 3.5) badge = '🥈 Verified Donor'
    
    res.json({ avgRating: avgRating.toFixed(1), badge, totalRatings: ratings.length })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
