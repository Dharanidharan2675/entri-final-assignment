# UrbanCart — MERN Stack E-Commerce Platform

Full-stack e-commerce web application built with MongoDB, Express, React (Vite), Redux Toolkit, Bootstrap 5, and Node.js.

## Project Structure

- `ecommerce-backend/` — Express REST API, Mongoose models, JWT auth, RBAC middleware, and RapidMiner association-rule recommendation endpoint.
- `ecommerce-frontend/ecommerce-frontend/` — React + Vite storefront with Redux Toolkit state management, React Router, Axios, and responsive Bootstrap UI.

## Backend Setup

```bash
cd ecommerce-backend
npm install
```

Create a `.env` file based on `.env.example`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Seed sample products and an admin account (`admin@shop.local` / `admin123`):

```bash
node seed.js
```

Start the development server:

```bash
npm run dev
```

## Frontend Setup

```bash
cd ecommerce-frontend/ecommerce-frontend
npm install
```

Create a `.env` file based on `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Run the development server:

```bash
npm run dev
```

## Key API Endpoints

- `POST /api/auth/register` & `POST /api/auth/login` — JWT authentication with bcryptjs password hashing
- `GET /api/profile` & `PUT /api/profile` — User profile management
- `GET /api/products`, `GET /api/products/:id`, `POST/PUT/DELETE /api/products/:id` — Product catalog, search/filter/sort, and admin CRUD
- `POST /api/orders`, `GET /api/orders/my-orders`, `GET /api/orders/all`, `PUT /api/orders/:id/status` — Order checkout and tracking
- `GET /api/analytics/recommendations/:productId` — RapidMiner association-rule product recommendations
