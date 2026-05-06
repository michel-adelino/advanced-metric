# Pulse — Marketing Attribution & Funnel Intelligence

A production-quality, frontend-only data visualization dashboard built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Recharts**, **Framer Motion**, and **shadcn/ui**. It demonstrates the kind of advanced UI/UX, data storytelling, and business-insight generation you'd expect from a premium SaaS analytics product.

## Highlights

- Glassmorphism design system with light & dark themes (default dark, persisted via `next-themes`)
- Animated KPI cards with count-up numbers and live sparklines
- Multi-step funnel with drop-off badges and stage-to-stage tooltips
- Channel attribution with first-touch / last-touch toggle (pie + bar)
- 90-day revenue vs ad-spend area chart with date-range filter (7d / 30d / 90d)
- Sortable campaign performance table with best/worst row highlighting
- Multi-touch customer journey timeline
- Auto-generated insights computed from the current dataset
- Live mode that perturbs values every 5 seconds
- Export full dashboard as PNG (via `html-to-image`)
- Loading skeletons, custom Recharts tooltips, fully responsive layout

## Stack

| Concern         | Library                              |
| --------------- | ------------------------------------ |
| Framework       | Next.js 15 (App Router) + React 19   |
| Language        | TypeScript                           |
| Styling         | Tailwind CSS v4                      |
| Components      | shadcn/ui (Radix UI primitives)      |
| Charts          | Recharts                             |
| Animation       | Framer Motion                        |
| Theming         | next-themes                          |
| Icons           | lucide-react                         |
| Export          | html-to-image                        |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
npm run build   # production build
npm start       # run the production build
```

## Project Structure

```
app/
  layout.tsx           # Inter font + ThemeProvider
  page.tsx             # Loads <Dashboard /> dynamically
  globals.css          # Tailwind v4 theme tokens, glass utility, gradient backdrop
components/
  ui/                  # shadcn primitives (button, card, tabs, table, ...)
  theme-provider.tsx
  theme-toggle.tsx
  dashboard/
    dashboard.tsx          # Top-level composition + state
    dashboard-shell.tsx    # Sidebar + topbar layout
    sidebar.tsx
    topbar.tsx             # Date range, attribution, live, export, theme
    kpi-card.tsx
    funnel-section.tsx
    channel-section.tsx
    timeseries-section.tsx
    campaigns-section.tsx
    journey-section.tsx
    insights-section.tsx
    chart-tooltip.tsx
    section-header.tsx
    dashboard-skeleton.tsx
features/
  attribution/
    types.ts
    mock-data.ts          # Deterministic seeded mock dataset
    insights.ts           # Auto-generated insights logic
    format.ts             # Currency/percent/multiplier helpers
hooks/
  use-dashboard-data.ts   # Filters → derived data
  use-live-pulse.ts       # 5s interval refresh hook
lib/
  utils.ts                # cn() helper
```

## Design Tokens

The theme is built around HSL CSS variables so colors stay consistent across charts and surfaces.

| Token            | Light                | Dark                 |
| ---------------- | -------------------- | -------------------- |
| `--background`   | `#ffffff`            | `#0B0F19`            |
| `--surface`      | `#F4F6FB`            | `#111827`            |
| `--surface-2`    | `#EEF1F8`            | `#0F172A`            |
| `--primary`      | `#8B5CF6` (purple)   | same                 |
| `--secondary`    | `#10B981` (emerald)  | same                 |
| `--warning`      | `#F59E0B` (amber)    | same                 |
| `--danger`       | `#EF4444` (red)      | same                 |

## Mock Data

All data is fully client-side and generated deterministically (seeded RNG) so SSR/CSR matches and refreshes are stable. See `features/attribution/mock-data.ts`. The `useDashboardData` hook adapts the dataset to the current filters (date range, attribution, live tick) and computes derived KPIs.

## License

MIT — demo project.
