# Akanksha Finance Dashboard

A responsive, modern personal finance dashboard built with React, Vite, Tailwind CSS, and Recharts.

## Description

lumina  Finance Dashboard is a polished finance management interface that helps users understand their cashflow, budgets, net worth, savings goals, and recurring subscriptions at a glance. It is built as a demo application to showcase interactive charts, currency switching, and responsive layout behavior for both desktop and mobile.

## Overview

This project is a finance operating system (Finance OS) demo app designed to visualize cashflow, budgets, net worth, saving goals, subscriptions, and transaction activity.

Key features:
- Dashboard overview with net worth, spending, budget envelopes, and health metrics
- Transaction management with a live activity feed and add-transaction modal
- Budget and savings goal tracking with dynamic progress and visual summaries
- Recurring subscriptions and upcoming bill reminders
- Currency switching between USD, EUR, and INR
- Mobile-responsive layout with a hidden sidebar on smaller screens
- Command palette, toast notifications, and animated UI interactions

## Built With

- React 19
- Vite 8
- Tailwind CSS 4 (via `@tailwindcss/postcss`)
- Recharts for charts and visualizations
- Framer Motion for animated transitions
- Lucide React icons

## Project Structure

- `src/App.jsx` — application entry point and active tab routing
- `src/context/FinanceContext.jsx` — global state, computed financial metrics, and UI control hooks
- `src/components/layout/Sidebar.jsx` — main navigation panel and currency picker
- `src/components/layout/Navbar.jsx` — top header with search, export/import, and mobile menu toggle
- `src/components/layout/Layout.jsx` — page layout with responsive content space and drawer fallback
- `src/components/dashboard/` — dashboard widgets, charts, and insights cards
- `src/components/transactions/` — transaction list, add transaction modal, and filters
- `src/components/budgets/` — budgets overview and budget editor
- `src/components/goals/` — savings goals and goal deposits
- `src/components/analytics/` — deeper analytics views and charts
- `src/components/subscriptions/` — recurring subscription management
- `src/data/mockFinanceData.js` — mock finance demo data used by the app
- `src/utils/formatters.js` — currency formatting and helper utilities

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Development

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the app in your browser at the URL shown by Vite.

## Build

Generate a production-ready build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Notes

- The app uses mock finance data for demonstration and testing.
- Currency conversion is handled in the UI with display formatting for USD, EUR, and INR.
- The sidebar is hidden on mobile screens and accessed through the navbar mobile menu.

## License

This project is provided as-is for demo and learning purposes.
