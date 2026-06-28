import { z } from 'zod'

export const registerSchema = z.object({
  username: z.string().min(3).max(50),
  email: z.string().email(),
  password: z.string().min(6).max(100)
})

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6).max(100)
})

export const addToCartSchema = z.object({
  productId: z.string(),
  quantity: z.number().min(1)
})

export const updateCartItemSchema = z.object({
  quantity: z.number().min(1)
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type AddToCartInput = z.infer<typeof addToCartSchema>
export type UpdateCartItemInput = z.infer<typeof updateCartItemSchema>
