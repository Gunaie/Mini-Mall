export interface User {
  id: string
  username: string
  email: string
  role: string
  createdAt: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  stock: number
  imageUrl: string
  createdAt: string
  updatedAt: string
}

export interface CartItem {
  id: string
  userId: string
  productId: string
  quantity: number
  createdAt: string
  updatedAt: string
  product: Product
}

export interface CartResponse {
  items: CartItem[]
  totalPrice: number
  totalItems: number
}

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  quantity: number
  price: number
  product: Product
}

export interface Order {
  id: string
  userId: string
  totalPrice: number
  status: string
  createdAt: string
  updatedAt: string
  orderItems: OrderItem[]
}

export interface AuthResponse {
  token: string
  user: User
}

export interface LoginInput {
  email: string
  password: string
}

export interface RegisterInput {
  username: string
  email: string
  password: string
}
