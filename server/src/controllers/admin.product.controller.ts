import { Request, Response } from 'express'
import { createProduct, updateProduct, deleteProduct, getProducts, getProductById } from '../services/product.service'

export async function getProductsAdminHandler(req: Request, res: Response) {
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

export async function getProductAdminHandler(req: Request, res: Response) {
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

export async function createProductHandler(req: Request, res: Response) {
  try {
    const { name, description, price, category, stock, imageUrl } = req.body
    
    if (!name || !description || price === undefined || !category || stock === undefined || !imageUrl) {
      return res.status(400).json({ message: 'Missing required fields' })
    }

    const product = await createProduct({ name, description, price, category, stock, imageUrl })
    res.status(201).json(product)
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message })
    } else {
      res.status(500).json({ message: 'Internal server error' })
    }
  }
}

export async function updateProductHandler(req: Request, res: Response) {
  try {
    const { id } = req.params
    const product = await updateProduct(id, req.body)
    res.json(product)
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message })
    } else {
      res.status(500).json({ message: 'Internal server error' })
    }
  }
}

export async function deleteProductHandler(req: Request, res: Response) {
  try {
    const { id } = req.params
    await deleteProduct(id)
    res.status(204).send()
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ message: error.message })
    } else {
      res.status(500).json({ message: 'Internal server error' })
    }
  }
}
