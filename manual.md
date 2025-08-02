# Product Management System with JWT Authentication - Manual

## Overview

This is a complete CRUD (Create, Read, Update, Delete) API system for product management built with Next.js, featuring **JWT-based authentication and authorization**. The system provides secure access to product management through both API endpoints and a user-friendly web interface.

## 🔐 Security Features

- ✅ **JWT Authentication**: Secure token-based authentication system
- ✅ **Password Hashing**: bcrypt encryption for secure password storage
- ✅ **Protected Routes**: All product endpoints require valid authentication
- ✅ **Token Validation**: Automatic token verification and expiration handling
- ✅ **Session Management**: Secure login/logout functionality
- ✅ **User Registration**: New user account creation with validation

## 📚 Features

- ✅ **Complete CRUD Operations**: Create, Read, Update, Delete products (authenticated users only)
- ✅ **Search Functionality**: Search products by name, description, or category
- ✅ **Pagination Support**: Handle large datasets efficiently
- ✅ **Input Validation**: Server-side validation for all operations
- ✅ **Error Handling**: Comprehensive error handling and user feedback
- ✅ **Responsive Design**: Works on desktop and mobile devices
- ✅ **RESTful API**: Clean, standard REST API endpoints with authentication
- ✅ **Interactive API Documentation**: Swagger UI with authentication support
- ✅ **OpenAPI 3.0 Specification**: Industry-standard API documentation format
- ✅ **Real-time API Testing**: Test endpoints directly from the documentation interface

## Installation & Setup

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Setup Steps

1. **Navigate to project directory**
   ```bash
   cd /Users/naruaponsuwanwijit/Desktop/project/codespace/nextjs-jwt
   ```

2. **Install dependencies**
   ```bash
   npm install
   # Dependencies include:
   # - next: Next.js framework
   # - react: React library
   # - react-dom: React DOM library
   # - swagger-ui-react: Interactive API documentation
   # - swagger-jsdoc: OpenAPI specification generator
   # - jsonwebtoken: JWT token generation and verification
   # - bcryptjs: Password hashing and verification
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Main application: http://localhost:3000
   - Login page: http://localhost:3000/login
   - Register page: http://localhost:3000/register
   - Product Management: http://localhost:3000/products (requires authentication)
   - API Documentation (Swagger): http://localhost:3000/api-docs
   - OpenAPI JSON Spec: http://localhost:3000/api/swagger

## 🔐 Authentication System

### Demo Accounts

The system comes with pre-configured demo accounts for testing:

| Username | Password | Role |
|----------|----------|------|
| `admin`  | `admin123` | Administrator |
| `user`   | `user123`  | Regular User |

### Authentication Flow

1. **Login/Register**: Users must authenticate before accessing product management features
2. **JWT Token**: Upon successful login, a JWT token is generated and stored in localStorage
3. **Protected Routes**: All product API endpoints require a valid JWT token
4. **Token Validation**: Tokens are validated on each API request
5. **Automatic Logout**: Invalid or expired tokens trigger automatic logout

### Environment Variables

Create a `.env.local` file in the project root with the following:

```bash
# JWT Secret Key (change this in production!)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-123456789
```

### Authentication API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/login` | User login | ❌ |
| POST | `/api/auth/register` | User registration | ❌ |
| GET | `/api/auth/profile` | Get user profile | ✅ |

## File Structure

