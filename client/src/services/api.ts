import axios from 'axios'
import type { AuthResponse, User, Product, CartResponse, CartItem, Order, LoginInput, RegisterInput } from '../types'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export async function login(input: LoginInput): Promise<AuthResponse> {
  const response = await api.post('/auth/login', input)
  return response.data
}

export async function register(input: RegisterInput): Promise<AuthResponse> {
  const response = await api.post('/auth/register', input)
  return response.data
}

export async function getCurrentUser(): Promise<User> {
  const response = await api.get('/auth/me')
  return response.data
}

export async function getProducts(category?: string, search?: string): Promise<Product[]> {
  const params: Record<string, string> = {}
  if (category) params.category = category
  if (search) params.search = search
  
  const response = await api.get('/products', { params })
  return response.data
}

export async function getProductById(id: string): Promise<Product> {
  const response = await api.get(`/products/${id}`)
  return response.data
}

export async function getCategories(): Promise<string[]> {
  const response = await api.get('/products/categories')
  return response.data
}

export async function getCart(): Promise<CartResponse> {
  const response = await api.get('/cart')
  return response.data
}

export async function addToCart(productId: string, quantity: number): Promise<CartItem> {
  const response = await api.post('/cart', { productId, quantity })
  return response.data
}

export async function updateCartItem(id: string, quantity: number): Promise<CartItem> {
  const response = await api.put(`/cart/${id}`, { quantity })
  return response.data
}

export async function removeCartItem(id: string): Promise<void> {
  await api.delete(`/cart/${id}`)
}

export async function createOrder(): Promise<Order> {
  const response = await api.post('/orders')
  return response.data
}

export async function getOrders(): Promise<Order[]> {
  const response = await api.get('/orders')
  return response.data
}

export async function getOrderById(id: string): Promise<Order> {
  const response = await api.get(`/orders/${id}`)
  return response.data
}

export interface PaymentResult {
  success: boolean
  transactionId: string
  paymentMethod: string
  amount: number
  timestamp: string
}

export interface PaymentResponse {
  order: Order
  payment: PaymentResult
}

export async function processPayment(orderId: string, paymentMethod: string): Promise<PaymentResponse> {
  const response = await api.post('/payment', { orderId, paymentMethod })
  return response.data
}

export interface AdminOrder extends Order {
  user: {
    id: string
    username: string
    email: string
  }
}

export async function adminGetProducts(category?: string, search?: string): Promise<Product[]> {
  const params: Record<string, string> = {}
  if (category) params.category = category
  if (search) params.search = search
  
  const response = await api.get('/admin/products', { params })
  return response.data
}

export async function adminCreateProduct(data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
  const response = await api.post('/admin/products', data)
  return response.data
}

export async function adminUpdateProduct(id: string, data: Partial<Product>): Promise<Product> {
  const response = await api.put(`/admin/products/${id}`, data)
  return response.data
}

export async function adminDeleteProduct(id: string): Promise<void> {
  await api.delete(`/admin/products/${id}`)
}

export async function adminGetOrders(status?: string): Promise<AdminOrder[]> {
  const params: Record<string, string> = {}
  if (status) params.status = status
  
  const response = await api.get('/admin/orders', { params })
  return response.data
}

export async function adminUpdateOrderStatus(id: string, status: string): Promise<AdminOrder> {
  const response = await api.put(`/admin/orders/${id}/status`, { status })
  return response.data
}

export default api
