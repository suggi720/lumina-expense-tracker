export const INITIAL_USER = {
  name: "Akanksha pandey",
  email: "akanksha@gmail.com",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  netWorth: 84250.40,
  monthlyIncome: 9800.00,
  monthlyExpenses: 4120.50,
  netSavings: 5679.50,
  savingsRate: 57.9,
  healthScore: 92,
  currency: 'USD'
};

export const CATEGORIES = [
  { id: 'housing', name: 'Housing & Rent', color: '#5A7A68', bg: '#F2F6F3', icon: 'Home', type: 'expense' },
  { id: 'dining', name: 'Dining & Food', color: '#F28C7D', bg: '#FFF7F5', icon: 'Utensils', type: 'expense' },
  { id: 'shopping', name: 'Shopping & Apparel', color: '#B69FD9', bg: '#F8F6FC', icon: 'ShoppingBag', type: 'expense' },
  { id: 'transport', name: 'Transport & Fuel', color: '#88B2CC', bg: '#F4F8FA', icon: 'Car', type: 'expense' },
  { id: 'entertainment', name: 'Entertainment & Subs', color: '#85C8A6', bg: '#F2FAF5', icon: 'Film', type: 'expense' },
  { id: 'utilities', name: 'Bills & Utilities', color: '#E9C46A', bg: '#FEFAF0', icon: 'Zap', type: 'expense' },
  { id: 'wellness', name: 'Health & Fitness', color: '#476353', bg: '#E2ECE5', icon: 'HeartPulse', type: 'expense' },
  { id: 'salary', name: 'Salary & Client Work', color: '#5A7A68', bg: '#F2F6F3', icon: 'Briefcase', type: 'income' },
  { id: 'investments', name: 'Investments & Yield', color: '#88B2CC', bg: '#F4F8FA', icon: 'TrendingUp', type: 'income' },
  { id: 'freelance', name: 'Freelance Projects', color: '#B69FD9', bg: '#F8F6FC', icon: 'Code', type: 'income' },
];

