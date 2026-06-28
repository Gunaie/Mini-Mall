import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()
  const { user, isAdmin } = useAuth()
  const navigate = useNavigate()

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login')
      return
    }
    await addToCart(product.id, 1)
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-square bg-gray-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-contain p-4"
        />
      </div>
      <div className="p-4">
        <div className="text-xs text-gray-500 mb-1">{product.category}</div>
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-blue-600">
            ¥{product.price.toFixed(2)}
          </span>
          {!isAdmin && (
            <button
              onClick={handleAddToCart}
              className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition-colors text-sm"
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? '缺货' : '加入购物车'}
            </button>
          )}
        </div>
        <div className="text-xs text-gray-400 mt-2">
          库存: {product.stock}
        </div>
      </div>
    </div>
  )
}
