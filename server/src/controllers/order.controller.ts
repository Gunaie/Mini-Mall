import { Response } from 'express'
import { createOrder, getOrders, getOrderById } from '../services/order.service'
import { AuthRequest } from '../middleware/auth.middleware'

export async function createOrderHandler(req: AuthRequest, res: Response) {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' })
    }
    const order = await createOrder(req.userId)
    res.status(201).json(order)
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message })
    } else {
      res.status(400).json({ message: 'Invalid input' })
    }
  }
}

export async function getOrdersHandler(req: AuthRequest, res: Response) {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' })
    }
    const orders = await getOrders(req.userId)
    res.json(orders)
  } catch (error) {
    if (error instanceof Error) {
      res.status(500).json({ message: error.message })
    } else {
      res.status(500).json({ message: 'Internal server error' })
    }
  }
}

export async function getOrderByIdHandler(req: AuthRequest, res: Response) {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' })
    }
    const { id } = req.params
    const order = await getOrderById(id, req.userId)
    res.json(order)
  } catch (error) {
    if (error instanceof Error) {
      res.status(404).json({ message: error.message })
    } else {
      res.status(500).json({ message: 'Internal server error' })
    }
  }
}