```
/Users/naruaponsuwanwijit/Desktop/project/codespace/nextjs-jwt/
├── next.config.js               # Next.js configuration with webpack settings
├── .env.local                   # Environment variables (JWT secret)
├── data/
│   ├── products.js              # Product data storage and helper functions
│   └── users.js                 # User data storage and authentication functions
├── lib/
│   ├── swagger.js               # OpenAPI 3.0 specification with auth
│   └── auth.js                  # JWT authentication middleware and utilities
├── pages/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login.js         # POST /api/auth/login
│   │   │   ├── register.js      # POST /api/auth/register
│   │   │   └── profile.js       # GET /api/auth/profile
│   │   ├── products/
│   │   │   ├── index.js         # GET /api/products, POST /api/products (protected)
│   │   │   └── [id].js          # GET/PUT/DELETE /api/products/[id] (protected)
│   │   └── swagger.js           # GET /api/swagger (OpenAPI JSON)
│   ├── login.js                 # Login page
│   ├── register.js              # Registration page
│   ├── products.js              # Product management page (protected)
│   ├── api-docs.js              # Interactive Swagger UI documentation
│   ├── _app.js                  # Next.js app configuration with Swagger CSS
│   └── index.js                 # Main page with navigation and auth info
├── components/
│   ├── ProductManager.js        # Main product management component
│   └── ProductManager.module.css # Styling for product manager
├── styles/
│   └── home.module.css          # Additional styling
└── manual.md                    # This documentation file
```

## API Documentation

### Base URL
All API endpoints are relative to your application's base URL (e.g., `http://localhost:3000`)

### Interactive Documentation (Swagger UI)

The API includes interactive documentation powered by Swagger UI with **JWT authentication support**, which allows you to:

- **Explore all endpoints** with detailed descriptions and parameters
- **Test API calls directly** from the browser interface with authentication
- **View request/response schemas** with examples
- **Copy curl commands** for command-line testing
- **Authenticate once** and test all protected endpoints

**Access the interactive documentation at**: `http://localhost:3000/api-docs`

#### 🔐 Using Authentication in Swagger UI

1. **Login First**: Use the `/api/auth/login` endpoint to get a JWT token
2. **Authorize**: Click the "Authorize" button (🔒) in Swagger UI
3. **Enter Token**: Paste your JWT token in the format: `Bearer your-token-here`
4. **Test Protected Endpoints**: Now you can test all product endpoints

#### Features of the Swagger UI:
- **Try it out**: Click on any endpoint to expand and test with real data
- **Authentication Support**: Built-in JWT token authentication
- **Model schemas**: View detailed data structures for requests and responses
- **Example values**: Pre-filled example data for easy testing
- **Response codes**: Complete list of possible HTTP status codes including auth errors
- **Download OpenAPI spec**: Access the raw OpenAPI 3.0 JSON specification

#### OpenAPI Specification
The complete OpenAPI 3.0 specification is available at:
- **JSON format**: `http://localhost:3000/api/swagger`
- **Interactive UI**: `http://localhost:3000/api-docs`

### How to Use Swagger UI

#### Getting Started with Swagger UI

1. **Access the Documentation**
   - Open your browser and navigate to `http://localhost:3000/api-docs`
   - The Swagger UI interface will load with all available endpoints

2. **Understanding the Interface**
   - **Authentication Section**: Login and registration endpoints (no auth required)
   - **Protected Endpoints**: All product endpoints require JWT authentication (🔒 lock icon)
   - **Endpoint List**: All API endpoints are listed with their HTTP methods (GET, POST, PUT, DELETE)
   - **Color Coding**: Different colors represent different HTTP methods
     - 🟢 Green: GET requests (read operations)
     - 🟡 Yellow: POST requests (create operations)
     - 🟠 Orange: PUT requests (update operations)
     - 🔴 Red: DELETE requests (delete operations)

#### Step-by-Step Usage Guide

##### 1. **Authentication Setup (Required for Product Endpoints)**
   
   **Step 1a: Login to Get JWT Token**
   - Click on `POST /api/auth/login` to expand
   - Click **"Try it out"**
   - Use demo credentials in the request body:
   ```json
   {
     "username": "admin",
     "password": "admin123"
   }
   ```
   - Click **"Execute"**
   - Copy the `token` value from the response

   **Step 1b: Authorize in Swagger UI**
   - Click the **"Authorize"** button (🔒) at the top of the page
   - In the "Value" field, enter: `Bearer your-copied-token-here`
   - Click **"Authorize"**
   - Click **"Close"**
   - You're now authenticated and can access all product endpoints!

