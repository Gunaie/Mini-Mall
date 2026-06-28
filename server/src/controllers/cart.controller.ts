import { Response } from 'express'
import { getCart, addToCart, updateCartItem, removeCartItem } from '../services/cart.service'
import { addToCartSchema, updateCartItemSchema } from '../validators'
import { AuthRequest } from '../middleware/auth.middleware'

export async function getCartHandler(req: AuthRequest, res: Response) {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' })
    }
    const cart = await getCart(req.userId)
    res.json(cart)
  } catch (error) {
    if (error instanceof Error) {
      res.status(500).json({ message: error.message })
    } else {
      res.status(500).json({ message: 'Internal server error' })
    }
  }
}

export async function addToCartHandler(req: AuthRequest, res: Response) {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' })
    }
    const input = addToCartSchema.parse(req.body)
    const cartItem = await addToCart(req.userId, input)
    res.status(201).json(cartItem)
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message })
    } else {
      res.status(400).json({ message: 'Invalid input' })
    }
  }
}

export async function updateCartItemHandler(req: AuthRequest, res: Response) {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' })
    }
    const { id } = req.params
    const input = updateCartItemSchema.parse(req.body)
    const cartItem = await updateCartItem(id, req.userId, input)
    res.json(cartItem)
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message })
    } else {
      res.status(400).json({ message: 'Invalid input' })
    }
  }
}

export async function removeCartItemHandler(req: AuthRequest, res: Response) {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' })
    }
    const { id } = req.params
    await removeCartItem(id, req.userId)
    res.status(204).send()
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message })
    } else {
      res.status(400).json({ message: 'Invalid input' })
    }
  }
}
