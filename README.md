# ExpenseFlow

**Track smarter. Spend wiser.**

A modern, fully client-side personal expense tracker built with Next.js 15,
React 19, and TypeScript. All data is stored in the browser's
`localStorage` — there is no backend, no database, and no server involved.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Folder Structure](#folder-structure)
- [Installation](#installation)
- [Running Locally](#running-locally)
- [Project Decisions & Trade-offs](#project-decisions--trade-offs)
- [Future Improvements](#future-improvements)
- [AI Analysis](#ai-analysis)
- [Screenshots](#screenshots)

---

## Overview

ExpenseFlow lets a user add, edit, delete, search, filter, sort, and export
personal expenses, with a dashboard summarizing spending patterns and an
analytics page for deeper trend analysis. Every feature runs entirely in
the browser — expenses persist via `localStorage`, so there's no signup,
no server, and no data ever leaves the device.

## Features

**Required**
- Add, edit, delete expenses with full validation (React Hook Form + Zod)
- Instant search across description, category, amount, and date
- Category assignment (11 default categories, each with its own color,
  icon, and badge styling)
- Category, date-range, and amount-range filtering, plus sortable columns
- Total spending, monthly spending, and other aggregate stats
- Browser `localStorage` persistence only — no backend
- CSV export (`expenses-yyyy-mm-dd.csv`, with Date/Category/Description/Amount)

**Bonus**
- Full dashboard with 7 stat cards, 3 charts, and a recent transactions list
- Analytics page with pie, bar, and line charts plus summary stats
- Dark mode / light mode / system preference, via `next-themes`
- Fully responsive layout (desktop sidebar, mobile drawer)
- Local-only "authentication" (a named profile stored in `localStorage`,
  with no password or server — see [Decisions](#project-decisions--trade-offs))
- Loading skeletons, empty states, and a global error boundary
- Toast notifications (including **Undo** on delete)
- Keyboard-accessible, semantic, ARIA-labeled UI throughout

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript (strict mode) |
| Styling | Tailwind CSS, shadcn/ui-style components on Radix primitives |
| Forms & validation | React Hook Form + Zod |
| Charts | Recharts |
| Animations | Framer Motion patterns / Tailwind keyframes |
| Icons | Lucide React |
| Dates | date-fns |
| Theming | next-themes |
| Notifications | Sonner |
| CSV | PapaParse |
| State | React Context + custom hooks (no external state library) |
| Storage | Browser `localStorage`, wrapped in a versioned, typed service layer |
| Linting/formatting | ESLint (flat config) + Prettier (with Tailwind class sorting) |

## Architecture

The codebase follows a **feature-based, layered architecture**:

```
UI (app/, components/)
   ↓ uses
Hooks (hooks/) — orchestration, memoized derived state
   ↓ uses
Context (context/) — canonical in-memory state, one source of truth
   ↓ uses
Services (services/) — all localStorage I/O, CSV generation
   ↓ uses
Utils/Lib (utils/, lib/) — pure functions: formatting, aggregation, validation
```

Key architectural decisions:

- **Services never leak storage details upward.** `expenseService` is the
  only module that knows about the localStorage envelope format;
  everything else works with plain `Expense` objects.
- **Every storage operation returns a `StorageResult<T>`** (a discriminated
  union) instead of throwing, so failure handling is explicit at every call
  site rather than relying on scattered `try/catch`.
- **Pure aggregation functions** (`utils/analytics.ts`, `utils/filter-sort.ts`)
  take `Expense[]` and return derived data with no side effects, which
  keeps them trivially testable and reusable between the Dashboard and
  Analytics pages.
- **One `ExpenseContext`** is the single source of truth for the expense
  list in memory; hooks like `useExpenseFilters` and `useDashboardStats`
  layer memoized derivations on top rather than duplicating state.
- **CSS variables + Tailwind** drive theming, so light/dark mode is a pure
  CSS switch (`next-themes` toggling a `class`) with no component-level
  conditional logic required.

## Folder Structure

```
expenseflow/
├── app/                     # App Router pages, layouts, global CSS
│   ├── dashboard/page.tsx
│   ├── expenses/page.tsx
│   ├── analytics/page.tsx
│   ├── export/page.tsx
│   ├── settings/page.tsx
│   ├── layout.tsx, page.tsx, globals.css
│   ├── loading.tsx, error.tsx, not-found.tsx
├── components/
│   ├── ui/                  # shadcn-style primitives (Radix-based)
│   ├── layout/              # Sidebar, Header, MobileDrawer, ThemeToggle, AppShell
│   ├── common/              # SearchBar, StatCard, EmptyState, Pagination, FilterBar...
│   ├── forms/                # ExpenseForm, ExpenseFormDialog, AuthForm
│   ├── charts/               # ChartCard + 4 Recharts components
│   ├── table/                # ExpenseTable, ExportButton
│   └── dashboard/            # RecentTransactions, QuickAddExpense
├── context/                  # ExpenseProvider, AuthProvider, ThemeProvider, Providers
├── hooks/                    # useExpenses, useExpenseFilters, useDashboardStats, ...
├── services/                  # storage.service, expense.service, auth.service, csv.service
├── lib/                       # cn(), icon-map, Zod validation schemas
├── utils/                     # format.ts, analytics.ts, filter-sort.ts
├── types/                     # expense.ts, storage.ts, auth.ts
├── constants/                 # categories.ts, app.ts
├── ai-analysis/                # sample-expenses.csv, ai-prompts.md, ai-insights.md
├── package.json, tsconfig.json, next.config.ts, tailwind.config.ts, ...
```

## Installation

```bash
git clone <your-repo-url>
cd expenseflow
npm install
```

Requires Node.js 18.18+ and npm.

## Running Locally

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) — it redirects to
`/dashboard`.

Other scripts:

```bash
npm run build        # production build
npm run start         # run the production build
npm run lint           # ESLint
npm run format          # Prettier (writes changes)
npm run type-check       # tsc --noEmit
```

> **Note:** `next/font/google` fetches font files from Google Fonts at
> build time. This requires normal outbound internet access — if you're
> building in a network-restricted environment (e.g. certain CI sandboxes
> or offline containers), the build will fail on font fetching specifically.
> On a normal development machine or standard CI/CD provider this is not
> an issue.

## Project Decisions & Trade-offs

- **localStorage only, by design.** The assignment specifies no backend.
  This means data is per-browser and per-device — clearing site data or
  switching browsers loses the data. The storage service is versioned and
  migration-aware specifically so this constraint can be lifted later
  (e.g. swapping in an API-backed service) without touching any UI code.
- **"Local Authentication" is intentionally not real security.** It's a
  named profile stored in `localStorage`, satisfying the bonus requirement
  as a UX layer, not an access-control layer. This is called out
  explicitly in the Settings page and in the auth form itself so it's
  never mistaken for a real login system.
- **Undo-on-delete instead of a two-step confirm-then-toast flow.**
  Deleting shows a confirmation dialog *and* an undo toast — belt-and-braces,
  since destructive actions on financial data deserve more than one safety net.
- **CATEGORY colors/icons are centralized as data** (`constants/categories.ts`)
  rather than scattered through components, so adding a 12th category is a
  one-file change.
- **UGX as the only currency.** The brief specifies UGX; rather than build
  unused multi-currency plumbing, currency formatting is centralized in
  `utils/format.ts` so adding a currency selector later is a contained change.

## Future Improvements

- Multi-currency support (formatter already isolated in `utils/format.ts`)
- Recurring expense templates (e.g. auto-log rent on the 1st of each month)
- Budget targets per category with progress indicators
- IndexedDB migration path for larger datasets than localStorage comfortably handles
- Bulk import (CSV → expenses) as the inverse of the existing export
- Multi-account/household support if a backend is introduced later

## AI Analysis

See the [`ai-analysis/`](./ai-analysis) folder:

- **`sample-expenses.csv`** — 95 realistic sample transactions across
  February–July 2026, used as the input dataset for the analysis below.
- **`ai-prompts.md`** — five engineered prompts (category breakdown, trend
  detection, timing patterns, savings simulation, executive summary), each
  with its purpose, why it's structured that way, expected output shape,
  and a real example insight.
- **`ai-insights.md`** — five insights actually generated from the sample
  CSV, each verified against the raw data, plus an explanation of why
  ChatGPT was used and why prompt engineering matters for this kind of
  analysis.

## Screenshots

_Add screenshots of the Dashboard, Expenses, and Analytics pages here
before submitting — e.g.:_

```
docs/screenshots/dashboard.png
docs/screenshots/expenses.png
docs/screenshots/analytics.png
```
