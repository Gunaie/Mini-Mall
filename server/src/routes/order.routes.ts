import { Router } from 'express'
import { createOrderHandler, getOrdersHandler, getOrderByIdHandler } from '../controllers/order.controller'
import { authenticate } from '../middleware/auth.middleware'

const router = Router()

router.post('/', authenticate, createOrderHandler)
router.get('/', authenticate, getOrdersHandler)
router.get('/:id', authenticate, getOrderByIdHandler)

export default router
