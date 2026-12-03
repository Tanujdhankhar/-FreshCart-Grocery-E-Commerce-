# 🌿 FreshCart — Verdant Market Grocery E-Commerce Platform

A full-stack organic grocery e-commerce platform (**Verdant Market / FreshCart**) built with **React + Vite + Tailwind CSS** on the frontend and **Node.js + Express + MongoDB** on the backend.

---

## 🚀 Live Deployments

- 🌐 **Frontend (Vercel):** [https://freshcart-grocery-e-commerce-fronte.vercel.app](https://freshcart-grocery-e-commerce-fronte.vercel.app)
- ⚙️ **Backend API (Render):** [https://freshcart-grocery-e-commerce.onrender.com](https://freshcart-grocery-e-commerce.onrender.com)
- 🩺 **API Health Check:** [https://freshcart-grocery-e-commerce.onrender.com/api/health](https://freshcart-grocery-e-commerce.onrender.com/api/health)
- 📦 **GitHub Repository:** [https://github.com/Tanujdhankhar/-FreshCart-Grocery-E-Commerce-](https://github.com/Tanujdhankhar/-FreshCart-Grocery-E-Commerce-)

> ⏳ *Note: The backend runs on Render's web service tier, so the first request after inactivity may take a few seconds to wake up.*

---

## ✨ Key Features

- 🛒 **Shopping Cart & Slide-Out Drawer** — Add/update/remove items, live subtotal calculation, `$45` free-delivery progress bar, and promo code validation (`FRESH20` for 20% off).
- ❤️ **Persistent Wishlist** — Save favorite organic produce and pantry staples per user account.
- 🥬 **Aisle & Department Browsing** — Dedicated views for Fruits & Vegetables, Dairy & Bakery, Snacks & Beverages, Pantry & Grains, Organic Meat & Seafood, Personal Care, and Weekly Flash Deals.
- 🔐 **JWT Authentication & Security** — User registration, login, password updates, `bcryptjs` password hashing, `helmet` headers, `express-rate-limit`, `express-validator`, and CORS protection.
- 📦 **Order Checkout & Loyalty Points** — Order placement from cart with snapshotted item prices, estimated delivery dates, and loyalty points calculation.
- 🌱 **Farm Traceability & Help Pages** — Origin transparency, sourcing standards, and customer support pages.
- 📬 **Newsletter Subscription** — Email signup stored persistently in MongoDB.

---

## 🛠️ Tech Stack

### Frontend (`/frontend`)
- ⚛️ **React 18** & **React Router DOM v6**
- ⚡ **Vite**
- 🎨 **Tailwind CSS**
- 📡 **Axios** (with JWT interceptor)

### Backend (`/backend`)
- 🟢 **Node.js** & **Express.js**
- 🍃 **MongoDB** & **Mongoose**
- 🔑 **JWT (`jsonwebtoken`)** & **`bcryptjs`**
- 🛡️ **Helmet**, **CORS**, **Express Rate Limit**, **Express Validator**, **Morgan**

---

## 📂 Project Structure

```text
.
├── frontend/                   # React + Vite frontend application
│   ├── src/
│   │   ├── components/         # Reusable UI, layout, home, and cart components
│   │   ├── context/            # AuthContext & StoreContext
│   │   ├── data/               # Catalog & static editorial data
│   │   ├── pages/              # Home, Category, Deals, Wishlist, Cart, Account, Login, Register, Traceability, Help
│   │   └── services/           # Axios API client (api.js)
│   ├── .env.example
│   ├── vercel.json             # SPA routing rewrites for Vercel
│   └── package.json
├── backend/                    # Node.js + Express + MongoDB REST API
│   ├── src/
│   │   ├── config/             # MongoDB connection (db.js)
│   │   ├── middleware/         # JWT auth, validation, global error handler
│   │   ├── models/             # User, Product, Cart, Wishlist, Order, Subscriber
│   │   ├── routes/             # auth, products, cart, wishlist, orders, newsletter
│   │   ├── seed/               # Database seed script (seedProducts.js)
│   │   └── app.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── code.html                   # Original Google Stitch export
├── DESIGN.md                   # Design system notes
└── screen.png                  # Reference UI preview
```

---

## 🔌 REST API Endpoints

| Resource | Base Path | Highlights |
| :--- | :--- | :--- |
| 🩺 **Health** | `/api/health` | Service status check |
| 🔐 **Auth** | `/api/auth` | `POST /register`, `POST /login`, `GET /me`, `PUT /me`, `PUT /change-password` |
| 🥑 **Products** | `/api/products` | `GET /` (filter/search/sort/paginate), `GET /deals`, `GET /staples`, `GET /:id` |
| 🛒 **Cart** | `/api/cart` | `GET /`, `POST /items`, `PUT /items/:productId`, `DELETE /items/:productId`, `DELETE /`, `POST /validate-promo` |
| ❤️ **Wishlist** | `/api/wishlist` | `GET /`, `POST /:productId` (toggle), `DELETE /:productId` |
| 📦 **Orders** | `/api/orders` | `POST /` (checkout), `GET /`, `GET /:id` |
| 📬 **Newsletter** | `/api/newsletter` | `POST /subscribe` |

---

## ⚙️ Local Setup & Run Instructions

### 1. Clone the repository
```bash
git clone https://github.com/Tanujdhankhar/-FreshCart-Grocery-E-Commerce-.git
cd -FreshCart-Grocery-E-Commerce-
```

### 2. Backend Setup (`/backend`)
```bash
cd backend
npm install
```
Create a `.env` file from [`.env.example`](backend/.env.example):
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/verdant_market
JWT_SECRET=your_super_secret_jwt_key_at_least_32_chars
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
PROMO_FRESH20_DISCOUNT=0.20
```
Seed the product catalog and start the backend server:
```bash
npm run seed
npm run dev
```

### 3. Frontend Setup (`/frontend`)
Open a second terminal:
```bash
cd frontend
npm install
```
Create a `.env` file from [`.env.example`](frontend/.env.example):
```env
VITE_API_URL=http://localhost:5000/api
```
Start the Vite development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## ☁️ Production Deployment Notes

- **Backend (Render):** Root Directory `backend`, Build Command `npm install`, Start Command `npm start`, Health Check `/api/health`. Set `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `NODE_ENV=production`, `FRONTEND_URL=https://freshcart-grocery-e-commerce-fronte.vercel.app`, and `PROMO_FRESH20_DISCOUNT=0.20`.
- **Frontend (Vercel):** Root Directory `frontend`, Build Command `npm run build`, Output Directory `dist`, and environment variable `VITE_API_URL=https://freshcart-grocery-e-commerce.onrender.com/api`.
