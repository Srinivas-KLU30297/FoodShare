import { sequelize } from '../models/index.js'


export const getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password_hash'] }
    })
    res.json({ user })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' })
  }
}

export const updateProfile = async (req, res) => {
  try {
    const { full_name, mobile_number, donor_type, type_name } = req.body
    const profile_picture = req.file ? `/uploads/${req.file.filename}` : undefined

    const updateData = { full_name, mobile_number, donor_type, type_name }
    if (profile_picture) updateData.profile_picture = profile_picture

    await req.user.update(updateData)

    res.json({ message: 'Profile updated successfully', user: req.user })
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' })
  }
}

export const getImpactStats = async (req, res) => {
  try {
    const metrics = await ImpactMetrics.findOne({ where: { user_id: req.user.id } })

    if (!metrics) {
      return res.json({
        metrics: {
          total_donations: 0,
          total_food_kg: 0,
          total_people_fed: 0,
          carbon_saved_kg: 0
        }
      })
    }

    res.json({ metrics })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch impact stats' })
  }
}