##### 2. **Exploring Endpoints**
   ```
   Click on any endpoint to expand and see:
   - Description of what the endpoint does
   - Required and optional parameters
   - Request body schema (for POST/PUT)
   - Response examples with status codes
   - Data models and schemas
   - Authentication requirements (🔒 for protected endpoints)
   ```

##### 3. **Testing GET Requests**
   - Click on `GET /api/products` to expand
   - Click the **"Try it out"** button
   - Modify parameters if needed:
     - `page`: Page number (default: 1)
     - `limit`: Items per page (default: 10)
     - `search`: Search term (optional)
   - Click **"Execute"** to make the API call
   - View the response below with status code and data

##### 4. **Testing POST Requests (Create Product)**
   - Click on `POST /api/products` to expand
   - Click **"Try it out"**
   - Edit the request body JSON:
   ```json
   {
     "name": "Your Product Name",
     "description": "Product description here",
     "price": 99.99,
     "category": "Electronics",
     "stock": 50
   }
   ```
   - Click **"Execute"**
   - Check the response for the newly created product

##### 5. **Testing PUT Requests (Update Product)**
   - Click on `PUT /api/products/{id}` to expand
   - Click **"Try it out"**
   - Enter a valid product ID in the `id` field
   - Modify the request body with fields you want to update:
   ```json
   {
     "price": 149.99,
     "stock": 25
   }
   ```
   - Click **"Execute"**
   - Verify the updated product data in the response

##### 6. **Testing DELETE Requests**
   - Click on `DELETE /api/products/{id}` to expand
   - Click **"Try it out"**
   - Enter the ID of the product you want to delete
   - Click **"Execute"**
   - Confirm the success message in the response

#### Advanced Swagger Features

##### 1. **Model Schemas**
   - Scroll down to see **"Models"** section
   - Click on any model (Product, ProductInput, etc.) to expand
   - View detailed field descriptions, data types, and constraints
   - Use these as reference for API requests

##### 2. **Response Examples**
   - Each endpoint shows example responses for different status codes
   - **200**: Successful operations
   - **400**: Bad request (validation errors)
   - **404**: Not found
   - **500**: Server errors

##### 3. **Copy as cURL**
   - After executing any request, scroll down to see the cURL equivalent
   - Copy the command to use in terminal or other applications
   - Example generated cURL for authenticated endpoints:
   ```bash
   # Login first to get token
   curl -X 'POST' \
     'http://localhost:3000/api/auth/login' \
     -H 'accept: application/json' \
     -H 'Content-Type: application/json' \
     -d '{"username": "admin", "password": "admin123"}'

   # Then use the token for protected endpoints
   curl -X 'GET' \
     'http://localhost:3000/api/products?page=1&limit=10' \
     -H 'accept: application/json' \
     -H 'Authorization: Bearer YOUR_JWT_TOKEN_HERE'
   ```

#### Swagger UI Tips and Best Practices

##### 1. **Data Validation Testing**
   - Try invalid data to see validation errors:
     - Leave required fields empty
     - Use negative prices
     - Use non-numeric values for numeric fields
   - Observe the 400 status responses with error messages

##### 2. **Search and Pagination Testing**
   - Test search functionality:
     - Search for "iPhone" to see filtered results
     - Try partial matches like "Pro"
     - Test case-insensitive searches
   - Test pagination:
     - Use different page numbers
     - Try different limit values (1, 5, 100)

##### 3. **Error Handling Verification**
   - Test with non-existent product IDs (e.g., 999999)
   - Try updating or deleting non-existent products
   - Verify proper 404 responses
   - **Test authentication errors**:
     - Try accessing product endpoints without authentication (should return 401)
     - Use an invalid/expired token (should return 403)
     - Test with malformed authorization headers

