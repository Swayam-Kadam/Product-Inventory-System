# Product Inventory System (MERN)

Production-oriented Product Inventory practical for Techerudite (Junior MERN, ~1.5 YOE).

## Tech stack

### Backend
- **Node.js** + **Express.js** (Nest-like modular folders)
- **MongoDB** + **Mongoose**
- **JWT** auth (`jsonwebtoken` + `bcryptjs`)
- **Joi** validation
- Security: **Helmet**, **CORS**, **express-rate-limit**, **express-mongo-sanitize**
- Config via **`.env`**

### Frontend
- **React 18** + **Vite**
- **Redux Toolkit** + React Router
- **Formik** + **Yup** (client validation)
- **Axios** + cookie-based JWT
- **Tailwind CSS**, **react-select**, **react-toastify**, **SweetAlert2**
- Folder layout mirrored from issue-escalator (`modules`, `services`, `store`, `conf`, `routes`)

## Features
- Register / Login (JWT protected APIs)
- Add product (unique name, description, quantity, multi categories)
- Paginated product list with category tags
- Search by name + multi-category filter (any match)
- Delete with confirmation
- Categories seeded into DB (no category admin UI)

## Project structure

```text
Techerudite_Practical/
├── backend/          # Express modular API
└── frontend/         # Vite React + Tailwind UI
```

Backend modules follow Nest-style layout:

`modules/<feature>/{routes,controller,service,dto,schemas}`

## Prerequisites
- Node.js 20+
- MongoDB running locally (default `mongodb://127.0.0.1:27017/product_inventory`)

## Setup

### 1) Backend

```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```

API: `http://localhost:8000/api/v1`  
Health: `http://localhost:8000/health`

### 2) Frontend

```bash
cd frontend
cp .env.example .env.development
npm install
npm run dev
```

App: `http://localhost:3000`

## Main API routes

| Method | Path | Auth |
|--------|------|------|
| POST | `/api/v1/auth/register` | Public |
| POST | `/api/v1/auth/login` | Public |
| GET | `/api/v1/auth/me` | JWT |
| GET | `/api/v1/categories` | JWT |
| POST | `/api/v1/products` | JWT |
| GET | `/api/v1/products?page&limit&search&categories` | JWT |
| DELETE | `/api/v1/products/:id` | JWT |

## Notes
- Product names are unique (case-insensitive).
- Validation runs on both client (Yup) and server (Joi).
- Category management UI is out of scope; use `npm run seed`.

## Deploy backend on Render

Create a **Web Service** from this repo with:

| Setting | Value |
|--------|--------|
| Root Directory | `backend` |
| Build Command | `npm install` |
| Start Command | `npm start` (or `node server.js`) |

Environment variables (Render dashboard):

```env
NODE_ENV=production
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1d
FRONTEND_URL=https://your-frontend-domain
THROTTLE_TTL_MS=60000
THROTTLE_LIMIT=100
```

`PORT` is set automatically by Render — do not hardcode it.

After first deploy, seed categories once (Render Shell or one-off job):

```bash
npm run seed
```

## Deploy frontend on Vercel

Create a project from this repo with:

| Setting | Value |
|--------|--------|
| Root Directory | `frontend` |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

SPA routing is handled by [`frontend/vercel.json`](frontend/vercel.json) (all routes → `index.html`).

Environment variables (Vercel → Project → Settings → Environment Variables):

```env
VITE_REACT_APP_API_URL=https://your-render-api.onrender.com/api/v1
VITE_REACT_APP_COOKIE_PATH=/
VITE_REACT_APP_COOKIE_EXPIRES=1
```

After deploy, set backend `FRONTEND_URL` on Render to your Vercel URL (e.g. `https://your-app.vercel.app`) so CORS works.