export const INITIAL_TRANSACTIONS = [
  {
    id: 'tx-101',
    date: '2026-07-26',
    title: 'Apple Store NYC',
    merchant: 'Apple',
    category: 'shopping',
    amount: 1299.00,
    type: 'expense',
    paymentMethod: 'Apple Card',
    status: 'completed',
    tags: ['Tech', 'Work Gear'],
    notes: 'MacBook Air M3 accessory upgrade & Studio Display cables',
    receiptUrl: 'https://images.unsplash.com/photo-1556742049-0a675409b768?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'tx-102',
    date: '2026-07-25',
    title: 'Stripe Payout - Design retainer',
    merchant: 'Stripe Inc.',
    category: 'salary',
    amount: 4850.00,
    type: 'income',
    paymentMethod: 'Bank Transfer',
    status: 'completed',
    tags: ['Direct Deposit', 'Retainer'],
    notes: 'Monthly product design consulting payout'
  },
  {
    id: 'tx-103',
    date: '2026-07-24',
    title: 'Whole Foods Market',
    merchant: 'Whole Foods',
    category: 'dining',
    amount: 142.80,
    type: 'expense',
    paymentMethod: 'Amex Gold',
    status: 'completed',
    tags: ['Groceries', 'Organic'],
    notes: 'Weekly fresh produce & artisanal cheeses'
  },
  {
    id: 'tx-104',
    date: '2026-07-23',
    title: 'Blue Bottle Coffee',
    merchant: 'Blue Bottle Coffee',
    category: 'dining',
    amount: 18.50,
    type: 'expense',
    paymentMethod: 'Apple Pay',
    status: 'completed',
    tags: ['Coffee', 'Social'],
    notes: 'Oat milk latte & avocado sourdough'
  },
  {
    id: 'tx-105',
    date: '2026-07-22',
    title: 'Vanguard ETF Dividend',
    merchant: 'Vanguard Group',
    category: 'investments',
    amount: 620.40,
    type: 'income',
    paymentMethod: 'Brokerage Account',
    status: 'completed',
    tags: ['Dividend', 'Passive'],
    notes: 'Quarterly S&P 500 ETF dividend reinvestment'
  },
  {
    id: 'tx-106',
    date: '2026-07-21',
    title: 'Equinox Gym Membership',
    merchant: 'Equinox Fitness',
    category: 'wellness',
    amount: 280.00,
    type: 'expense',
    paymentMethod: 'Amex Platinum',
    status: 'completed',
    tags: ['Health', 'Recurring'],
    notes: 'Monthly luxury gym & sauna access'
  },
  {
    id: 'tx-107',
    date: '2026-07-20',
    title: 'Uber Black Ride',
    merchant: 'Uber Technologies',
    category: 'transport',
    amount: 45.60,
    type: 'expense',
    paymentMethod: 'Apple Pay',
    status: 'completed',
    tags: ['Commute'],
    notes: 'Airport transfer to JFK Terminal 4'
  },
  {
    id: 'tx-108',
    date: '2026-07-19',
    title: 'ConEdison Electric & Power',
    merchant: 'ConEdison',
    category: 'utilities',
    amount: 115.30,
    type: 'expense',
    paymentMethod: 'Autopay Checking',
    status: 'completed',
    tags: ['Bills', 'Home'],
    notes: 'Summer air conditioning & power usage'
  },
  {
    id: 'tx-109',
    date: '2026-07-18',
    title: 'Airbnb Penthouse Booking',
    merchant: 'Airbnb',
    category: 'housing',
    amount: 850.00,
    type: 'expense',
    paymentMethod: 'Chase Sapphire',
    status: 'completed',
    tags: ['Travel', 'Vacation'],
    notes: 'Weekend retreat in Hudson Valley'
  },
  {
    id: 'tx-110',
    date: '2026-07-17',
    title: 'Figma Professional Annual',
    merchant: 'Figma Inc.',
    category: 'entertainment',
    amount: 144.00,
    type: 'expense',
    paymentMethod: 'Corporate Card',
    status: 'completed',
    tags: ['Design', 'Software'],
    notes: 'Annual Pro license renewal'
  },
  {
    id: 'tx-111',
    date: '2026-07-15',
    title: 'Freelance UI Audit - Acme Co',
    merchant: 'Acme Corp',
    category: 'freelance',
    amount: 2500.00,
    type: 'income',
    paymentMethod: 'Wire Transfer',
    status: 'completed',
    tags: ['Client', 'Consulting'],
    notes: 'UX heuristic evaluation and design system overhaul'
  },
  {
    id: 'tx-112',
    date: '2026-07-14',
    title: 'Sweetgreen Salad Bar',
    merchant: 'Sweetgreen',
    category: 'dining',
    amount: 22.40,
    type: 'expense',
    paymentMethod: 'Apple Pay',
    status: 'completed',
    tags: ['Lunch', 'Healthy'],
    notes: 'Harvest Bowl with extra roasted chicken'
  },
  {
    id: 'tx-113',
    date: '2026-07-12',
    title: 'Aesop Skincare Laboratory',
    merchant: 'Aesop',
    category: 'shopping',
    amount: 185.00,
    type: 'expense',
    paymentMethod: 'Amex Gold',
    status: 'completed',
    tags: ['Personal Care'],
    notes: 'Resurrection hand wash & facial hydrating cream'
  },
  {
    id: 'tx-114',
    date: '2026-07-10',
    title: 'Modern Art Museum Pass',
    merchant: 'MoMA NYC',
    category: 'entertainment',
    amount: 30.00,
    type: 'expense',
    paymentMethod: 'Apple Pay',
    status: 'completed',
    tags: ['Culture', 'Weekend'],
    notes: 'Exhibition admission & coffee shop visit'
  }
];

export const INITIAL_BUDGETS = [
  { id: 'b-1', categoryId: 'housing', categoryName: 'Housing & Rent', limit: 2500, spent: 1850, color: '#5A7A68', bg: '#F2F6F3', icon: 'Home' },
  { id: 'b-2', categoryId: 'dining', categoryName: 'Dining & Food', limit: 800, spent: 580, color: '#F28C7D', bg: '#FFF7F5', icon: 'Utensils' },
  { id: 'b-3', categoryId: 'shopping', categoryName: 'Shopping & Apparel', limit: 600, spent: 614, color: '#B69FD9', bg: '#F8F6FC', icon: 'ShoppingBag' },
  { id: 'b-4', categoryId: 'transport', categoryName: 'Transport & Fuel', limit: 400, spent: 195, color: '#88B2CC', bg: '#F4F8FA', icon: 'Car' },
  { id: 'b-5', categoryId: 'entertainment', categoryName: 'Entertainment & Subs', limit: 300, spent: 174, color: '#85C8A6', bg: '#F2FAF5', icon: 'Film' },
  { id: 'b-6', categoryId: 'wellness', categoryName: 'Health & Fitness', limit: 350, spent: 280, color: '#476353', bg: '#E2ECE5', icon: 'HeartPulse' },
];

