# RareMarket - Getting Started Guide

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

## Quick Start

### 1. Clone and Navigate

```bash
cd RareMarket
```

### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB URI and configuration
# Example:
# MONGODB_URI=mongodb://localhost:27017/raremarket
# JWT_SECRET=your_secret_key_here
# PORT=5000

# Start MongoDB (if running locally)
# mongod

# Run development server
npm run dev
```

The backend API will be available at `http://localhost:5000/api`

### 3. Frontend Setup

```bash
# Navigate to frontend (in another terminal)
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Testing the Application

### Test Account

1. Navigate to http://localhost:5173
2. Click "Register" to create a new account
3. Fill in the registration form
4. Login with your credentials
5. Browse products and explore features

### Create a Test Product (as Seller)

1. Login as a seller user
2. Navigate to Dashboard
3. Create a new product with:
   - Name, description, price
   - Category selection
   - Stock quantity
   - Product images

### Place an Order

1. Login as a buyer
2. Browse products
3. Add items to cart
4. Proceed to checkout
5. Complete order

## Common Commands

### Backend

```bash
npm run dev         # Start development server
npm run build       # Build for production
npm run start       # Run production build
npm run typecheck   # Check TypeScript
npm run lint        # Lint code
```

### Frontend

```bash
npm run dev         # Start development server
npm run build       # Build for production
npm run preview     # Preview production build
npm run typecheck   # Check TypeScript
npm run lint        # Lint code
```

## Troubleshooting

### MongoDB Connection Error

- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network connectivity if using Atlas

### Port Already in Use

- Backend: Change PORT in .env
- Frontend: Vite uses 5173 by default, specify with `--port` if needed

### Module Not Found

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### CORS Issues

- Check CORS_ORIGIN in backend .env
- Ensure frontend URL matches

## Architecture Overview

### Clean Architecture Layers

1. **Domain Layer**
   - Pure business logic
   - Entities and interfaces
   - No external dependencies

2. **Application Layer**
   - Use cases and business rules
   - DTOs for data transformation
   - Orchestrates domain logic

3. **Infrastructure Layer**
   - Database access (MongoDB)
   - External services (JWT, email, etc.)
   - Implements interfaces from domain

4. **Presentation Layer**
   - Express routes and controllers
   - HTTP request/response handling
   - Middleware and validation

## API Documentation

### Authentication Endpoints

```
POST /api/auth/register
Body: {
  username: string,
  email: string,
  password: string,
  firstName: string,
  lastName: string,
  role?: 'buyer' | 'seller'
}

POST /api/auth/login
Body: {
  email: string,
  password: string
}

GET /api/auth/profile
Headers: Authorization: Bearer <token>

PUT /api/auth/profile
Headers: Authorization: Bearer <token>
Body: { firstName, lastName, ... }
```

### Product Endpoints

```
GET /api/products
Query: category, search, minPrice, maxPrice, page, limit

GET /api/products/:id

POST /api/products
Headers: Authorization: Bearer <token>
Body: { name, description, price, category, stock, images }

PUT /api/products/:id
Headers: Authorization: Bearer <token>
Body: { name, description, ... }

DELETE /api/products/:id
Headers: Authorization: Bearer <token>
```

### Order Endpoints

```
POST /api/orders
Headers: Authorization: Bearer <token>
Body: { productId, quantity, shippingAddress, paymentMethod }

GET /api/orders/:id
Headers: Authorization: Bearer <token>

GET /api/orders/user/my-orders
Headers: Authorization: Bearer <token>

PUT /api/orders/:id
Headers: Authorization: Bearer <token>
Body: { status, trackingNumber }

PUT /api/orders/:id/cancel
Headers: Authorization: Bearer <token>
```

## Performance Tips

1. **Database Indexing**
   - Add indexes on frequently queried fields
   - Create compound indexes for common filter combinations

2. **Caching**
   - Cache product listings
   - Cache frequently accessed user profiles

3. **API Optimization**
   - Implement pagination
   - Use field selection in queries
   - Compress responses

4. **Frontend Optimization**
   - Code splitting with React
   - Lazy load components
   - Optimize images
   - Use memoization for expensive computations

## Security Considerations

1. **Authentication**
   - Use strong JWT secrets
   - Implement refresh token rotation
   - Add HTTPS in production

2. **Data Validation**
   - Validate all user inputs
   - Sanitize database queries
   - Use type checking

3. **Authorization**
   - Implement role-based access
   - Verify user ownership of resources
   - Audit sensitive operations

4. **Database**
   - Use environment variables for credentials
   - Enable MongoDB authentication
   - Regular backups

## Deployment

### Backend Deployment (Heroku example)

```bash
# Create Heroku app
heroku create raremarket-api

# Set environment variables
heroku config:set MONGODB_URI=your_atlas_uri
heroku config:set JWT_SECRET=your_secret

# Deploy
git push heroku main
```

### Frontend Deployment (Vercel example)

```bash
# Vercel automatically detects Vite
vercel deploy
```

## Next Steps

1. Add email notifications
2. Implement payment gateway (Stripe)
3. Create admin dashboard
4. Add product reviews UI
5. Implement search recommendations
6. Add image upload functionality
7. Create seller analytics
8. Add wishlist feature
9. Implement real-time notifications
10. Add mobile app

## Support & Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [React Documentation](https://react.dev/)
- [Vite Guide](https://vitejs.dev/guide/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## License

MIT

---

Happy coding! 🚀
