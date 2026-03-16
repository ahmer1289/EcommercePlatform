# Online Order Management System

A simple ecommerce platform built with Node.js, Express, and MongoDB.

## Features

- User registration and login (customer, seller, admin roles)
- JWT authentication with cookies
- Product management (CRUD for sellers/admins)
- Category management (CRUD for admins)
- User management (admin only)
- Profile picture upload
- Public product browsing
- Responsive HTML front-end in `/public`

## Project Structure

```
.
├── app.js
├── package.json
├── .env
├── config/
│   └── database.js
├── controllers/
├── middleware/
├── models/
├── public/
├── routes/
├── uploads/
```

## Getting Started

### Prerequisites

- Node.js
- MongoDB
- JSWEBTOKEN
- COOKIEPARSER

### Installation

1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Set up your `.env` file (see example below).

### .env Example

```
PORT=5100
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
MONGO_URI=mongodb://localhost:27017/Ecommerce
```

### Running the App

Start the server:

```sh
npm run dev
```

The app will run on `http://localhost:5100` (or the port you set).

### API Endpoints

- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Login
- `GET /api/products/` — List all products
- `POST /api/products/` — Add product (seller/admin)
- `PUT /api/products/:id` — Update product (seller/admin)
- `DELETE /api/products/:id` — Delete product (seller/admin)
- `GET /api/categories/` — List all categories (admin only)
- ...and more (see routes folder)

### Frontend

Open the HTML files in the `public/` folder for different dashboards:
- `login.html`, `register.html`, `dashboard.html`, `admin.html`, `seller.html`, `products.html`

