import { Router } from 'express'
import { getCartHandler, addToCartHandler, updateCartItemHandler, removeCartItemHandler } from '../controllers/cart.controller'
import { authenticate } from '../middleware/auth.middleware'

const router = Router()

router.get('/', authenticate, getCartHandler)
router.post('/', authenticate, addToCartHandler)
router.put('/:id', authenticate, updateCartItemHandler)
router.delete('/:id', authenticate, removeCartItemHandler)

export default router
