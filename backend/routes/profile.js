import express from 'express'
import { getProfile, updateProfile, getImpactStats } from '../controllers/profileController.js'
import { authenticate } from '../middleware/auth.js'
import { upload } from '../middleware/upload.js'

const router = express.Router()

router.get('/', authenticate, getProfile)
router.put('/', authenticate, upload.single('profile_picture'), updateProfile)
router.get('/impact', authenticate, getImpactStats)

export default router