##### 4. **Authentication Testing**
   - **Test login with valid credentials**:
     - Use demo accounts (admin/admin123, user/user123)
     - Verify JWT token is returned
   - **Test login with invalid credentials**:
     - Wrong username or password should return 401
   - **Test registration**:
     - Create new user accounts
     - Verify automatic login after registration
   - **Test token expiration**:
     - Wait for token to expire (24 hours) or use an old token
     - Verify 403 response for expired tokens

##### 5. **Data Consistency Testing**
   - Create a product, then immediately retrieve it
   - Update a product and verify changes
   - Delete a product and confirm it's no longer accessible

#### Common Swagger UI Operations

##### Creating a Complete Authenticated Workflow:
1. **Authenticate first** (POST /api/auth/login) - Get JWT token
2. **Authorize in Swagger UI** - Click 🔒 and enter Bearer token
3. **List all products** (GET /api/products)
4. **Create a new product** (POST /api/products)
5. **Retrieve the created product** (GET /api/products/{id})
6. **Update the product** (PUT /api/products/{id})
7. **Search for the product** (GET /api/products?search=productname)
8. **Delete the product** (DELETE /api/products/{id})
9. **Check user profile** (GET /api/auth/profile)

##### Sample Test Data for Creating Products:
```json
{
  "name": "Test Laptop",
  "description": "High-performance laptop for testing API",
  "price": 1299.99,
  "category": "Electronics",
  "stock": 15
}
```

```json
{
  "name": "Test Headphones",
  "description": "Premium wireless headphones",
  "price": 299.99,
  "category": "Audio",
  "stock": 30
}
```

#### Troubleshooting Swagger UI

##### Common Issues and Solutions:

1. **"Try it out" button not working**
   - Ensure the development server is running
   - Check browser console for JavaScript errors
   - Refresh the page and try again

2. **API requests failing**
   - Verify the server is running on port 3000
   - Check if the API endpoints are accessible directly
   - Look at the browser network tab for request details
   - **For product endpoints**: Ensure you're authenticated (see auth issues below)

3. **Authentication Issues**
   - **401 Unauthorized**: You haven't provided a valid JWT token
     - Solution: Login first using /api/auth/login
     - Then click "Authorize" in Swagger UI and enter: `Bearer your-token`
   - **403 Forbidden**: Your token is invalid or expired
     - Solution: Login again to get a fresh token
     - Tokens expire after 24 hours
   - **"Authorize" button not working**: 
     - Refresh the page and try again
     - Clear browser cache
     - Ensure you're using the format: `Bearer your-token-here`

4. **Schema validation errors**
   - Ensure all required fields are provided
   - Check data types match the schema requirements
   - Verify numeric fields contain valid numbers

5. **UI loading issues**
   - Clear browser cache and reload
   - Check if Swagger UI CSS is loading properly
   - Ensure all dependencies are installed

#### Exporting and Sharing API Documentation

##### 1. **Download OpenAPI Specification**
   - Access the raw JSON: `http://localhost:3000/api/swagger`
   - Save the JSON file for sharing or importing into other tools

##### 2. **Integration with Other Tools**
   - Import the OpenAPI spec into Postman
   - Use with API testing tools like Insomnia
   - Generate client SDKs using OpenAPI generators

##### 3. **Documentation Export**
   - Generate static HTML documentation
   - Share the Swagger UI URL with team members
   - Use for API documentation in project wikis

### API Endpoints

#### Authentication Endpoints

##### 1. User Login
- **Endpoint**: `POST /api/auth/login`
- **Description**: Authenticate user and receive JWT token
- **Authentication**: ❌ Not required
- **Required Fields**: `username`, `password`

**Example Request**:
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

**Example Response**:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "username": "admin",
      "email": "admin@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

##### 2. User Registration
- **Endpoint**: `POST /api/auth/register`
- **Description**: Register a new user account
- **Authentication**: ❌ Not required
- **Required Fields**: `username`, `email`, `password`

**Example Request**:
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "newuser",
    "email": "newuser@example.com",
    "password": "password123"
  }'
