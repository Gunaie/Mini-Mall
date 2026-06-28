import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function getProducts(category?: string, search?: string) {
  const where: Record<string, unknown> = {}

  if (category) {
    where.category = category
  }

  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } }
    ]
  }

  return prisma.product.findMany({
    where,
    orderBy: { createdAt: 'desc' }
  })
}

export async function getProductById(productId: string) {
  const product = await prisma.product.findUnique({
    where: { id: productId }
  })

  if (!product) {
    throw new Error('Product not found')
  }

  return product
}

export async function getCategories() {
  const categories = await prisma.product.findMany({
    distinct: ['category'],
    select: { category: true }
  })

  return categories.map(c => c.category)
}

export async function createProduct(data: {
  name: string
  description: string
  price: number
  category: string
  stock: number
  imageUrl: string
}) {
  return prisma.product.create({
    data
  })
}

export async function updateProduct(productId: string, data: {
  name?: string
  description?: string
  price?: number
  category?: string
  stock?: number
  imageUrl?: string
}) {
  const product = await prisma.product.findUnique({
    where: { id: productId }
  })

  if (!product) {
    throw new Error('Product not found')
  }

  return prisma.product.update({
    where: { id: productId },
    data
  })
}

export async function deleteProduct(productId: string) {
  const product = await prisma.product.findUnique({
    where: { id: productId }
  })

  if (!product) {
    throw new Error('Product not found')
  }

  await prisma.product.delete({
    where: { id: productId }
  })
}
