# 💎 Lumina — Smart Wealth & Expense Studio

A responsive, modern personal finance dashboard built with **React 19**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Recharts**.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsuggi720%2Flumina-expense-tracker)

---

## 🌟 Overview & Key Features

Lumina is a premium finance operating system (Finance OS) designed to visualize cashflow, budgets, net worth, savings goals, subscriptions, and transaction activity seamlessly.

- 📊 **Interactive Financial Dashboard**: Net worth, cash flow analysis, budget progress, and spend categories.
- 💳 **Transaction Management**: Activity feeds, real-time filtering, export/import features, and transaction entry modal.
- 🎯 **Budget & Goal Tracking**: Target savings trackers with progress indicators.
- 📅 **Recurring Subscriptions**: Upcoming bill alerts and monthly subscription management.
- 💱 **Multi-Currency Support**: Switch display formatting between **USD ($)**, **EUR (€)**, and **INR (₹)** on the fly.
- 📱 **Fully Responsive Layout**: Premium dark/light themes with mobile-optimized drawer navigation.
- 🚀 **Vercel Ready**: Pre-configured with `vercel.json` for zero-configuration instant deployment.

---

## 🛠️ Stack & Required Modules

The required modules for this project are listed in `package.json`:

- **Core**: `React 19`, `React DOM`
- **Build Tool**: `Vite 8`
- **Styling**: `Tailwind CSS v4`, `@tailwindcss/postcss`, `PostCSS`, `Autoprefixer`, `clsx`, `tailwind-merge`
- **Icons & Visuals**: `Lucide React`, `Canvas Confetti`
- **Animations**: `Framer Motion`
- **Data Visualization**: `Recharts`

---

## 📦 How to Install Modules & Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/suggi720/lumina-expense-tracker.git
cd lumina-expense-tracker
```

### 2. Install all required dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

### 4. Build for Production
```bash
npm run build
```

---

## 🚀 How to Deploy on Vercel

This repository is optimized for **1-click deployment on Vercel**:

### Option A: Via Vercel Dashboard (Recommended)
1. Go to [vercel.com](https://vercel.com) and log in with your GitHub account.
2. Click **Add New** ➔ **Project**.
3. Import the repository **`suggi720/lumina-expense-tracker`**.
4. Vercel will automatically detect the **Vite** framework settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Click **Deploy**. Your website will be live in seconds!

### Option B: Via Vercel CLI
```bash
npm install -g vercel
vercel
```

---

## 📂 Project Structure

```
lumina-expense-tracker/
├── public/                 # Static assets (favicons, icons)
├── src/
│   ├── assets/             # Images and SVG graphics
│   ├── components/         # Modular React components
│   │   ├── analytics/      # Analytics views & custom charts
│   │   ├── budgets/        # Budget envelope cards & modal editors
│   │   ├── common/         # Buttons, Badges, Cards, Modals, Toasts
│   │   ├── dashboard/      # Financial widgets & summaries
│   │   ├── goals/          # Savings goals trackers
│   │   ├── layout/         # Header Navbar, Sidebar, Layout container
│   │   ├── subscriptions/  # Subscription trackers
│   │   ├── transactions/   # Transaction list & add modal
│   │   └── views/          # Main view routing wrappers
│   ├── context/            # Global state context (FinanceContext)
│   ├── data/               # Mock financial datasets
│   ├── utils/              # Currency formatters & math helpers
│   ├── App.jsx             # Main App layout & tab navigation
│   ├── index.css           # Global Tailwind CSS styles
│   └── main.jsx            # Application entry point
├── package.json            # Project dependencies and npm scripts
├── vite.config.js          # Vite build configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── vercel.json             # Vercel deployment & rewrite configuration
└── README.md               # Project documentation
```

---

## 📄 License

This project is open-source and free for personal and educational use.
