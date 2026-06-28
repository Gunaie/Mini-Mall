import { Router } from 'express'
import {
  getProductsAdminHandler,
  getProductAdminHandler,
  createProductHandler,
  updateProductHandler,
  deleteProductHandler
} from '../controllers/admin.product.controller'
import { authenticate, requireAdmin } from '../middleware/auth.middleware'

const router = Router()

router.use(authenticate, requireAdmin)

router.get('/', getProductsAdminHandler)
router.get('/:id', getProductAdminHandler)
router.post('/', createProductHandler)
router.put('/:id', updateProductHandler)
router.delete('/:id', deleteProductHandler)

export default router
