import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { CartResponse, CartItem } from '../types'
import { getCart, addToCart, updateCartItem, removeCartItem } from '../services/api'
import { useAuth } from './AuthContext'

interface ToastState {
  message: string
  type: 'success' | 'error' | 'info'
}

interface CartContextType {
  cart: CartResponse | null
  isLoading: boolean
  toast: ToastState | null
  addToCart: (productId: string, quantity: number) => Promise<void>
  updateCartItem: (id: string, quantity: number) => Promise<void>
  removeCartItem: (id: string) => Promise<void>
  refreshCart: () => Promise<void>
  clearToast: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState<ToastState | null>(null)
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      refreshCart()
    } else {
      setCart(null)
    }
  }, [user])

  const refreshCart = async () => {
    setIsLoading(true)
    try {
      const data = await getCart()
      setCart(data)
    } catch {
      setCart(null)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddToCart = async (productId: string, quantity: number) => {
    try {
      await addToCart(productId, quantity)
      await refreshCart()
      setToast({ message: '添加购物车成功', type: 'success' })
    } catch (error) {
      setToast({ message: '添加购物车失败', type: 'error' })
    }
  }

  const handleUpdateCartItem = async (id: string, quantity: number) => {
    try {
      await updateCartItem(id, quantity)
      await refreshCart()
      setToast({ message: '更新成功', type: 'success' })
    } catch (error) {
      setToast({ message: '更新失败', type: 'error' })
    }
  }

  const handleRemoveCartItem = async (id: string) => {
    try {
      await removeCartItem(id)
      await refreshCart()
      setToast({ message: '删除成功', type: 'success' })
    } catch (error) {
      setToast({ message: '删除失败', type: 'error' })
    }
  }

  const clearToast = () => setToast(null)

  const value = {
    cart,
    isLoading,
    toast,
    addToCart: handleAddToCart,
    updateCartItem: handleUpdateCartItem,
    removeCartItem: handleRemoveCartItem,
    refreshCart,
    clearToast,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
