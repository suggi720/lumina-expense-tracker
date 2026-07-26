import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { 
  INITIAL_USER, 
  CATEGORIES, 
  INITIAL_TRANSACTIONS, 
  INITIAL_BUDGETS, 
  INITIAL_GOALS, 
  INITIAL_RECURRING,
  AI_INSIGHTS
} from '../data/mockFinanceData';

const FinanceContext = createContext();

export const THEME_PALETTES = [
  { id: 'sage', name: 'Warm Sage & Moss', primary: '#5A7A68', primaryHover: '#476353', bgSoft: '#F2F6F3' },
  { id: 'coral', name: 'Terracotta & Peach', primary: '#E06B5A', primaryHover: '#C85645', bgSoft: '#FFF7F5' },
  { id: 'sky', name: 'Nordic Sky & Slate', primary: '#5F90B1', primaryHover: '#4A7593', bgSoft: '#F4F8FA' },
  { id: 'lavender', name: 'Muted Lavender', primary: '#9B7EC6', primaryHover: '#8264AC', bgSoft: '#F8F6FC' },
  { id: 'purple', name: 'Electric Purple', primary: '#8b5cf6', primaryHover: '#7c3aed', bgSoft: '#F3E8FF' },
  { id: 'butter', name: 'Champagne Gold', primary: '#D2A745', primaryHover: '#B58E30', bgSoft: '#FEFAF0' },
];

