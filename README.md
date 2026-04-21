# CivilMart

CivilMart is a construction materials marketplace with a Next.js frontend and an Express/MongoDB backend. The frontend currently reads catalogue and account data from Supabase and includes customer flows for browsing, cart, checkout, account access, and admin category management.

## Stack

- Frontend: Next.js App Router, React, Tailwind CSS, Supabase client
- Backend: Express, MongoDB, Mongoose, JWT auth
- Data sources:
  - Supabase for frontend catalogue and auth-linked profile data
  - MongoDB for backend API models and seed data

## Project Structure

```text
frontend/  Next.js application
backend/   Express API and MongoDB models
```

## Frontend Setup

Install dependencies:

```bash
cd frontend
npm install
```

Create a `.env.local` file in `frontend/` with:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
RESEND_API_KEY=your-resend-api-key
ORDER_NOTIFICATION_FROM="CivilMart <orders@your-verified-domain.com>"
ORDER_NOTIFICATION_ADMIN_EMAIL=orders@your-company.com
```

`RESEND_API_KEY` and the order notification email values are read only by the Next.js server route. Do not prefix them with `NEXT_PUBLIC_`.

Start the frontend:

```bash
npm run dev
```

The app runs on `http://localhost:3000`.

## Backend Setup

Install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with:

```bash
MONGODB_URI=your-mongodb-connection-string
PORT=5000
JWT_SECRET=replace-this-with-a-secure-secret
```

Start the backend:

```bash
npm run dev
```

The API health endpoint is `http://localhost:5000/api/health`.

## Seed Data

To seed the backend database:

```bash
cd backend
npm run seed
```

The seed script creates sample categories, products, and demo users.

## Key Frontend Areas

- `frontend/src/app/page.js`: homepage and merchandising sections
- `frontend/src/app/shop/page.js`: product listing and filters
- `frontend/src/app/products/[id]/page.js`: product detail view
- `frontend/src/app/admin/page.js`: category management UI
- `frontend/src/hooks/useCatalogData.js`: shared catalogue provider and derived state

## Notes

- If Supabase environment variables are missing, frontend catalogue requests will fail with a clear runtime error.
- The frontend now uses a shared catalogue provider, so categories/products are fetched once and reused across the app instead of reloading in each page/component.
