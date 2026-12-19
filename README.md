# IZY — Everyday Clothing Store

A React + TypeScript storefront with a minimal IZY-branded catalog, Supabase product management, and a persistent shopping cart.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (Vite plugin)
- React Router
- Radix Dialog for the cart drawer, with shadcn/ui-inspired styling
- Lucide icons
- LocalStorage cart persistence
- Supabase Database, Auth, and Storage (configure your own project)

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a new GitHub repository.
2. Import that repository in Vercel.
3. Select **Vite** as the framework preset.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy. `vercel.json` is included so React Router routes work when refreshed directly.
7. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel's project environment variables, then redeploy.

## Connect Supabase

1. Create a Supabase project and copy its Project URL and publishable (or legacy anon) key.
2. Copy `.env.example` to `.env.local` and fill in those values for local development. Never put a `service_role` or secret key in this frontend app.
3. In Supabase Authentication, create an admin user with an email and password. Copy that user's UUID from the user details.
4. Open `supabase/migrations/20261216000000_products.sql`, replace every `REPLACE_WITH_ADMIN_USER_UUID` with that UUID, then run the SQL in the Supabase SQL Editor.
5. Run `supabase/migrations/20261218000000_add_product_gender.sql` in the Supabase SQL Editor before deploying this version. It adds the gender field, constraint, and index without changing existing product data or RLS policies; existing products receive `UNISEX`.
6. Restart the Vite dev server. The homepage, collections, and product detail pages now read published products from Supabase. Products and their photos can be managed at `/admin`.

The migration creates the `products` table and public `product-images` storage bucket. Row Level Security allows anyone to read published products and product photos, while only the configured admin UUID can manage product records or upload images. Do not remove these policies or expose a service-role key.

If you created `products` before running the migration and see errors about missing `color` or `is_active` columns, run `supabase/migrations/20261217000000_align_products_schema.sql` in the Supabase SQL Editor. It adds any missing catalog columns without replacing existing products and requests a PostgREST schema-cache refresh. This is safe to run more than once.

Without Supabase environment variables, the storefront uses the bundled sample catalog so it remains previewable locally. Once credentials are configured, database errors are shown in the storefront rather than silently reverting to samples.

## Product fields

The admin manager supports name, description, MMK price, category, gender (MALE, FEMALE, or UNISEX), sizes, colours, stock, optional compare-at price and label, visibility, and multiple product photos.

## Included features

- Minimal catalog homepage and responsive mobile navigation
- MALE, FEMALE, and UNISEX catalog filtering using the `gender` URL parameter
- Shop all and category collection routes
- Search by product name, category, or colour
- Featured/newest/price ascending/descending sorting
- Product detail pages with product codes, image switching, colour options, size selection, stock status, quantity, and add-to-bag
- Cart drawer with quantity changes and item removal
- Cart persistence using `localStorage`
- Newsletter form interaction (local demo state only)
- Account form placeholder (no authentication provider connected)
- Checkout form preview (no payment gateway or order API connected)

## Before using this as a real store

- Replace the sample product photography or delete the sample products in `src/data/products.ts` before launch.
- Replace demo Unsplash image URLs with product photography you own or are licensed to use. Images currently load from the internet and are not bundled for offline use.
- Connect the newsletter form to an email marketing service or API.
- Connect account pages to an authentication provider if customer accounts are needed.
- Connect checkout to a secure backend/payment provider. The included checkout is only a frontend demonstration and does not charge customers or create real orders.
- Move cart/order/customer data to a backend if you need cross-device carts and order management. The current cart is browser-local.

## Main source folders

```text
src/
  components/   shared header, cart drawer, footer, cards, newsletter
  context/      cart state and product catalog state
  data/         sample product catalogue, Supabase product service, and price formatter
  pages/        home, shop, product, account, checkout, info pages
  lib/          Supabase client and utility helpers
```
