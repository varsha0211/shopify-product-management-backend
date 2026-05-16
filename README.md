# Shopify MERN Backend

Backend application built with Node.js, Express, MongoDB, and Shopify Admin GraphQL API.

This project allows admins to:

- Fetch and list Shopify store products
- View complete product details
- Update product prices
- Store the last five product price changes in MongoDB
- Display current and previous product prices

---

# Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Shopify Admin GraphQL API
- Joi Validation
- Morgan Logger

---

# Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

SHOPIFY_STORE=your-store.myshopify.com

SHOPIFY_ACCESS_TOKEN=your_shopify_admin_access_token
```
git remote add origin git@github.com:varsha0211/shopify-product-management-backend.git
---

# Installation

## Clone Repository

```bash
git clone <repository-url>
```

## Install Dependencies

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

Server runs on:

```txt
http://localhost:5000
```

---

# API Endpoints

## Fetch All Products

```http
GET /api/products
```

## Get Single Product Details

```http
GET /api/products/:productId
```

## Update Product Price

```http
PUT /api/products/:variantId
```

Request Body:

```json
{
  "productId": "gid://shopify/Product/123456",
  "title": "T-Shirt",
  "oldPrice": 100,
  "newPrice": 200
}
```

## Get Product Price History

```http
GET /api/products/history/:productId
```

---

# Features Implemented

- Shopify Admin GraphQL API integration
- Product listing and details APIs
- Product price update functionality
- MongoDB price history tracking
- Last five price history storage
- Joi validation middleware
- Morgan request logging
- Service-based backend architecture
- Environment-based configuration

---

# Architecture Decisions

- Shopify is used as the source of truth for current product data
- MongoDB stores only historical product price changes
- Service layer architecture is used for better scalability and separation of concerns
- Joi validation is used to validate API request payloads

---

# Future Improvements

- Authentication & Authorization
- Pagination
- Swagger API Documentation
- Docker Support
- Unit Testing
- Rate Limiting