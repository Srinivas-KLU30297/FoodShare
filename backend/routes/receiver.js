import express from 'express'
import { claimDonation, getMyClaims } from '../controllers/receiverController.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

router.post('/claim', authenticate, claimDonation)
router.get('/my-claims', authenticate, getMyClaims)

export default router
