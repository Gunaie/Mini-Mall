import { Router } from 'express'
import { getProductsHandler, getProductByIdHandler, getCategoriesHandler } from '../controllers/product.controller'

const router = Router()

router.get('/', getProductsHandler)
router.get('/categories', getCategoriesHandler)
router.get('/:id', getProductByIdHandler)

export default router
