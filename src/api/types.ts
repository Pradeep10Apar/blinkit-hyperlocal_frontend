export type Product = {
  id: string
  name: string
  brand?: string | null
  category?: string | null
  price: number
  active: boolean
}

export type SearchResponse = {
  items: Product[]
  page: number
  size: number
  total: number
}

export type CartItem = {
  productId: string
  name: string
  brand?: string | null
  category?: string | null
  imageUrl?: string | null
  unitPrice: number
  quantity: number
  lineTotal: number
  active: boolean
}

export type Cart = {
  cartId: string
  items: CartItem[]
  totalQuantity: number
  subtotal: number
  updatedAt: string
}

export type AddToCartRequest = {
  productId: string
  quantity: number
}

export type UpdateCartItemRequest = {
  quantity: number
}
