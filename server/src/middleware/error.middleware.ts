import { Request, Response, NextFunction } from 'express'
import { ZodError } from 'zod'

export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: 'Validation error',
      errors: err.errors.map(e => ({
        field: e.path.join('.'),
        message: e.message
      }))
    })
  }
  
  if (err instanceof Error) {
    return res.status(500).json({ message: err.message })
  }
  
  res.status(500).json({ message: 'Internal server error' })
  next()
}
