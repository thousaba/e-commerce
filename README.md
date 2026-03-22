# 🛒 E-Commerce Store

A modern e-commerce web application built with React, TypeScript, and Redux Toolkit. The app fetches product data from the [Fake Store API](https://fakestoreapi.com/) and provides a full shopping experience including product browsing, search, product details, and a shopping cart.

## 🚀 Live Features

- **Product Listing** — Browse all products in a responsive grid layout
- **Product Details** — View detailed information for each product
- **Shopping Cart** — Add/remove products, adjust quantities, view total price
- **Search** — Filter products by title or category
- **Dark/Light Mode** — Theme toggle with localStorage persistence
- **Loading State** — MUI Backdrop spinner during API calls
- **404 Page** — Custom not found page for invalid routes


## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| **React 18** | UI library |
| **TypeScript** | Type safety |
| **Vite** | Build tool & dev server |
| **Redux Toolkit** | Global state management |
| **React Router v6** | Client-side routing |
| **Axios** | HTTP requests |
| **Material UI (MUI)** | Badge, Backdrop, CircularProgress components |
| **React Icons** | Icon library (Font Awesome, Circum Icons, Material Design) |
| **Fake Store API** | Product data source |




### Installation

```bash
# Clone the repository
git clone https://github.com/thousaba/e-commerce.git

# Navigate to project directory
cd e-commerce

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be running at `http://localhost:5173`

## 📦 Redux Store

The app uses two slices:

**productSlice** — Manages product data
- `getAllProducts` — Fetches all products from API
- `getProductById` — Fetches a single product by ID
- `setSelectedProduct` — Sets the selected product

**basketSlice** — Manages shopping cart
- `addToBasket` — Adds product with quantity
- `removeFromBasket` — Removes product from cart
- `incrementQuantity` — Increases item quantity by 1
- `decrementQuantity` — Decreases item quantity by 1

## 🌙 Theme Support

Dark and light mode are supported with localStorage persistence. The theme preference survives page refreshes.

## 📝 API Reference

All product data is sourced from [Fake Store API](https://fakestoreapi.com/):

- `GET /products` — All products
- `GET /products/:id` — Single product
