import { Router } from 'express'
import {
  getAllOrdersHandler,
  getOrderAdminHandler,
  updateOrderStatusHandler
} from '../controllers/admin.order.controller'
import { authenticate, requireAdmin } from '../middleware/auth.middleware'

const router = Router()

router.use(authenticate, requireAdmin)

router.get('/', getAllOrdersHandler)
router.get('/:id', getOrderAdminHandler)
router.put('/:id/status', updateOrderStatusHandler)

export default router
