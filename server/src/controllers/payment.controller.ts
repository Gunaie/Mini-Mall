import { Response } from 'express'
import { processPayment } from '../services/payment.service'
import { AuthRequest } from '../middleware/auth.middleware'

export async function processPaymentHandler(req: AuthRequest, res: Response) {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    const { orderId, paymentMethod } = req.body

    if (!orderId || !paymentMethod) {
      return res.status(400).json({ message: 'Missing orderId or paymentMethod' })
    }

    const result = await processPayment(orderId, req.userId, paymentMethod)
    res.json(result)
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message })
    } else {
      res.status(500).json({ message: 'Internal server error' })
    }
  }
}