export const FinanceProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState(INITIAL_USER);
  const [currency, setCurrency] = useState('USD');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeTheme, setActiveTheme] = useState(THEME_PALETTES[0]);
  const [theme, setTheme] = useState('dark');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  
  // Data state
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [budgets, setBudgets] = useState(INITIAL_BUDGETS);
  const [goals, setGoals] = useState(INITIAL_GOALS);
  const [recurring, setRecurring] = useState(INITIAL_RECURRING);
  const [insights, setInsights] = useState(AI_INSIGHTS);
  
  // Modals & UI Controls
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isAddTxOpen, setIsAddTxOpen] = useState(false);
  const [isAddGoalOpen, setIsAddGoalOpen] = useState(false);
  const [isAddBudgetOpen, setIsAddBudgetOpen] = useState(false);
  
  // Filter state for transactions
  const [txSearch, setTxSearch] = useState('');
  const [txCategory, setTxCategory] = useState('all');
  const [txType, setTxType] = useState('all');
  
  // Toast Notification System
  const [toasts, setToasts] = useState([]);

  const addToast = (title, message, type = 'success') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Change Theme Palette
  const changeTheme = (themeId) => {
    const palette = THEME_PALETTES.find(p => p.id === themeId) || THEME_PALETTES[0];
    setActiveTheme(palette);
    setTheme('dark');
    document.documentElement.classList.add('dark');
    document.documentElement.style.setProperty('--accent-sage', palette.primary);
    addToast('Theme Palette Changed', `Applied "${palette.name}" accent`);
  };

  const toggleTheme = () => {
    setTheme('dark');
    document.documentElement.classList.add('dark');
  };

  // DYNAMIC COMPUTED FINANCIAL METRICS (Single Source of Truth)
  const computedMetrics = useMemo(() => {
    const monthlyIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const monthlyExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const netSavings = monthlyIncome - monthlyExpenses;
    const savingsRate = monthlyIncome > 0 ? ((netSavings / monthlyIncome) * 100).toFixed(1) : '0.0';

    // Calculate dynamic budget spent per category
    const categorySpentMap = {};
    transactions.forEach(t => {
      if (t.type === 'expense') {
        categorySpentMap[t.category] = (categorySpentMap[t.category] || 0) + t.amount;
      }
    });

    const updatedBudgets = budgets.map(b => ({
      ...b,
      spent: categorySpentMap[b.categoryId] || 0
    }));

    // Dynamic Net Worth calculation starting from base assets
    const baseAssets = 70000;
    const goalFunds = goals.reduce((sum, g) => sum + g.currentAmount, 0);
    const netWorth = baseAssets + netSavings + goalFunds;

    return {
      monthlyIncome,
      monthlyExpenses,
      netSavings,
      savingsRate,
      netWorth,
      updatedBudgets
    };
  }, [transactions, budgets, goals]);

  const cashflowData = useMemo(() => {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyMap = {};

    transactions.forEach((tx) => {
      const date = new Date(tx.date);
      const month = monthNames[date.getMonth()];
      if (!monthlyMap[month]) {
        monthlyMap[month] = { month, income: 0, expense: 0, savings: 0 };
      }
      if (tx.type === 'income') {
        monthlyMap[month].income += tx.amount;
      } else {
        monthlyMap[month].expense += tx.amount;
      }
    });

    return Object.values(monthlyMap)
      .sort((a, b) => monthNames.indexOf(a.month) - monthNames.indexOf(b.month))
      .map((item) => ({ ...item, savings: item.income - item.expense }));
  }, [transactions]);

  const velocityData = useMemo(() => {
    if (!transactions.length) return [];

    const sortedTransactions = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    const latestDate = new Date(sortedTransactions[sortedTransactions.length - 1].date);
    const oneDay = 24 * 60 * 60 * 1000;

    const weekWindow = Array.from({ length: 7 }).map((_, index) => {
      const date = new Date(latestDate.getTime() - (6 - index) * oneDay);
      const isoDate = date.toISOString().split('T')[0];
      const day = date.toLocaleDateString('en-US', { weekday: 'short' });
      return { day, date: isoDate, amount: 0, limit: 140 };
    });

    const dailyMap = weekWindow.reduce((map, item) => {
      map[item.date] = item;
      return map;
    }, {});

    transactions.forEach((tx) => {
      if (tx.type === 'expense' && dailyMap[tx.date]) {
        dailyMap[tx.date].amount += tx.amount;
      }
    });

    return weekWindow.map(({ day, amount, limit }) => ({ day, amount, limit }));
  }, [transactions]);

  // Derived user object combining profile and real-time computed figures
  const user = useMemo(() => ({
    ...userProfile,
    netWorth: computedMetrics.netWorth,
    monthlyIncome: computedMetrics.monthlyIncome,
    monthlyExpenses: computedMetrics.monthlyExpenses,
    netSavings: computedMetrics.netSavings,
    savingsRate: computedMetrics.savingsRate,
  }), [userProfile, computedMetrics]);

  // CRUD Operations
  const addTransaction = (newTx) => {
    const tx = {
      id: `tx-${Date.now()}`,
      date: newTx.date || new Date().toISOString().split('T')[0],
      title: newTx.title,
      merchant: newTx.merchant || newTx.title,
      category: newTx.category || 'shopping',
      amount: Math.abs(parseFloat(newTx.amount)),
      type: newTx.type || 'expense',
      paymentMethod: newTx.paymentMethod || 'Apple Pay',
      status: 'completed',
      tags: newTx.tags ? newTx.tags.split(',').map(t => t.trim()).filter(Boolean) : ['Personal'],
      notes: newTx.notes || '',
      receiptUrl: newTx.receiptUrl || null
    };

    setTransactions(prev => [tx, ...prev]);
    addToast('Transaction Added', `${tx.type === 'expense' ? 'Spent' : 'Received'} $${tx.amount.toFixed(2)} on ${tx.title}`);
  };

  const deleteTransaction = (id) => {
    const target = transactions.find(t => t.id === id);
    if (!target) return;
    setTransactions(prev => prev.filter(t => t.id !== id));
    addToast('Transaction Deleted', `Removed "${target.title}"`, 'info');
  };

  const addGoalDeposit = (goalId, amount) => {
    const numAmount = Math.abs(parseFloat(amount));
    setGoals(prev => prev.map(g => {
      if (g.id === goalId) {
        return { ...g, currentAmount: Math.min(g.targetAmount, g.currentAmount + numAmount) };
      }
      return g;
    }));
    addToast('Vault Updated', `Deposited $${numAmount.toFixed(2)} into savings goal`);
  };

  const addGoal = (newGoal) => {
    const goal = {
      id: `g-${Date.now()}`,
      title: newGoal.title,
      targetAmount: Math.abs(parseFloat(newGoal.targetAmount)),
      currentAmount: Math.abs(parseFloat(newGoal.initialAmount || 0)),
      targetDate: newGoal.targetDate || '2026-12-31',
      category: newGoal.category || 'General',
      color: activeTheme.primary,
      icon: 'PiggyBank',
      description: newGoal.description || 'Personal wealth milestone'
    };
    setGoals(prev => [...prev, goal]);
    addToast('Goal Created', `Created new vault: ${goal.title}`);
  };

  const updateBudgetLimit = (budgetId, newLimit) => {
    setBudgets(prev => prev.map(b => {
      if (b.id === budgetId) {
        return { ...b, limit: Math.abs(parseFloat(newLimit)) };
      }
      return b;
    }));
    addToast('Budget Updated', 'Monthly envelope limit saved');
  };

  const toggleRecurring = (id) => {
    setRecurring(prev => prev.map(r => {
      if (r.id === id) {
        const updated = !r.active;
        addToast('Subscription Updated', `${r.title} set to ${updated ? 'Active' : 'Paused'}`);
        return { ...r, active: updated };
      }
      return r;
    }));
  };

  const resetDemoData = () => {
    setUserProfile(INITIAL_USER);
    setTransactions(INITIAL_TRANSACTIONS);
    setBudgets(INITIAL_BUDGETS);
    setGoals(INITIAL_GOALS);
    setRecurring(INITIAL_RECURRING);
    addToast('Demo Data Reset', 'Restored clean financial records', 'info');
  };

  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.style.setProperty('--accent-sage', activeTheme.primary);
  }, [activeTheme.primary]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <FinanceContext.Provider
      value={{
        user,
        currency,
        setCurrency,
        activeTab,
        setActiveTab,
        activeTheme,
        changeTheme,
        theme,
        toggleTheme,
        isMobileNavOpen,
        setIsMobileNavOpen,
        categories: CATEGORIES,
        transactions,
        budgets: computedMetrics.updatedBudgets,
        goals,
        recurring,
        insights,
        cashflowData,
        velocityData,
        
        // Modals
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        isAddTxOpen,
        setIsAddTxOpen,
        isAddGoalOpen,
        setIsAddGoalOpen,
        isAddBudgetOpen,
        setIsAddBudgetOpen,

        // Filters
        txSearch,
        setTxSearch,
        txCategory,
        setTxCategory,
        txType,
        setTxType,

        // Toast
        toasts,
        addToast,
        removeToast,

        // Actions
        addTransaction,
        deleteTransaction,
        addGoalDeposit,
        addGoal,
        updateBudgetLimit,
        toggleRecurring,
        resetDemoData
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);
