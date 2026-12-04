# TradeCoreFX

TradeCoreFX is a Next.js application for institutional FX market intelligence. It uses the App Router in `app/`, shared code in `lib/`, and server-side `pg` for PostgreSQL. The dashboard is the only page that queries the database and runs on the Node.js runtime. The previous Prisma schema was unused and has been removed. There is no Drizzle or Supabase JavaScript SDK. Clerk and Stripe packages are present, and the account and pricing pages provide a demo profile and contact inquiry flow.

## Run locally

Use Node.js 22 or 24. Demo mode requires no credentials.

```sh
npm install
npm run dev
```

Open `/dashboard` for sample EUR/USD, GBP/USD, and XAU/USD prices, UTC liquidity sessions, trade decisions, and an interactive risk/reward calculator. If the database is unset, unreachable, or missing snapshots or sessions, the dashboard loads the bundled demo. The source badge distinguishes the bundled demo from database results. The seeded prices represent a historical example and are never refreshed from a market feed.

## Deploy to Vercel with Supabase

1. Create or select a Supabase project and execute [supabase/schema.sql](supabase/schema.sql) in its SQL Editor. The script creates the three market tables and seeds them. Re-running it preserves existing rows by primary key. The `anon` and `authenticated` roles have read-only access to these demo tables. Store only public market records in them.
2. Import the repository into Vercel and use the **Next.js** framework preset with Node.js 22.x or 24.x. Use the repository root as the project root and keep the default install and build commands.
3. To enable database-backed data, copy the Supabase **Transaction pooler** connection string from the project's **Connect** panel, then set `DATABASE_URL` in Vercel for the intended environments. Use its port 6543 endpoint with a percent-encoded password and `sslmode=verify-full`. Keep the URL server-side. For local development, set the variable in `.env.local`. The app uses a small connection pool and unnamed parameter-free reads.
4. Deploy or redeploy after the variable is saved. Open `/dashboard` and confirm that **Supabase snapshot** appears. **Demo data** means the bundled data is active. If the deployment should use PostgreSQL, check the Vercel runtime logs and verify the URL, connectivity, grants, and schema.

`DATABASE_URL` is required only for database-backed mode. `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are optional for clients accessing the demo tables through PostgREST. The application does not need these values. Stripe and Clerk configuration is reserved for future integration, and entering credentials does not enable checkout or sign-in. See [.env.example](.env.example) for the settings inventory.

## Production checks

```sh
npm run lint
npm run build
npm start
```

Confirm that public pages render in demo mode and that changing the trade plan updates the calculated risk/reward. Deploying with Supabase requires a separate runtime check against the chosen project. Static generation does not connect to it.
