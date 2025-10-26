import { sequelize } from '../models/index.js'
import { v4 as uuidv4 } from 'uuid'

// CREATE DONATION
export const createDonation = async (req, res) => {
  try {
    const { description, quantity, unit, enough_for, latitude, longitude, location_address } = req.body
    const donorId = req.user.id
    const donationId = uuidv4()
    
    // Get image path if uploaded
    const foodImage = req.file ? `/uploads/${req.file.filename}` : null

    await sequelize.query(
      `INSERT INTO donations 
       (id, donor_id, description, quantity, unit, enough_for, food_image, latitude, longitude, location_address, status, created_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'available', NOW())`,
      { 
        replacements: [
          donationId,
          donorId, 
          description, 
          quantity, 
          unit, 
          enough_for, 
          foodImage, 
          latitude || null, 
          longitude || null, 
          location_address
        ]
      }
    )

    console.log('✅ Donation created:', donationId)

    res.status(201).json({ 
      message: 'Donation created successfully',
      donationId 
    })

  } catch (error) {
    console.error('❌ Create donation error:', error)
    res.status(500).json({ error: 'Failed to create donation' })
  }
}

// GET ALL DONATIONS (Admin)
export const getAllDonations = async (req, res) => {
  try {
    const [donations] = await sequelize.query(
      `SELECT d.*, u.full_name as donor_name, u.donor_type 
       FROM donations d 
       LEFT JOIN users u ON d.donor_id = u.id 
       ORDER BY d.created_at DESC`
    )

    res.json(donations)

  } catch (error) {
    console.error('Fetch all donations error:', error)
    res.status(500).json({ error: 'Failed to fetch donations' })
  }
}

// GET AVAILABLE DONATIONS (For Receivers/Map)
export const getAvailableDonations = async (req, res) => {
  try {
    const [donations] = await sequelize.query(
      `SELECT d.*, u.full_name as donor_name, u.donor_type, u.mobile_number as donor_mobile
       FROM donations d 
       LEFT JOIN users u ON d.donor_id = u.id 
       WHERE d.status = 'available'
       ORDER BY d.created_at DESC`
    )

    console.log(`📋 Found ${donations.length} available donations`)

    res.json(donations)

  } catch (error) {
    console.error('Fetch available donations error:', error)
    res.status(500).json({ error: 'Failed to fetch available donations' })
  }
}

// GET MY DONATIONS (For Donor Dashboard)
export const getMyDonations = async (req, res) => {
  try {
    const userId = req.user.id

    const [donations] = await sequelize.query(
      `SELECT * FROM donations 
       WHERE donor_id = ? 
       ORDER BY created_at DESC`,
      { replacements: [userId] }
    )

    console.log(`📦 User ${userId} has ${donations.length} donations`)

    res.json(donations)

  } catch (error) {
    console.error('Fetch my donations error:', error)
    res.status(500).json({ error: 'Failed to fetch your donations' })
  }
}

// GET DONATION BY ID
export const getDonationById = async (req, res) => {
  try {
    const { id } = req.params

    const [donations] = await sequelize.query(
      `SELECT d.*, u.full_name as donor_name, u.donor_type, u.mobile_number as donor_mobile
       FROM donations d 
       LEFT JOIN users u ON d.donor_id = u.id 
       WHERE d.id = ?`,
      { replacements: [id] }
    )

    if (donations.length === 0) {
      return res.status(404).json({ error: 'Donation not found' })
    }

    res.json(donations[0])

  } catch (error) {
    console.error('Fetch donation error:', error)
    res.status(500).json({ error: 'Failed to fetch donation' })
  }
}

// UPDATE DONATION STATUS
export const updateDonationStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body
    const userId = req.user.id

    // Verify ownership
    const [donations] = await sequelize.query(
      `SELECT * FROM donations WHERE id = ? AND donor_id = ?`,
      { replacements: [id, userId] }
    )

    if (donations.length === 0) {
      return res.status(404).json({ error: 'Donation not found or unauthorized' })
    }

    // Update status
    await sequelize.query(
      `UPDATE donations SET status = ?, updated_at = NOW() WHERE id = ?`,
      { replacements: [status, id] }
    )

    console.log(`✅ Donation ${id} status updated to: ${status}`)

    res.json({ message: 'Donation status updated successfully' })

  } catch (error) {
    console.error('Update donation status error:', error)
    res.status(500).json({ error: 'Failed to update donation status' })
  }
}
