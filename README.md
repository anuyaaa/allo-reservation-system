# Allo Inventory Reservation System

A full-stack inventory reservation platform built using Next.js, Prisma, Supabase, and PostgreSQL.

This system allows users to reserve inventory items, confirm purchases, release reservations, and automatically clean expired reservations using lazy expiry cleanup logic.

---

# Features

- Real-time inventory reservation system
- Product inventory tracking
- Reservation confirmation and cancellation
- Automatic reservation expiry cleanup
- Transaction-based reservation handling
- REST API architecture
- Full-stack Next.js application
- PostgreSQL database hosted on Supabase
- Prisma ORM integration
- Responsive modern UI

---

# Tech Stack

Frontend:
- Next.js 16
- React
- Tailwind CSS

Backend:
- Next.js API Routes
- Prisma ORM

Database:
- PostgreSQL
- Supabase

Deployment:
- Vercel

---

# Database Models

## Product
Stores product details.

## Warehouse
Stores warehouse information.

## Inventory
Tracks:
- total quantity
- reserved quantity
- warehouse allocation

## Reservation
Tracks:
- reservation quantity
- expiry time
- reservation status

---

# Reservation Lifecycle

1. User reserves inventory
2. Inventory stock becomes reserved
3. Reservation expires after timeout
4. User can:
   - confirm purchase
   - cancel reservation
5. Expired reservations are cleaned automatically

---

# Lazy Expiry Cleanup

For simplicity and reliability in a serverless environment, expired reservations are cleaned lazily during read/write operations instead of using cron jobs or background workers.

This cleanup runs during:
- reserve operations
- confirm operations
- release operations
- product fetch operations

---

# API Routes

## Products
GET /api/products

## Reservations
POST /api/reservations

GET /api/reservations/:id

POST /api/reservations/:id/confirm

POST /api/reservations/:id/release

---

# Local Setup

## Install dependencies

npm install

## Configure environment variables

Create a `.env` file:

DATABASE_URL=your_database_url

DIRECT_URL=your_direct_database_url

## Run database migrations

npx prisma migrate dev

## Seed database

npm run seed

## Start development server

npm run dev

---

# Deployment

Frontend deployed on Vercel.

Database hosted on Supabase.

---

# Future Improvements

- Advanced concurrency locking
- Admin inventory dashboard
- User authentication
- Reservation analytics
- Optimistic UI updates
- WebSocket realtime inventory updates

---

# Author

Built by Anuhya