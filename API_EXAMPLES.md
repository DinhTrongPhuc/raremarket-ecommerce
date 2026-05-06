# API Usage Examples

## Authentication

### Register

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "Password123",
    "firstName": "John",
    "lastName": "Doe",
    "role": "buyer"
  }'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

Response includes:

- `user`: User object
- `token`: JWT token for authentication
- `expiresIn`: Token expiration time

### Get Profile

```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer <token>"
```

## Products

### List Products

```bash
# Get all products
curl -X GET http://localhost:5000/api/products

# With filters
curl -X GET "http://localhost:5000/api/products?category=Electronics&minPrice=100&maxPrice=1000&page=1&limit=20"

# Search
curl -X GET "http://localhost:5000/api/products?search=laptop"
```

### Get Product Details

```bash
curl -X GET http://localhost:5000/api/products/{productId}
```

### Create Product (Seller only)

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "name": "Wireless Headphones",
    "description": "High-quality wireless headphones with noise cancellation",
    "price": 199.99,
    "category": "Electronics",
    "stock": 50,
    "images": ["url1", "url2"]
  }'
```

### Update Product (Owner only)

```bash
curl -X PUT http://localhost:5000/api/products/{productId} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "price": 179.99,
    "stock": 45
  }'
```

### Delete Product (Owner only)

```bash
curl -X DELETE http://localhost:5000/api/products/{productId} \
  -H "Authorization: Bearer <token>"
```

## Orders

### Create Order

```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "productId": "{productId}",
    "quantity": 2,
    "shippingAddress": "123 Main St, City, State 12345",
    "paymentMethod": "credit_card"
  }'
```

### Get My Orders

```bash
curl -X GET http://localhost:5000/api/orders/user/my-orders \
  -H "Authorization: Bearer <token>"
```

### Get Order Details

```bash
curl -X GET http://localhost:5000/api/orders/{orderId} \
  -H "Authorization: Bearer <token>"
```

### Update Order Status (Seller only)

```bash
curl -X PUT http://localhost:5000/api/orders/{orderId} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "status": "shipped",
    "trackingNumber": "TRACKING123456"
  }'
```

### Cancel Order (Buyer only)

```bash
curl -X PUT http://localhost:5000/api/orders/{orderId}/cancel \
  -H "Authorization: Bearer <token>"
```

## Error Responses

### 401 Unauthorized

```json
{
  "statusCode": 401,
  "message": "Access token required"
}
```

### 403 Forbidden

```json
{
  "statusCode": 403,
  "message": "Insufficient permissions"
}
```

### 404 Not Found

```json
{
  "statusCode": 404,
  "message": "Product not found"
}
```

### 400 Bad Request

```json
{
  "statusCode": 400,
  "message": "Invalid request data"
}
```

## Testing with Postman

1. Create a new collection
2. Set base URL: `http://localhost:5000/api`
3. Add environment variables:
   - `token`: From login response
   - `productId`: From product creation
   - `orderId`: From order creation

## Rate Limiting

Currently no rate limiting. Consider implementing:

- Per-IP rate limiting
- Per-user rate limiting
- Endpoint-specific limits

## Pagination

Default: 20 items per page
Maximum: 100 items per page

Example:

```
GET /api/products?page=2&limit=50
```
