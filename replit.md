# Metro Travels

A world-class premium bus booking website — search buses, select seats, book tickets, manage bookings, view offers, and admin dashboard. Built as a college final-year project.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/metro-travels run dev` — run the frontend (port 19219)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL`, `SESSION_SECRET`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite 7, Tailwind v4, Wouter, TanStack Query, Framer Motion, Lucide, next-themes, shadcn/ui
- API: Express 5 + Pino logger
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec in `lib/api-spec/openapi.yaml`)

## Where things live

- **DB schema**: `lib/db/src/schema/` — routes, buses, operators, bookings, offers, reviews tables
- **API spec**: `lib/api-spec/openapi.yaml` — source of truth for all endpoints
- **Generated hooks**: `lib/api-client-react/src/generated/api.ts` — React Query hooks (do not edit)
- **API routes**: `artifacts/api-server/src/routes/` — one file per resource
- **Frontend pages**: `artifacts/metro-travels/src/pages/` — 12 pages
- **Theme**: `artifacts/metro-travels/src/index.css` — CSS variables, dark mode, Poppins font

## Architecture decisions

- Contract-first API: OpenAPI spec → Orval codegen → typed React Query hooks on the client
- `from_city`/`to_city` columns in DB (avoid SQL reserved words), mapped to `from`/`to` in API responses
- Amenities stored as JSON string in DB, parsed in route handlers before returning
- Dark mode default via `next-themes` ThemeProvider with `attribute="class"`
- Admin at `/admin` (no auth guard for demo — use `admin@metro.in` / `admin123` to login)

## Product

- **Home**: Hero search, popular routes grid, special routes with boarding/dropping points, offers strip, reviews, FAQ
- **Search**: Filter by AC type, bus type, max price; sort by price/rating/departure; real-time results from DB
- **Bus Details**: Amenities, boarding/dropping info, interactive seat map (lower + upper deck), booking CTA
- **Booking**: 2-step flow (passenger details + payment method), coupon code, fare summary, confirmation ticket
- **My Bookings**: Dashboard with stats, tabbed list (all/upcoming/cancelled), cancel + download
- **Routes**: Searchable/filterable grid of all 20+ routes with distances and fares
- **Offers**: 6 offers with copyable coupon codes, terms & conditions
- **About**: Company story, milestones timeline, team, stats
- **Contact**: Contact info cards + inquiry form
- **Login / Signup**: Auth forms with Google/GitHub social buttons (demo mode)
- **Admin**: Stats overview, bookings table, fleet management, operators grid

## Color Palette

- Primary Blue: `#0F62FE`
- Orange Accent: `#FF7A00`
- Dark Navy: `#0A0F1E`
- Deep Blue: `#0D1B3E`
- Font: Poppins (Google Fonts)

## Gotchas

- Run `pnpm --filter @workspace/api-spec run codegen` after editing `openapi.yaml`
- Run `pnpm --filter @workspace/db run push` after editing schema files
- Never edit `lib/api-client-react/src/generated/api.ts` — it is auto-generated
- The DB seeding is done via `code_execution` tool (not a migration file)

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
