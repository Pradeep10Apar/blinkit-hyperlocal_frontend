import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Input } from '../components/ui/input'
import ProductCard from '../components/ProductCard'
import { useDebouncedValue } from '../lib/useDebouncedValue'
import { searchProducts } from '../api/products'

export default function ProductsPage() {
  const [q, setQ] = useState('')
  const debouncedQ = useDebouncedValue(q, 300)

  const queryEnabled = debouncedQ.trim().length > 0

  const queryKey = useMemo(() => ['products', 'search', debouncedQ], [debouncedQ])

  const { data, isFetching, isError, error } = useQuery({
    queryKey,
    queryFn: () => searchProducts({ q: debouncedQ }),
    enabled: queryEnabled,
  })

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 rounded-2xl shadow-xl p-8 text-white">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold mb-3">Groceries in Minutes! ⚡</h1>
          <p className="text-lg text-purple-100">
            Search for your favorite products from thousands of items delivered to your doorstep.
          </p>
        </div>
      </div>

      {/* Search Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center gap-2 mb-3">
          <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <label className="text-lg font-semibold text-gray-900">Search Products</label>
        </div>
        <div className="relative">
          <Input
            placeholder="Search for Amul, Milk, Bread, Eggs..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="text-base h-12 pl-4 pr-12 border-2 border-gray-200 focus:border-purple-500 rounded-lg"
          />
          {isFetching && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-purple-600 border-t-transparent"></div>
            </div>
          )}
        </div>
        <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
          <span className="inline-flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            Debounced: 300ms
          </span>
          <span className="text-gray-300">•</span>
          <span>Backend: <code className="bg-gray-100 px-1.5 py-0.5 rounded text-purple-600">/api/products/search?q=...</code></span>
        </div>
      </div>

      {/* Empty State */}
      {!queryEnabled && (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full mb-4">
            <svg className="w-10 h-10 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Start Your Search</h3>
          <p className="text-gray-600 max-w-md mx-auto">
            Type in the search box above to discover products. Try searching for popular items like <span className="font-medium text-purple-600">Amul</span>, <span className="font-medium text-purple-600">Milk</span>, or <span className="font-medium text-purple-600">Bread</span>.
          </p>
        </div>
      )}

      {/* Results Section */}
      {queryEnabled && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white rounded-lg shadow-sm px-4 py-3">
            <div className="flex items-center gap-2">
              {isFetching ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-purple-600 border-t-transparent"></div>
                  <span className="text-sm font-medium text-gray-700">Searching...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <span className="text-sm font-medium text-gray-700">
                    {Array.isArray(data) ? (
                      data.length === 0 ? 'No results' : `${data.length} ${data.length === 1 ? 'Product' : 'Products'} Found`
                    ) : 'Results'}
                  </span>
                </>
              )}
            </div>
          </div>

          {isError && (
            <div className="rounded-xl border-2 border-red-200 bg-red-50 p-6 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-red-900 mb-1">Search Failed</h3>
                  <p className="text-sm text-red-700">
                    Unable to connect to the backend. If you haven't built the search endpoint yet, that's expected.
                  </p>
                  <div className="mt-2 text-xs text-red-600 bg-red-100 rounded px-2 py-1 inline-block font-mono">
                    {String((error as any)?.message || error)}
                  </div>
                </div>
              </div>
            </div>
          )}

          {Array.isArray(data) && data.length === 0 && !isFetching && (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Products Found</h3>
              <p className="text-gray-600">Try searching with different keywords.</p>
            </div>
          )}

          {Array.isArray(data) && data.length > 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {data.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
