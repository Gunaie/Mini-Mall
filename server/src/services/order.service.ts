import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function createOrder(userId: string) {
  const cart = await prisma.cartItem.findMany({
    where: { userId },
    include: { product: true }
  })

  if (cart.length === 0) {
    throw new Error('Cart is empty')
  }

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  const order = await prisma.order.create({
    data: {
      userId,
      totalPrice,
      orderItems: {
        create: cart.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price
        }))
      }
    },
    include: {
      orderItems: {
        include: { product: true }
      }
    }
  })

  for (const item of cart) {
    await prisma.product.update({
      where: { id: item.productId },
      data: { stock: { decrement: item.quantity } }
    })
  }

  await prisma.cartItem.deleteMany({
    where: { userId }
  })

  return order
}

export async function getOrders(userId: string) {
  return prisma.order.findMany({
    where: { userId },
    include: {
      orderItems: {
        include: { product: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  })
}

export async function getOrderById(orderId: string, userId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      orderItems: {
        include: { product: true }
      }
    }
  })

  if (!order) {
    throw new Error('Order not found')
  }

  if (order.userId !== userId) {
    throw new Error('Unauthorized')
  }

  return order
}
