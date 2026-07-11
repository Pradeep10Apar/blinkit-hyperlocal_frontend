import { Link, Outlet, useLocation } from 'react-router-dom'

export default function AppLayout() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-green-600" aria-hidden />
            <div>
              <div className="text-lg font-semibold leading-tight">Blinkit Clone</div>
              <div className="text-xs text-gray-500">Phase 1 UI starter</div>
            </div>
          </div>

          <nav className="flex items-center gap-4 text-sm">
            <Link
              to="/products"
              className={
                location.pathname.startsWith('/products')
                  ? 'font-semibold text-gray-900'
                  : 'text-gray-600 hover:text-gray-900'
              }
            >
              Products
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>

      <footer className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-gray-500">
          UI starter: React + TS + Vite + Tailwind + React Router + TanStack Query
        </div>
      </footer>
    </div>
  )
}
