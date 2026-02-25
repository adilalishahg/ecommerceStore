# Furnish Ecommerce (Next.js + TypeScript)

A Furnish-theme inspired ecommerce storefront with a built-in admin panel.

## Stack

- Next.js (App Router)
- TypeScript
- React 19
- Framer Motion + Embla Carousel
- Server Actions + Route Handlers
- Local JSON datastore (`data/store.json`) with server-side caching

## Features

- Theme-matched home page, shop grid, product detail, blog and cart pages
- Reusable component architecture (`components/ui`, `components/home`, `components/admin`)
- Smooth sliders and transitions for hero and testimonials
- Memoized interactive UI (`ShopCatalog`, `ProductCard`, cart state derivations)
- Fast image loading with `next/image`
- Cached reads with `unstable_cache` + cache invalidation via `revalidateTag`
- Admin panel:
  - Product creation
  - Product stock update
  - Product delete
  - Order status update
- API endpoints:
  - `GET /api/products`
  - `GET /api/orders`

## Run

```bash
npm install
npm run dev
```

Open:

- Storefront: `http://localhost:3000`
- Shop: `http://localhost:3000/shop`
- Admin: `http://localhost:3000/admin`

## Project Structure

- `app/` routes and server actions
- `components/` reusable UI and page sections
- `lib/store.ts` cached data access and mutations
- `data/store.json` products, orders, blog and testimonials
- `types/` domain models

## Notes

- Current admin is intentionally lightweight (no auth) for rapid local iteration.
- For production, connect to PostgreSQL (Prisma/Drizzle), add auth (NextAuth or custom), payment, and order checkout workflow.
