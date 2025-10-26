import express from 'express'
import { 
  createDonation, 
  getAllDonations, 
  getDonationById, 
  getMyDonations,
  updateDonationStatus,
  getAvailableDonations
} from '../controllers/donationController.js'
import { authenticate } from '../middleware/auth.js'
import { upload } from '../middleware/upload.js'
import { validateDonation } from '../middleware/validation.js'

const router = express.Router()

// Create donation
router.post('/', authenticate, upload.single('food_image'), validateDonation, createDonation)

// Get all donations (for admin)
router.get('/', getAllDonations)

// Get available donations (for receivers/map)
router.get('/available', getAvailableDonations)

// Get my donations (for donor dashboard)
router.get('/my-donations', authenticate, getMyDonations)

// Get single donation
router.get('/:id', getDonationById)

// Update donation status
router.put('/:id/status', authenticate, updateDonationStatus)

export default router