export const INITIAL_GOALS = [
  {
    id: 'g-1',
    title: '6-Month Emergency Vault',
    targetAmount: 30000,
    currentAmount: 24500,
    targetDate: '2026-12-31',
    category: 'Safety Net',
    color: '#5A7A68',
    icon: 'ShieldCheck',
    description: 'Liquid cash reserve stored in high-yield 4.85% APY savings.'
  },
  {
    id: 'g-2',
    title: 'Kyoto & Tokyo Autumn Tour',
    targetAmount: 8500,
    currentAmount: 6200,
    targetDate: '2026-10-15',
    category: 'Travel',
    color: '#F28C7D',
    icon: 'Plane',
    description: 'Ryokan stays, bullet train passes, and omakase dining budget.'
  },
  {
    id: 'g-3',
    title: 'Leica Q3 Camera Gear',
    targetAmount: 6500,
    currentAmount: 4800,
    targetDate: '2026-09-01',
    category: 'Creative',
    color: '#B69FD9',
    icon: 'Camera',
    description: 'Full-frame compact camera for travel and architecture photography.'
  },
  {
    id: 'g-4',
    title: 'Tesla Model Y Downpayment',
    targetAmount: 15000,
    currentAmount: 8900,
    targetDate: '2027-03-31',
    category: 'Asset',
    color: '#88B2CC',
    icon: 'Zap',
    description: 'Electric vehicle upgrade for weekend roadtrips.'
  }
];

export const INITIAL_RECURRING = [
  {
    id: 'rec-1',
    title: 'Arc Max Pro & Raycast AI',
    amount: 18.00,
    frequency: 'Monthly',
    nextDate: '2026-08-01',
    category: 'Software',
    color: '#88B2CC',
    active: true
  },
  {
    id: 'rec-2',
    title: 'ChatGPT Plus & Claude Pro',
    amount: 40.00,
    frequency: 'Monthly',
    nextDate: '2026-08-03',
    category: 'AI Tools',
    color: '#B69FD9',
    active: true
  },
  {
    id: 'rec-3',
    title: 'Equinox Gym Access',
    amount: 280.00,
    frequency: 'Monthly',
    nextDate: '2026-08-05',
    category: 'Fitness',
    color: '#5A7A68',
    active: true
  },
  {
    id: 'rec-4',
    title: 'Netflix 4K HDR & Spotify Duo',
    amount: 34.50,
    frequency: 'Monthly',
    nextDate: '2026-08-10',
    category: 'Entertainment',
    color: '#F28C7D',
    active: true
  },
  {
    id: 'rec-5',
    title: 'ICloud 2TB Storage Vault',
    amount: 9.99,
    frequency: 'Monthly',
    nextDate: '2026-08-14',
    category: 'Cloud',
    color: '#E9C46A',
    active: true
  }
];

export const AI_INSIGHTS = [
  {
    id: 'ins-1',
    type: 'positive',
    badge: 'Smart Savings',
    title: 'Dining expenses down 14% this month',
    description: 'You saved $112 compared to June by cooking at home 4 more times this week. Fantastic habit pacing!',
    impact: '+$112.00',
    actionText: 'Allocate savings to Kyoto Goal'
  },
  {
    id: 'ins-2',
    type: 'warning',
    badge: 'Budget Warning',
    title: 'Shopping category hit 102% threshold',
    description: 'Your Apple Store purchase ($1,299) pushed shopping over budget. Consider reallocating from your Transport surplus.',
    impact: '-$14.00 over limit',
    actionText: 'Adjust Shopping Budget'
  },
  {
    id: 'ins-3',
    type: 'opportunity',
    badge: 'Yield Alert',
    title: 'Idle Cash Yield Opportunity',
    description: '$12,400 in your checking account could earn an estimated $601/year in Lumina High-Yield Treasury Vault (4.85% APY).',
    impact: '+$601.00/yr',
    actionText: 'Transfer Idle Cash'
  }
];

export const MONTHLY_CASHFLOW = [
  { month: 'Feb', income: 8500, expense: 3800, savings: 4700 },
  { month: 'Mar', income: 9100, expense: 4100, savings: 5000 },
  { month: 'Apr', income: 8800, expense: 3950, savings: 4850 },
  { month: 'May', income: 9400, expense: 4200, savings: 5200 },
  { month: 'Jun', income: 10200, expense: 4600, savings: 5600 },
  { month: 'Jul', income: 9800, expense: 4120, savings: 5680 },
];

export const WEEKLY_SPENDING_VELOCITY = [
  { day: 'Mon', amount: 85, limit: 140 },
  { day: 'Tue', amount: 142, limit: 140 },
  { day: 'Wed', amount: 45, limit: 140 },
  { day: 'Thu', amount: 210, limit: 140 },
  { day: 'Fri', amount: 185, limit: 140 },
  { day: 'Sat', amount: 320, limit: 140 },
  { day: 'Sun', amount: 95, limit: 140 },
];
