import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { createOrder } from '../services/api'

export function Cart() {
  const { cart, isLoading, updateCartItem, removeCartItem } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleCreateOrder = async () => {
    if (!user) {
      navigate('/login')
      return
    }
    try {
      await createOrder()
      navigate('/orders')
    } catch (error) {
      console.error('Failed to create order:', error)
    }
  }

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">请先登录</p>
          <Link
            to="/login"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            去登录
          </Link>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <p className="text-gray-500 mb-4">购物车是空的</p>
          <Link
            to="/"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            去购物
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">购物车</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-7">商品</div>
                <div className="col-span-2 text-center">单价</div>
                <div className="col-span-2 text-center">数量</div>
                <div className="col-span-1 text-right">小计</div>
              </div>
            </div>
            {cart.items.map((item) => (
              <div key={item.id} className="px-4 py-4 border-b last:border-b-0">
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-7 flex items-center space-x-4">
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="w-16 h-16 object-contain bg-gray-100 rounded"
                    />
                    <div>
                      <h3 className="font-medium text-gray-900">{item.product.name}</h3>
                      <p className="text-sm text-gray-500">{item.product.category}</p>
                    </div>
                  </div>
                  <div className="col-span-2 text-center">
                    ¥{item.product.price.toFixed(2)}
                  </div>
                  <div className="col-span-2 text-center">
                    <div className="flex items-center justify-center border border-gray-300 rounded">
                      <button
                        onClick={() => updateCartItem(item.id, item.quantity - 1)}
                        className="px-2 py-1 hover:bg-gray-100 transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="px-3 py-1">{item.quantity}</span>
                      <button
                        onClick={() => updateCartItem(item.id, item.quantity + 1)}
                        className="px-2 py-1 hover:bg-gray-100 transition-colors"
                        disabled={item.quantity >= item.product.stock}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="col-span-1 text-right">
                    ¥{(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
                <button
                  onClick={() => removeCartItem(item.id)}
                  className="mt-2 text-red-500 hover:text-red-700 text-sm"
                >
                  删除
                </button>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">订单摘要</h2>
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-gray-600">
              <span>商品总数</span>
              <span>{cart.totalItems} 件</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>运费</span>
              <span>免费</span>
            </div>
            <div className="border-t pt-3">
              <div className="flex justify-between text-xl font-bold">
                <span>总计</span>
                <span className="text-blue-600">¥{cart.totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
          <button
            onClick={handleCreateOrder}
            className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            结算
          </button>
        </div>
      </div>
    </div>
  )
}