```

##### 3. Get User Profile
- **Endpoint**: `GET /api/auth/profile`
- **Description**: Get current authenticated user profile
- **Authentication**: ✅ Required (JWT token)

**Example Request**:
```bash
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

#### Product Endpoints (🔒 Authentication Required)

##### 1. Get All Products
- **Endpoint**: `GET /api/products`
- **Description**: Retrieve all products with optional search and pagination
- **Authentication**: ✅ Required (JWT token)
- **Query Parameters**:
  - `page` (optional): Page number for pagination (default: 1)
  - `limit` (optional): Number of items per page (default: 10)
  - `search` (optional): Search term to filter products

**Example Requests**:
```bash
# Get all products
curl http://localhost:3000/api/products \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"

# Get products with pagination
curl "http://localhost:3000/api/products?page=1&limit=5" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"

# Search products
curl "http://localhost:3000/api/products?search=iPhone" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

**Example Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "iPhone 15 Pro",
      "description": "Latest iPhone with A17 Pro chip and titanium design",
      "price": 999.99,
      "category": "Electronics",
      "stock": 50,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "current": 1,
    "pages": 1,
    "count": 5
  }
}
```

##### 2. Create Product
- **Endpoint**: `POST /api/products`
- **Description**: Create a new product
- **Authentication**: ✅ Required (JWT token)
- **Required Fields**: `name`, `description`, `price`, `category`
- **Optional Fields**: `stock`

**Example Request**:
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -d '{
    "name": "New Product",
    "description": "Product description",
    "price": 99.99,
    "category": "Electronics",
    "stock": 10
  }'
```

**Example Response**:
```json
{
  "success": true,
  "data": {
    "id": 6,
    "name": "New Product",
    "description": "Product description",
    "price": 99.99,
    "category": "Electronics",
    "stock": 10,
    "createdAt": "2024-01-20T12:00:00Z",
    "updatedAt": "2024-01-20T12:00:00Z"
  },
  "message": "Product created successfully"
}
```

##### 3. Get Single Product
- **Endpoint**: `GET /api/products/[id]`
- **Description**: Retrieve a specific product by ID
- **Authentication**: ✅ Required (JWT token)

**Example Request**:
```bash
curl http://localhost:3000/api/products/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

**Example Response**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "iPhone 15 Pro",
    "description": "Latest iPhone with A17 Pro chip and titanium design",
    "price": 999.99,
    "category": "Electronics",
    "stock": 50,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

##### 4. Update Product
- **Endpoint**: `PUT /api/products/[id]`
- **Description**: Update an existing product (partial updates supported)
- **Authentication**: ✅ Required (JWT token)
- **Fields**: Any combination of `name`, `description`, `price`, `category`, `stock`

**Example Request**:
```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -d '{
    "price": 899.99,
    "stock": 45
  }'
```

**Example Response**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "iPhone 15 Pro",
    "description": "Latest iPhone with A17 Pro chip and titanium design",
    "price": 899.99,
    "category": "Electronics",
    "stock": 45,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-20T12:30:00Z"
  },
  "message": "Product updated successfully"
}
```

##### 5. Delete Product
- **Endpoint**: `DELETE /api/products/[id]`
- **Description**: Delete a specific product
- **Authentication**: ✅ Required (JWT token)

**Example Request**:
```bash
curl -X DELETE http://localhost:3000/api/products/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

**Example Response**:
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

## Error Handling

The API returns consistent error responses with appropriate HTTP status codes:

### Common Error Responses

**400 Bad Request** - Validation errors:
```json
{
  "success": false,
  "message": "Missing required fields: name, description, price, category"
}
```

**401 Unauthorized** - Authentication required:
```json
{
  "success": false,
  "message": "Access token required"
}
```

**403 Forbidden** - Invalid or expired token:
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

**404 Not Found** - Resource not found:
```json
{
  "success": false,
  "message": "Product not found"
}
```

