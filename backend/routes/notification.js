import express from 'express'
import { getNotifications, markAsRead, markAllAsRead } from '../controllers/notificationController.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

router.get('/', authenticate, getNotifications)
router.put('/:notificationId/read', authenticate, markAsRead)
router.put('/mark-all-read', authenticate, markAllAsRead)

export default router
