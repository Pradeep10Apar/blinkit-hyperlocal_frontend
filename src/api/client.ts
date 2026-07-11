import axios from 'axios'
import { getCartId } from '../lib/cartId'

export const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
  timeout: 15000,
})

// Add request interceptor to include X-Cart-Id header for cart-related requests
apiClient.interceptors.request.use(
  (config) => {
    // Add X-Cart-Id header for all /api/cart requests
    if (config.url?.includes('/api/cart')) {
      config.headers['X-Cart-Id'] = getCartId()
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)