**409 Conflict** - Resource already exists:
```json
{
  "success": false,
  "message": "Username or email already exists"
}
```

**405 Method Not Allowed** - Invalid HTTP method:
```json
{
  "success": false,
  "message": "Method GET not allowed"
}
```

**500 Internal Server Error** - Server errors:
```json
{
  "success": false,
  "message": "Error creating product",
  "error": "Detailed error message"
}
```

## Data Model

### Product Schema

```javascript
{
  id: Number,          // Auto-generated unique identifier
  name: String,        // Product name (required)
  description: String, // Product description (required)
  price: Number,       // Product price (required, must be > 0)
  category: String,    // Product category (required)
  stock: Number,       // Available stock (optional, default: 0)
  createdAt: String,   // ISO timestamp (auto-generated)
  updatedAt: String    // ISO timestamp (auto-updated)
}
```

## Web Interface Usage

### Accessing the Product Manager

1. Open your browser and navigate to `http://localhost:3000`
2. Click on "Go to Product Management" button
3. Or directly access `http://localhost:3000/products`

### Features of the Web Interface

#### 1. **Product List View**
- Displays all products in a card-based grid layout
- Shows product name, description, price, category, stock, and creation date
- Responsive design that works on mobile and desktop

#### 2. **Search Functionality**
- Real-time search across product names, descriptions, and categories
- Clear search button to reset filters
- Search results update the product grid immediately

#### 3. **Add New Product**
- Click "Add Product" button to open the creation form
- Fill in required fields: name, description, price, category
- Optionally set initial stock quantity
- Form validation ensures all required fields are completed

#### 4. **Edit Product**
- Click "Edit" button on any product card
- Pre-populates form with existing product data
- Make changes and click "Update Product"
- Changes are reflected immediately in the product list

#### 5. **Delete Product**
- Click "Delete" button on any product card
- Confirmation dialog prevents accidental deletions
- Product is removed immediately from the list

#### 6. **Error Handling**
- User-friendly error messages for failed operations
- Form validation with inline feedback
- Network error handling with retry suggestions

## Example Data

The system comes pre-loaded with sample products:

1. **iPhone 15 Pro** - $999.99 (Electronics)
2. **MacBook Air M3** - $1299.99 (Electronics)
3. **Sony WH-1000XM5** - $399.99 (Audio)
4. **Samsung Galaxy S24** - $899.99 (Electronics)
5. **Nintendo Switch OLED** - $349.99 (Gaming)

## Development Notes

### Data Storage
- Currently uses in-memory storage (data persists during server session)
- For production, consider integrating with a database (MongoDB, PostgreSQL, etc.)
- Data is stored in `/data/products.js` with helper functions for CRUD operations

### Validation Rules
- **Name**: Required, string
- **Description**: Required, string
- **Price**: Required, number, must be greater than 0
- **Category**: Required, string
- **Stock**: Optional, number, defaults to 0

### API Design Principles
- RESTful endpoint structure
- Consistent JSON response format
- Appropriate HTTP status codes
- Comprehensive error handling
- Support for common operations (search, pagination)

## Testing the API

### Using Swagger UI (Recommended)

The easiest way to test the API is through the interactive Swagger UI:

1. **Open Swagger UI**: Navigate to `http://localhost:3000/api-docs`
2. **Select an endpoint**: Click on any API endpoint to expand it
3. **Click "Try it out"**: Enable the interactive testing mode
4. **Enter parameters**: Fill in required parameters and request body
5. **Execute**: Click the "Execute" button to make the API call
6. **View results**: See the response data, status code, and headers

**Benefits of using Swagger UI:**
- No need to remember API endpoint URLs
- Built-in request validation
- Automatic request/response formatting
- Example data provided for all fields
- Real-time testing with immediate feedback

### Using curl

