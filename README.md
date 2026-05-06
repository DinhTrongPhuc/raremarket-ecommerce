# RareMarket

RareMarket is a marketplace app built with:

- `backend`: Node.js + Express + TypeScript + MongoDB
- `frontend`: React + Vite + TypeScript + Zustand
- architecture: layered backend structure with domain, application, infrastructure, and presentation modules

The current app supports:

- JWT authentication
- persisted login state
- browse, filter, and view product details
- add to cart with persisted cart state
- checkout and order history
- category data loaded from MongoDB
- product reviews stored in MongoDB
- product publishing from the frontend

At the moment, any authenticated account can both buy and sell. The old buyer/seller split is no longer the active frontend flow.

## Project Structure

```text
RareMarket/
  backend/
    src/
      application/
      domain/
      infrastructure/
      presentation/
      scripts/
  frontend/
    src/
      components/
      hooks/
      pages/
      services/
      store/
      types/
      utils/
```

## Setup

### Backend

```bash
cd backend
npm install
```

Create `.env` with at least:

```env
NODE_ENV=development
PORT=5000
HOST=localhost
MONGODB_URI=mongodb://localhost:27017/raremarket
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

Start backend:

```bash
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend default URL: `http://localhost:5173`  
Backend default URL: `http://localhost:5000`

## Seed Data

Backend includes seed scripts for quick local testing:

```bash
cd backend
npm run seed:categories
npm run seed:products
```

Current seeded data includes:

- 10 categories
- sample products
- a sample seller account used by the seeded products

## Available Scripts

### Backend

```bash
npm run dev
npm run build
npm run start
npm run typecheck
npm run seed:categories
npm run seed:products
```

### Frontend

```bash
npm run dev
npm run build
npm run preview
npm run typecheck
```

## API Overview

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`
- `PUT /api/auth/profile`

### Products

- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

### Orders

- `POST /api/orders`
- `GET /api/orders/:id`
- `GET /api/orders/user/my-orders`
- `PUT /api/orders/:id`
- `PUT /api/orders/:id/cancel`

### Categories

- `GET /api/categories`

### Reviews

- `GET /api/reviews/product/:productId`
- `POST /api/reviews`

## Current Frontend Pages

- `/` home
- `/login`
- `/register`
- `/products`
- `/products/:id`
- `/sell`
- `/cart`
- `/checkout`
- `/orders`

## Database Collections

Main collections currently used by the app:

- `users`
- `products`
- `orders`
- `categories`
- `reviews`

There is also a cart schema in the backend codebase, but the current frontend cart flow is persisted locally in Zustand/localStorage rather than using a backend cart API.

## Notes

- Categories are now real MongoDB data, not just hardcoded frontend constants.
- Reviews are connected end to end: backend API, product detail UI, and product rating aggregation.
- Product `rating` and `totalReviews` are derived from stored reviews after review creation.
- Client-side navigation uses `react-router-dom` instead of full page reloads.

## Verification

Useful checks during development:

```bash
cd backend
npm run typecheck
npm run build
```

```bash
cd frontend
npm run typecheck
```

## Next Reasonable Improvements

- allow edit/delete review
- restrict reviews to users who actually purchased the product
- add backend cart API if server-side cart sync is needed
- add richer product management UI
- add tests for auth, orders, categories, and reviews
