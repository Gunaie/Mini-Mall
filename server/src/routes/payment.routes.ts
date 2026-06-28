import { Router } from 'express'
import { processPaymentHandler } from '../controllers/payment.controller'
import { authenticate } from '../middleware/auth.middleware'

const router = Router()

router.post('/', authenticate, processPaymentHandler)

export default router
