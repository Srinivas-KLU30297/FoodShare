import cron from 'node-cron'
import { sequelize } from '../models/index.js'
import { calculateDistance } from '../utils/geoUtils.js'

export const startExpiryChecker = (io) => {
  // Run every 5 minutes
  cron.schedule('*/5 * * * *', async () => {
    console.log('🔍 Checking for expired donations...')
    
    try {
      // Find expired donations
      const [expiredDonations] = await sequelize.query(`
        SELECT d.*, u.full_name as donor_name 
        FROM donations d
        JOIN users u ON d.donor_id = u.id
        WHERE d.status = 'available' 
        AND d.expiry_time < NOW()
      `)
      
      if (expiredDonations.length === 0) {
        console.log('✅ No expired donations found')
        return
      }
      
      console.log(`⚠️ Found ${expiredDonations.length} expired donations`)
      
      // Update status to expired
      for (const donation of expiredDonations) {
        await sequelize.query(`
          UPDATE donations 
          SET status = 'expired' 
          WHERE id = ?
        `, {
          replacements: [donation.id]
        })
        
        console.log(`✅ Marked donation ${donation.id} as expired`)
      }
    } catch (error) {
      console.error('❌ Expiry checker error:', error)
    }
  })
  
  console.log('⏰ Expiry checker started (runs every 5 minutes)')
}
