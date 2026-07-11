import { apiClient } from './client'
import type { SearchResponse } from './types'

/**
 * Calls backend search API.
 * Expected endpoint (we'll implement next on backend):
 * GET /api/products/search?q=amul&page=0&size=20
 */
export async function searchProducts(params: { q: string; page?: number; size?: number }): Promise<SearchResponse> {
  const { q, page = 0, size = 20 } = params
  const res = await apiClient.get<SearchResponse>('/api/products/search', {
    params: { q, page, size }
  })
  return res.data
}
