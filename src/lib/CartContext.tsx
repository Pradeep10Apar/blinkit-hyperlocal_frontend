import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { getCart, addToCart as addToCartApi, updateCartItem, removeFromCart as removeFromCartApi } from '../api/cart'
import type { Cart } from '../api/types'

type CartContextType = {
  cart: Cart | null
  isLoading: boolean
  addToCart: (productId: string, quantity?: number) => Promise<void>
  updateQuantity: (productId: string, quantity: number) => Promise<void>
  removeItem: (productId: string) => Promise<void>
  refreshCart: () => Promise<void>
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const refreshCart = async () => {
    try {
      setIsLoading(true)
      const data = await getCart()
      setCart(data)
    } catch (error) {
      console.error('Failed to fetch cart:', error)
      // Set empty cart on error
      setCart({ cartId: '', items: [], totalQuantity: 0, subtotal: 0, updatedAt: new Date().toISOString() })
    } finally {
      setIsLoading(false)
    }
  }

  const addToCart = async (productId: string, quantity: number = 1) => {
    try {
      const updatedCart = await addToCartApi({ productId, quantity })
      setCart(updatedCart)
    } catch (error) {
      console.error('Failed to add to cart:', error)
      throw error
    }
  }

  const updateQuantity = async (productId: string, quantity: number) => {
    try {
      const updatedCart = await updateCartItem(productId, { quantity })
      setCart(updatedCart)
    } catch (error) {
      console.error('Failed to update cart item:', error)
      throw error
    }
  }

  const removeItem = async (productId: string) => {
    try {
      const updatedCart = await removeFromCartApi(productId)
      setCart(updatedCart)
    } catch (error) {
      console.error('Failed to remove from cart:', error)
      throw error
    }
  }

  // Load cart on mount
  useEffect(() => {
    refreshCart()
  }, [])

  return (
    <CartContext.Provider value={{ cart, isLoading, addToCart, updateQuantity, removeItem, refreshCart }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
