# MetricFlow — Real-time Metrics Dashboard

A full-stack application to post and visualize metrics with interactive charts, built with Next.js, Prisma, and Recharts.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Prisma](https://img.shields.io/badge/Prisma-7-2D3748) ![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8)

**Live demo:** [metrics-app-delta.vercel.app](https://metrics-app-delta.vercel.app)

---

## Features

- Create metrics with name, value, and optional timestamp
- Visualize metrics over time with a multi-series line chart
- Filter by metric name and time range (1h, 24h, 7d, 30d, all)
- View summary stats (count, average, min, max)
- Browse recent entries and delete individual records
- Auto-refresh dashboard every 30 seconds
- Dark mode support
- Server-side validation with Zod
- Responsive layout for desktop and mobile

## Tech Stack

| Layer      | Technology                                                                      |
| ---------- | ------------------------------------------------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org/) (App Router)                                  |
| Language   | [TypeScript 5](https://www.typescriptlang.org/)                                 |
| Database   | [PostgreSQL](https://www.postgresql.org/) via [Supabase](https://supabase.com/) |
| ORM        | [Prisma 7](https://www.prisma.io/) + `@prisma/adapter-pg`                       |
| Charts     | [Recharts 3](https://recharts.org/)                                             |
| Styling    | [Tailwind CSS 4](https://tailwindcss.com/)                                      |
| Validation | [Zod 4](https://zod.dev/)                                                       |

## Prerequisites

- Node.js 18+
- npm or yarn
- A PostgreSQL database (Supabase recommended)

## Environment Variables

Create a `.env` file from `.env.example` and set:

```env
# Runtime connection (pooler)
DATABASE_URL="postgresql://postgres.<project-ref>:[YOUR-PASSWORD]@aws-1-eu-west-1.pooler.supabase.com:6543/postgres?pgbouncer=true"

# Direct connection (migrations)
DIRECT_URL="postgresql://postgres.<project-ref>:[YOUR-PASSWORD]@aws-1-eu-west-1.pooler.supabase.com:5432/postgres"
```

Notes:

- `DATABASE_URL` is used by the app runtime.
- `DIRECT_URL` is used by Prisma migrations.

## Local Development

```bash
# Clone the repository
git clone <your-repo-url>
cd metrics-app

# Install dependencies
npm install

# Copy env file and set your credentials
cp .env.example .env

# Generate Prisma client (also runs automatically on postinstall)
npx prisma generate

# Apply migrations
npx prisma migrate deploy

# (Optional) Seed sample data
npx tsx prisma/seed.ts

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Run

```bash
# Production build
npm run build

# Start production server
npm start
```

## API Reference

### `GET /api/metrics`

Fetch metrics with optional filtering.

| Parameter | Type     | Description                         |
| --------- | -------- | ----------------------------------- |
| `name`    | `string` | Filter by metric name               |
| `from`    | `string` | ISO 8601 datetime (inclusive start) |
| `to`      | `string` | ISO 8601 datetime (inclusive end)   |
| `limit`   | `number` | Max results (1–10000, default 1000) |

### `POST /api/metrics`

Create a new metric.

```json
{
  "name": "cpu_usage",
  "value": 72.5,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

`timestamp` is optional and defaults to the current server time.

### `DELETE /api/metrics/:id`

Delete a metric by ID.

### `GET /api/metrics/names`

Get all distinct metric names in ascending order.

## Project Structure

```text
app/
├── api/
│   └── metrics/
│       ├── route.ts             # GET & POST endpoints
│       ├── [id]/route.ts        # DELETE endpoint
│       └── names/route.ts       # GET distinct names
├── components/
│   ├── MetricChart.tsx          # Recharts line chart
│   ├── MetricFilters.tsx        # Time range & name filters
│   ├── MetricForm.tsx           # New metric input form
│   ├── MetricFormField.tsx      # Reusable form field component
│   ├── MetricSummary.tsx        # Statistics cards
│   └── MetricTable.tsx          # Recent metrics table
├── hooks/
│   └── useMetrics.ts            # Data fetching & state logic
├── lib/
│   ├── prisma.ts                # Prisma client singleton (pg adapter)
│   ├── types.ts                 # Shared TypeScript types
│   └── validations.ts           # Zod schemas
├── layout.tsx
├── page.tsx                     # Main dashboard
└── globals.css
prisma/
├── schema.prisma                # Prisma schema
├── seed.ts                      # Seed script
└── migrations/                  # SQL migrations
```

## Deployment Notes (Vercel)

- This project is ready for Vercel with PostgreSQL/Supabase.
- Add both `DATABASE_URL` and `DIRECT_URL` in Vercel project environment variables.
- `postinstall` runs `prisma generate`, so the generated client does not need to be committed.
- Run migrations before or during release (for example in CI with `npx prisma migrate deploy`).

## Architecture Decisions

- PostgreSQL + Supabase for persistent production-ready storage
- Prisma v7 with driver adapters (`@prisma/adapter-pg`) for database access
- Zod validation at API boundaries for safer input handling
- Reusable hook (`useMetrics`) to centralize API calls and UI state
- Component decomposition for maintainability and focused UI concerns

## Potential Improvements

- Authentication and per-user/project data isolation
- E2E and integration tests (Playwright/Cypress)
