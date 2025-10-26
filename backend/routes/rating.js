import express from 'express'
import { createRating, getDonorRating } from '../controllers/ratingController.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

router.post('/', authenticate, createRating)
router.get('/donor/:donorId', getDonorRating)

export default router
