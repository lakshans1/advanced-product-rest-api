# Product Management REST API

A RESTful API for managing products using Node.js,
Express.js, MongoDB, and Mongoose.

This project focuses on backend development, data
validation, error handling, and efficient data retrieval.

## Features

- Product CRUD operations
- Request data validation
- Mongoose schema validation
- Centralized error-handling middleware
- Product searching
- Category and price filtering
- Ascending and descending sorting
- Pagination
- HTTP status code management
- MongoDB database integration
- Environment variable configuration

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Postman / Thunder Client
- Git & GitHub

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get product by ID |
| POST | /api/products | Create a product |
| PUT | /api/products/:id | Update a product |
| PATCH | /api/products/:id | Partially update a product |
| DELETE | /api/products/:id | Delete a product |

## Product Validation

| Field | Validation |
|-------|------------|
| name | Required, minimum 2 characters |
| category | Required, non-empty string |
| price | Required, non-negative number |
| stock | Required, non-negative integer |

## Query Parameters

| Parameter | Description |
|-----------|-------------|
| search | Search by product name |
| category | Filter by category |
| minPrice | Minimum product price |
| maxPrice | Maximum product price |
| sortBy | Field used for sorting |
| order | asc or desc |
| page | Page number |
| limit | Products per page |

## Example Requests

### Search Products

GET /api/products?search=mouse

### Filter Products

GET /api/products?category=Electronics

### Sort Products

GET /api/products?sortBy=price&order=asc

### Pagination

GET /api/products?page=1&limit=5

## Sample Product

```json
{
  "name": "Wireless Mouse",
  "category": "Electronics",
  "price": 2500,
  "stock": 15
}
```

## Installation and Setup

1. Clone the repository.

```bash
git clone https://github.com/lakshans1/product-management-rest-api.git
```

2. Navigate to the project directory.

```bash
cd product-management-rest-api
```

3. Install dependencies.

```bash
npm install
```

4. Create a `.env` file.

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/productDB
```

5. Start the server.

```bash
node app.js
```

## Academic Information

- Module: SWT 22022
- Subject: Practical for Internet Application Development
- Labs: 10 & 11
- Faculty: Faculty of Technology
- University: South Eastern University of Sri Lanka

## Project Status

In Progress - Backend API development and enhancements.

## Author

Lakshan Dharmasena

- GitHub: https://github.com/lakshans1
- LinkedIn: https://www.linkedin.com/in/lakshan-s01/
