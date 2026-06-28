import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function processPayment(orderId: string, userId: string, paymentMethod: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId }
  })

  if (!order) {
    throw new Error('Order not found')
  }

  if (order.userId !== userId) {
    throw new Error('Unauthorized')
  }

  if (order.status !== 'pending') {
    throw new Error('Order is not pending')
  }

  await new Promise(resolve => setTimeout(resolve, 1500))

  const paymentResult = {
    success: true,
    transactionId: `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    paymentMethod,
    amount: order.totalPrice,
    timestamp: new Date().toISOString()
  }

  await prisma.order.update({
    where: { id: orderId },
    data: { status: 'paid' }
  })

  return {
    order,
    payment: paymentResult
  }
}
