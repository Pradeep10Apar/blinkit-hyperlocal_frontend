/**
 * Cart ID management utility
 * Generates and persists cart ID in localStorage
 */

const CART_ID_KEY = 'cart-id'

/**
 * Generate a valid UUID v4
 * Uses crypto.randomUUID() if available, otherwise falls back to manual generation
 */
function generateCartId(): string {
  // Use native crypto.randomUUID() if available (modern browsers)
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  
  // Fallback: Generate UUID v4 manually
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

/**
 * Get existing cart ID or generate a new one
 */
export function getCartId(): string {
  let cartId = localStorage.getItem(CART_ID_KEY)
  
  if (!cartId) {
    cartId = generateCartId()
    localStorage.setItem(CART_ID_KEY, cartId)
  }
  
  return cartId
}

/**
 * Clear the cart ID (e.g., after logout or cart clear)
 */
export function clearCartId(): void {
  localStorage.removeItem(CART_ID_KEY)
}

/**
 * Set a specific cart ID (e.g., when syncing with server)
 */
export function setCartId(cartId: string): void {
  localStorage.setItem(CART_ID_KEY, cartId)
}
