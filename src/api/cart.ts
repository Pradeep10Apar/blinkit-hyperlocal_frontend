import { apiClient } from './client'
import type { Cart, AddToCartRequest, UpdateCartItemRequest } from './types'
import { clearCartId } from '../lib/cartId'

/**
 * Get the current cart
 * The X-Cart-Id header is automatically added by the API client interceptor
 */
export async function getCart(): Promise<Cart> {
  const res = await apiClient.get<Cart>('/api/cart')
  return res.data
}

/**
 * Add a product to the cart
 * The X-Cart-Id header is automatically added by the API client interceptor
 */
export async function addToCart(request: AddToCartRequest): Promise<Cart> {
  const res = await apiClient.post<Cart>('/api/cart/items', request)
  return res.data
}

/**
 * Update cart item quantity
 * The X-Cart-Id header is automatically added by the API client interceptor
 */
export async function updateCartItem(productId: string, request: UpdateCartItemRequest): Promise<Cart> {
  const res = await apiClient.put<Cart>(`/api/cart/items/${productId}`, request)
  return res.data
}

/**
 * Remove an item from the cart
 * The X-Cart-Id header is automatically added by the API client interceptor
 */
export async function removeFromCart(productId: string): Promise<Cart> {
  const res = await apiClient.delete<Cart>(`/api/cart/items/${productId}`)
  return res.data
}

/**
 * Clear the entire cart
 * Also clears the cart ID from localStorage
 */
export async function clearCart(): Promise<void> {
  await apiClient.delete('/api/cart')
  clearCartId() // Clear the cart ID after clearing the cart
}
