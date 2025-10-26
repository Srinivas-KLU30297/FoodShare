import { sequelize } from '../models/index.js'

export const getNotifications = async (req, res) => {
  try {
    const userId = req.user.id
    
    const [notifications] = await sequelize.query(`
      SELECT n.*, d.food_type, d.quantity, d.unit
      FROM notifications n
      LEFT JOIN donations d ON n.donation_id = d.id
      WHERE n.user_id = ?
      ORDER BY n.created_at DESC
      LIMIT 50
    `, {
      replacements: [userId]
    })
    
    res.json({ notifications })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const markAsRead = async (req, res) => {
  try {
    const { notificationId } = req.params
    
    await sequelize.query(`
      UPDATE notifications 
      SET is_read = TRUE 
      WHERE id = ?
    `, {
      replacements: [notificationId]
    })
    
    res.json({ message: 'Notification marked as read' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const markAllAsRead = async (req, res) => {
  try {
    const userId = req.user.id
    
    await sequelize.query(`
      UPDATE notifications 
      SET is_read = TRUE 
      WHERE user_id = ?
    `, {
      replacements: [userId]
    })
    
    res.json({ message: 'All notifications marked as read' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
