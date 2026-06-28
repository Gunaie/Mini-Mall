import { Response } from 'express'
import { register, login, getUserById } from '../services/auth.service'
import { registerSchema, loginSchema } from '../validators'
import { AuthRequest } from '../middleware/auth.middleware'

export async function registerHandler(req: AuthRequest, res: Response) {
  try {
    const input = registerSchema.parse(req.body)
    const result = await register(input)
    res.status(201).json(result)
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message })
    } else {
      res.status(400).json({ message: 'Invalid input' })
    }
  }
}

export async function loginHandler(req: AuthRequest, res: Response) {
  try {
    const input = loginSchema.parse(req.body)
    const result = await login(input)
    res.json(result)
  } catch (error) {
    if (error instanceof Error) {
      res.status(401).json({ message: error.message })
    } else {
      res.status(401).json({ message: 'Invalid credentials' })
    }
  }
}

export async function getCurrentUserHandler(req: AuthRequest, res: Response) {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' })
    }
    const user = await getUserById(req.userId)
    res.json(user)
  } catch (error) {
    if (error instanceof Error) {
      res.status(404).json({ message: error.message })
    } else {
      res.status(500).json({ message: 'Internal server error' })
    }
  }
}
