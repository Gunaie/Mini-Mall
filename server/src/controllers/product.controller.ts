import { Request, Response } from 'express'
import { getProducts, getProductById, getCategories } from '../services/product.service'

export async function getProductsHandler(req: Request, res: Response) {
  try {
    const { category, search } = req.query
    const products = await getProducts(
      category as string | undefined,
      search as string | undefined
    )
    res.json(products)
  } catch (error) {
    if (error instanceof Error) {
      res.status(500).json({ message: error.message })
    } else {
      res.status(500).json({ message: 'Internal server error' })
    }
  }
}

export async function getProductByIdHandler(req: Request, res: Response) {
  try {
    const { id } = req.params
    const product = await getProductById(id)
    res.json(product)
  } catch (error) {
    if (error instanceof Error) {
      res.status(404).json({ message: error.message })
    } else {
      res.status(500).json({ message: 'Internal server error' })
    }
  }
}

export async function getCategoriesHandler(req: Request, res: Response) {
  try {
    const categories = await getCategories()
    res.json(categories)
  } catch (error) {
    if (error instanceof Error) {
      res.status(500).json({ message: error.message })
    } else {
      res.status(500).json({ message: 'Internal server error' })
    }
  }
}