```bash
# Test GET all products
curl -i http://localhost:3000/api/products

# Test POST create product
curl -i -X POST http://localhost:3000/api/products \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Test Product","description":"Test","price":19.99,"category":"Test"}'

# Test GET single product
curl -i http://localhost:3000/api/products/1

# Test PUT update product
curl -i -X PUT http://localhost:3000/api/products/1 \\
  -H "Content-Type: application/json" \\
  -d '{"price":29.99}'

# Test DELETE product
curl -i -X DELETE http://localhost:3000/api/products/1
```

### Using JavaScript fetch

```javascript
// Get all products
const products = await fetch('/api/products').then(r => r.json());

// Create product
const newProduct = await fetch('/api/products', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'New Product',
    description: 'Description',
    price: 99.99,
    category: 'Electronics'
  })
}).then(r => r.json());

// Update product
const updated = await fetch('/api/products/1', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ price: 149.99 })
}).then(r => r.json());

// Delete product
const deleted = await fetch('/api/products/1', {
  method: 'DELETE'
}).then(r => r.json());
```

## Troubleshooting

### Common Issues

1. **Port 3000 already in use**
   ```bash
   # Kill process using port 3000
   lsof -ti:3000 | xargs kill -9
   # Or use a different port
   npm run dev -- -p 3001
   ```

2. **Module not found errors**
   ```bash
   # Reinstall dependencies
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **API returns 404**
   - Ensure the development server is running
   - Check that you're using the correct endpoint URLs
   - Verify the API files are in the correct `/pages/api/` directory

4. **Form submission fails**
   - Check browser console for error messages
   - Ensure all required fields are filled
   - Verify the API endpoint is responding correctly

5. **Swagger UI not loading**
   ```bash
   # Check if swagger-ui-react is installed
   npm list swagger-ui-react
   
   # Reinstall if missing
   npm install swagger-ui-react swagger-jsdoc
   ```

6. **"Can't resolve 'fs'" error (Fixed)**
   - This error occurs when Node.js modules like `fs` are used in client-side code
   - **Solution implemented**: Added `next.config.js` with webpack fallback configuration
   - The config file prevents Node.js modules from being bundled for the browser
   - Error should be resolved after restarting the development server

7. **Swagger UI CSS not loading**
   - Verify `swagger-ui-react/swagger-ui.css` is imported in `_app.js`
   - Check browser network tab for failed CSS requests
   - Clear browser cache and reload

8. **OpenAPI JSON endpoint returns 404**
   - Ensure `/pages/api/swagger.js` file exists
   - Verify the file exports a default handler function
   - Check server console for any import errors

9. **"Try it out" button not working**
   - Ensure JavaScript is enabled in the browser
   - Check browser console for errors
   - Verify the API server is running and accessible

10. **API calls fail from Swagger UI**
    - Check if CORS is properly configured
    - Verify the base URL in swagger specification
    - Ensure the API endpoints are accessible from the documentation page

### Webpack Configuration Issues

If you encounter **"Module not found: Can't resolve 'fs'"** or similar Node.js module errors:

1. **Check `next.config.js` exists and contains webpack fallback configuration**
2. **Restart the development server** after adding the configuration
3. **Clear Next.js cache**:
   ```bash
   rm -rf .next
   npm run dev
   ```

The webpack configuration in `next.config.js` prevents Node.js-specific modules from being bundled for the browser:

```javascript
webpack: (config, { isServer }) => {
  if (!isServer) {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
      os: false,
      crypto: false,
      stream: false,
      assert: false,
      http: false,
      https: false,
      url: false,
      zlib: false,
    };
  }
  return config;
}
```

### Swagger-Specific Debugging

To debug Swagger-related issues:

```javascript
// Add to lib/swagger.js for debugging
console.log('Swagger spec generated:', swaggerSpec);

// Add to pages/api/swagger.js for debugging  
console.log('Serving swagger spec:', req.url);

