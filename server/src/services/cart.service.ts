import { PrismaClient } from '@prisma/client'
import { AddToCartInput, UpdateCartItemInput } from '../validators'

const prisma = new PrismaClient()

export async function getCart(userId: string) {
  const cartItems = await prisma.cartItem.findMany({
    where: { userId },
    include: {
      product: true
    },
    orderBy: { createdAt: 'desc' }
  })

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  return {
    items: cartItems,
    totalPrice,
    totalItems: cartItems.reduce((sum, item) => sum + item.quantity, 0)
  }
}

export async function addToCart(userId: string, input: AddToCartInput) {
  const product = await prisma.product.findUnique({
    where: { id: input.productId }
  })

  if (!product) {
    throw new Error('Product not found')
  }

  if (product.stock < input.quantity) {
    throw new Error('Insufficient stock')
  }

  const existingItem = await prisma.cartItem.findUnique({
    where: { userId_productId: { userId, productId: input.productId } }
  })

  if (existingItem) {
    const newQuantity = existingItem.quantity + input.quantity
    if (product.stock < newQuantity) {
      throw new Error('Insufficient stock')
    }

    return prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: newQuantity },
      include: { product: true }
    })
  }

  return prisma.cartItem.create({
    data: {
      userId,
      productId: input.productId,
      quantity: input.quantity
    },
    include: { product: true }
  })
}

export async function updateCartItem(cartItemId: string, userId: string, input: UpdateCartItemInput) {
  const cartItem = await prisma.cartItem.findUnique({
    where: { id: cartItemId },
    include: { product: true }
  })

  if (!cartItem) {
    throw new Error('Cart item not found')
  }

  if (cartItem.userId !== userId) {
    throw new Error('Unauthorized')
  }

  if (cartItem.product.stock < input.quantity) {
    throw new Error('Insufficient stock')
  }

  return prisma.cartItem.update({
    where: { id: cartItemId },
    data: { quantity: input.quantity },
    include: { product: true }
  })
}

export async function removeCartItem(cartItemId: string, userId: string) {
  const cartItem = await prisma.cartItem.findUnique({
    where: { id: cartItemId }
  })

  if (!cartItem) {
    throw new Error('Cart item not found')
  }

  if (cartItem.userId !== userId) {
    throw new Error('Unauthorized')
  }

  return prisma.cartItem.delete({
    where: { id: cartItemId }
  })
}

export async function clearCart(userId: string) {
  return prisma.cartItem.deleteMany({
    where: { userId }
  })
}
