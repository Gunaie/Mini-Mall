import { Router } from 'express'
import { registerHandler, loginHandler, getCurrentUserHandler } from '../controllers/auth.controller'
import { authenticate } from '../middleware/auth.middleware'

const router = Router()

router.post('/register', registerHandler)
router.post('/login', loginHandler)
router.get('/me', authenticate, getCurrentUserHandler)

export default router
