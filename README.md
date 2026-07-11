# Blinkit Clone UI - Starter (Phase 1 UI)

This is a ready-to-run UI starter for your Blinkit Clone project.

## Tech
- React + TypeScript (Vite)
- Tailwind CSS
- shadcn-style UI components (minimal `Button` + `Input` included inside the repo)
- React Router
- TanStack Query (React Query)
- Axios

## Prerequisites
- Node.js 18+ (recommended)

## Run
1) Install dependencies

```bash
npm install
```

2) Configure backend base URL

Copy `.env.example` to `.env` and (optionally) update the backend URL:

```bash
cp .env.example .env
```

3) Start dev server

```bash
npm run dev
```

UI will be available at `http://localhost:5173`.

## What works right now
- `/products` page with a search box and results grid
- Debounced search (300ms)
- Uses TanStack Query for caching/loading/errors

## Backend endpoint expected
The UI calls:

`GET /api/products/search?q=<text>&page=0&size=20`

If that endpoint isn't implemented yet, the UI will show an error box (expected).

## Next steps (we’ll do together)
- Add backend search endpoint using Elasticsearch (fuzzy + boosting)
- Autocomplete API + UI dropdown
- Admin bulk upload UI (CSV first, Excel next)
- OTP login + role-based routing (Admin / StoreOwner / Customer)
