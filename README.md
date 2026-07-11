# 🛒 NearBuy - Hyperlocal Quick Commerce Frontend

A modern, responsive frontend for a **hyperlocal quick commerce platform** (Blinkit/Zepto clone) built with **React 18**, **TypeScript**, and **Vite**. This application provides a seamless shopping experience with real-time cart management, product search, and a beautiful UI.

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Integration](#-api-integration)
- [State Management](#-state-management)
- [Key Components](#-key-components)
- [Backend Integration](#-backend-integration)
- [Screenshots](#-screenshots)

---

## ✨ Features

### Core Features
- 🔍 **Real-time Product Search** - Debounced search (300ms) with instant results
- 🛒 **Shopping Cart** - Add, update, remove items with persistent cart state
- 📦 **Product Catalog** - Grid view with product cards showing price, brand, category
- 🎨 **Modern UI** - Gradient-based design with smooth animations and transitions

### Technical Features
- ⚡ **Optimistic Updates** - Instant UI feedback before API confirmation
- 🔄 **React Query Caching** - Smart data fetching with automatic cache invalidation
- 📱 **Responsive Design** - Mobile-first approach with Tailwind CSS
- 🔐 **Cart ID Management** - UUID-based anonymous cart tracking via localStorage

---

## 🛠 Tech Stack

### Core Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3.1 | UI Library with Hooks |
| **TypeScript** | 5.6.3 | Type Safety & IntelliSense |
| **Vite** | 5.4.10 | Build Tool & Dev Server |
| **React Router** | 6.28.0 | Client-side Routing |

### Styling & UI

| Technology | Version | Purpose |
|------------|---------|---------|
| **Tailwind CSS** | 3.4.15 | Utility-first CSS Framework |
| **clsx** | 2.1.1 | Conditional Class Names |
| **tailwind-merge** | 2.5.4 | Merge Tailwind Classes |

### Data Fetching & State

| Technology | Version | Purpose |
|------------|---------|---------|
| **TanStack Query** | 5.59.13 | Server State Management |
| **Axios** | 1.7.7 | HTTP Client |
| **React Context** | Built-in | Global Cart State |

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │    Pages     │  │  Components  │  │    Context/Hooks     │  │
│  │              │  │              │  │                      │  │
│  │ ProductsPage │  │ ProductCard  │  │ CartContext          │  │
│  │ CartPage     │  │ AppLayout    │  │ useCart()            │  │
│  │              │  │ UI Components│  │ useDebouncedValue()  │  │
│  └──────┬───────┘  └──────┬───────┘  └──────────┬───────────┘  │
│         │                 │                      │              │
│         └─────────────────┼──────────────────────┘              │
│                           │                                     │
│                    ┌──────▼───────┐                             │
│                    │  API Layer   │                             │
│                    │              │                             │
│                    │ products.ts  │                             │
│                    │ cart.ts      │                             │
│                    │ client.ts    │                             │
│                    └──────┬───────┘                             │
│                           │                                     │
├───────────────────────────┼─────────────────────────────────────┤
│                           │ HTTP (Axios)                        │
│                           ▼                                     │
│              ┌─────────────────────────┐                        │
│              │   Backend API Gateway   │                        │
│              │   (Spring Boot)         │                        │
│              └─────────────────────────┘                        │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
src/
├── api/                    # API layer
│   ├── client.ts           # Axios instance configuration
│   ├── products.ts         # Product API calls
│   ├── cart.ts             # Cart API calls
│   └── types.ts            # TypeScript interfaces
│
├── components/             # Reusable components
│   ├── ui/                 # Base UI components
│   │   ├── button.tsx      # Button component (shadcn-style)
│   │   ├── card.tsx        # Card component
│   │   └── input.tsx       # Input component
│   ├── ProductCard.tsx     # Product display card
│   └── AppLayout.tsx       # App layout wrapper
│
├── lib/                    # Utilities & hooks
│   ├── CartContext.tsx     # Cart state management
│   ├── cartId.ts           # Cart ID utilities
│   ├── cn.ts               # Class name utility
│   ├── useDebouncedValue.ts # Debounce hook
│   └── utils.ts            # Helper functions
│
├── pages/                  # Page components
│   ├── ProductsPage.tsx    # Product search & listing
│   └── CartPage.tsx        # Shopping cart view
│
├── App.tsx                 # Root component & routing
├── main.tsx                # Application entry point
├── index.css               # Global styles
└── styles.css              # Additional styles
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (recommended)
- **npm** or **yarn**
- Backend API running (see [Backend Integration](#-backend-integration))

### Installation

```bash
# Clone the repository
git clone https://github.com/Pradeep10Apar/blinkit-hyperlocal_frontend.git

# Navigate to project directory
cd blinkit-hyperlocal_frontend

# Install dependencies
npm install
```

### Configuration

```bash
# Copy environment template
cp .env.example .env

# Edit .env file (optional - defaults to localhost:8080)
VITE_API_BASE_URL=http://localhost:8080
```

### Run Development Server

```bash
npm run dev
```

Application will be available at: **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🔌 API Integration

### Backend Endpoints Expected

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/products/search?q={query}&page=0&size=20` | Search products |
| `GET` | `/api/cart/{cartId}` | Get cart details |
| `POST` | `/api/cart/{cartId}/items` | Add item to cart |
| `PATCH` | `/api/cart/{cartId}/items/{productId}` | Update item quantity |
| `DELETE` | `/api/cart/{cartId}/items/{productId}` | Remove item from cart |

### Type Definitions

```typescript
// Product Type
type Product = {
  id: string
  name: string
  brand?: string | null
  category?: string | null
  price: number
  active: boolean
}

// Cart Type
type Cart = {
  cartId: string
  items: CartItem[]
  totalQuantity: number
  subtotal: number
  updatedAt: string
}

// Cart Item Type
type CartItem = {
  productId: string
  name: string
  brand?: string | null
  unitPrice: number
  quantity: number
  lineTotal: number
}
```

---

## 🎯 State Management

### Cart Context Pattern

The application uses **React Context** for global cart state management:

```typescript
// Usage in components
const { cart, addToCart, updateQuantity, removeItem } = useCart()

// Add item
await addToCart(productId, quantity)

// Update quantity
await updateQuantity(productId, newQuantity)

// Remove item
await removeItem(productId)
```

### TanStack Query for Server State

```typescript
// Product search with caching
const { data, isFetching, isError } = useQuery({
  queryKey: ['products', 'search', debouncedQuery],
  queryFn: () => searchProducts({ q: debouncedQuery }),
  enabled: queryEnabled,
})
```

---

## 🧩 Key Components

### ProductCard
- Displays product information (name, brand, category, price)
- Add to cart functionality with loading states
- Gradient hover effects

### CartPage
- Lists all cart items with quantities
- Quantity adjustment (+/-) controls
- Item removal
- Real-time subtotal calculation

### ProductsPage
- Search input with debounced API calls (300ms)
- Loading spinner during fetch
- Error handling with user-friendly messages
- Empty state for no search query

---

## 🔗 Backend Integration

This frontend is designed to work with the **Blinkit Clone Backend** (Spring Boot microservices):

**Backend Repository:** [blinkit_clone](https://github.com/Pradeep10Apar/blinkit_clone/tree/feature/papar/hyperlocal_quick_commerce)

### Backend Tech Stack
- Spring Boot 3.x
- PostgreSQL (Products, Orders)
- Redis (Cart Storage)
- Elasticsearch (Product Search)
- Kafka (Event Streaming)

### Running Full Stack

1. Start backend services (Docker Compose)
2. Start frontend: `npm run dev`
3. Access: http://localhost:5173

---

## 📸 Screenshots

### Product Search
- Hero section with gradient background
- Real-time search with debouncing
- Product grid with cards

### Shopping Cart
- Cart items with quantity controls
- Price calculations
- Remove item functionality

---

## 📄 License

This project is for educational and portfolio purposes.

---

## 👨‍💻 Author

**Pradeep Aparanji**

- GitHub: [@Pradeep10Apar](https://github.com/Pradeep10Apar)

---

## 🙏 Acknowledgments

- Inspired by Blinkit, Zepto, and other quick commerce platforms
- UI components inspired by shadcn/ui
- Built with modern React patterns and best practices

## Next steps (we’ll do together)
- Add backend search endpoint using Elasticsearch (fuzzy + boosting)
- Autocomplete API + UI dropdown
- Admin bulk upload UI (CSV first, Excel next)
- OTP login + role-based routing (Admin / StoreOwner / Customer)