// Add to pages/api-docs.js for debugging
console.log('Swagger UI props:', { spec: swaggerSpec });
```

### Debug Mode

To enable detailed logging, you can modify the API files to include more console.log statements:

```javascript
// Add to API handlers for debugging
console.log('Request method:', req.method);
console.log('Request body:', req.body);
console.log('Request query:', req.query);
```

## Production Deployment

For production deployment, consider:

1. **Database Integration**: Replace in-memory storage with a persistent database
2. **Authentication**: Add user authentication and authorization
3. **Input Sanitization**: Enhanced security for user inputs
4. **Rate Limiting**: Prevent API abuse
5. **Error Logging**: Implement proper error logging and monitoring
6. **Environment Configuration**: Use environment variables for configuration
7. **API Documentation Security**: 
   - Consider restricting Swagger UI access in production
   - Use environment variables to control documentation availability
   - Add authentication to documentation endpoints if needed
8. **OpenAPI Specification**:
   - Update server URLs in swagger.js for production domains
   - Version your API documentation
   - Consider using tools like Redoc for alternative documentation styling

### Swagger Configuration for Production

```javascript
// In lib/swagger.js - Update servers for production
servers: [
  {
    url: 'https://your-production-domain.com',
    description: 'Production server',
  },
  {
    url: 'https://staging.your-domain.com', 
    description: 'Staging server',
  },
  {
    url: 'http://localhost:3000',
    description: 'Development server',
  },
],
```

### Documentation Deployment Options

1. **Embedded Documentation**: Keep Swagger UI as part of your application
2. **Static Documentation**: Generate static HTML from OpenAPI spec
3. **External Documentation**: Host documentation on platforms like GitBook or Confluence
4. **API Gateway Integration**: Use with AWS API Gateway, Kong, or similar services

## License

This project is for educational and demonstration purposes. Feel free to modify and extend as needed for your specific requirements.

## Quick Reference - Swagger Usage

### Essential URLs
- **Interactive Documentation**: `http://localhost:3000/api-docs`
- **OpenAPI JSON Specification**: `http://localhost:3000/api/swagger`
- **Product Management Interface**: `http://localhost:3000/products`

### Common Swagger UI Actions
1. **Expand endpoint** → Click on endpoint name
2. **Enable testing** → Click "Try it out" button  
3. **Execute request** → Fill parameters and click "Execute"
4. **View response** → Check response body, status, and headers below
5. **Copy cURL** → Use generated cURL command for terminal testing

### Sample Test Requests
```json
// Create Product
{
  "name": "Sample Product",
  "description": "This is a test product",
  "price": 99.99,
  "category": "Test",
  "stock": 10
}

// Update Product  
{
  "price": 79.99,
  "stock": 5
}
```

### Keyboard Shortcuts in Swagger UI
- **Ctrl/Cmd + Click** on endpoint → Open in new tab
- **Tab** → Navigate between form fields
- **Enter** → Execute request (when focused on Execute button)
- **Esc** → Collapse expanded sections

### HTTP Status Code Quick Reference
- **200** → Success (GET, PUT operations)
- **201** → Created successfully (POST operations)  
- **400** → Bad request (validation error)
- **404** → Resource not found
- **405** → Method not allowed
- **500** → Internal server error

---

**Last Updated**: August 3, 2025  
**Version**: 1.1 - Fixed "Can't resolve 'fs'" error with webpack configuration  
**Author**: GitHub Copilot

## Recent Updates (v1.1)

### Fixed Issues:
- ✅ **"Can't resolve 'fs'" error**: Added `next.config.js` with webpack fallback configuration
- ✅ **Updated file paths**: Corrected to match actual project location
- ✅ **Enhanced error handling**: Added specific troubleshooting for Node.js module conflicts
- ✅ **Webpack configuration**: Prevents client-side bundling of server-only modules

### New Features:
- 📁 **next.config.js**: Webpack configuration to handle Node.js module conflicts
- 🛠️ **Enhanced troubleshooting**: Additional debugging steps for common issues
- 📝 **Updated documentation**: Reflects current project structure and fixes
