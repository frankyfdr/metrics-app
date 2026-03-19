# MetricFlow — Real-time Metrics Dashboard

A full-stack application to **post and visualize metrics** with interactive charts, built with Next.js, Prisma, and Recharts.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Prisma](https://img.shields.io/badge/Prisma-7-2D3748) ![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8)

---

## Features

- **Create metrics** — Post new metrics with a name, value, and optional timestamp
- **Interactive line chart** — Visualize metrics over time with Recharts
- **Multi-metric support** — Track multiple metrics simultaneously with color-coded lines
- **Time range filtering** — Filter data by 1h, 24h, 7d, 30d, or all time
- **Metric name filtering** — Focus on a specific metric or view all at once
- **Summary statistics** — See total count, average, min, and max at a glance
- **Data table** — Browse and delete individual metric entries
- **Auto-refresh** — Dashboard refreshes every 30 seconds
- **Dark mode** — Automatic dark/light theme support
- **Input validation** — Zod-powered server-side validation
- **Responsive design** — Works on mobile and desktop

## Tech Stack

| Layer      | Technology                                                       |
| ---------- | ---------------------------------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org/) (App Router)                   |
| Language   | [TypeScript 5](https://www.typescriptlang.org/)                  |
| Database   | SQLite (via [Prisma 7](https://www.prisma.io/) + better-sqlite3) |
| Charts     | [Recharts 3](https://recharts.org/)                              |
| Styling    | [Tailwind CSS 4](https://tailwindcss.com/)                       |
| Validation | [Zod 4](https://zod.dev/)                                        |

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd metrics-app

# Install dependencies
npm install

# Set up environment
cp .env.example .env

# Run database migrations
npx prisma migrate dev

# (Optional) Seed with sample data
npx tsx prisma/seed.ts

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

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
  "timestamp": "2024-01-15T10:30:00Z" // optional, defaults to now
}
```

### `DELETE /api/metrics/:id`

Delete a metric by ID.

### `GET /api/metrics/names`

Get a list of all distinct metric names.

## Project Structure

```
app/
├── api/
│   └── metrics/
│       ├── route.ts            # GET & POST endpoints
│       ├── [id]/route.ts       # DELETE endpoint
│       └── names/route.ts      # GET distinct names
├── components/
│   ├── MetricChart.tsx         # Recharts line chart
│   ├── MetricFilters.tsx       # Time range & name filters
│   ├── MetricForm.tsx          # New metric input form
│   ├── MetricSummary.tsx       # Statistics cards
│   └── MetricTable.tsx         # Recent metrics table
├── hooks/
│   └── useMetrics.ts           # Data fetching & state management
├── lib/
│   ├── prisma.ts               # Prisma client singleton
│   ├── types.ts                # Shared TypeScript types
│   └── validations.ts          # Zod validation schemas
├── layout.tsx
├── page.tsx                    # Main dashboard
└── globals.css
prisma/
├── schema.prisma               # Database schema
├── seed.ts                     # Sample data seeder
└── migrations/                 # Database migrations
```

## Architecture Decisions

- **SQLite for development** — Zero-config local database. For production, swap to PostgreSQL by changing the Prisma provider and adapter (e.g., `@prisma/adapter-pg`).
- **Server-side validation with Zod** — All API inputs are validated before touching the database.
- **Prisma v7 driver adapters** — Using the new adapter pattern instead of the legacy `url` configuration.
- **Custom hook pattern** — `useMetrics` encapsulates all data fetching, state management, and CRUD operations in a single reusable hook.
- **Component decomposition** — Each UI concern (form, chart, filters, summary, table) is a separate component for readability and testability.

## Potential Improvements

- **PostgreSQL for production** — Switch database for production deployment (Neon, Supabase, Vercel Postgres)
- **WebSocket/SSE** — Real-time updates instead of polling
- **Metric aggregation** — Average, percentile calculations for large datasets
- **Bulk import** — CSV/JSON file upload for batch metric creation
- **Authentication** — Protect the dashboard and API with auth
- **E2E tests** — Playwright or Cypress tests for critical flows
- **Rate limiting** — Protect the API from abuse

## License

MIT
