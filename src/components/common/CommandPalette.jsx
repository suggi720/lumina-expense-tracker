import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Plus, 
  CreditCard, 
  PieChart, 
  Target, 
  BarChart2, 
  Repeat, 
  DollarSign, 
  RotateCcw,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

export const CommandPalette = () => {
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    setActiveTab,
    theme,
    setIsAddTxOpen,
    setIsAddGoalOpen,
    setIsAddBudgetOpen,
    setCurrency,
    currency,
    resetDemoData,
    addToast
  } = useFinance();

  const [query, setQuery] = useState('');
  const isDark = theme === 'dark';

  useEffect(() => {
    if (isCommandPaletteOpen) {
      setQuery('');
    }
  }, [isCommandPaletteOpen]);

  const actions = [
    {
      id: 'add-tx',
      title: 'Add New Expense or Income',
      subtitle: 'Record a new financial transaction',
      icon: Plus,
      color: 'bg-sage-50 text-sage-600',
      perform: () => {
        setIsAddTxOpen(true);
        setIsCommandPaletteOpen(false);
      }
    },
    {
      id: 'add-goal',
      title: 'Create Savings Goal',
      subtitle: 'Set up a new savings vault target',
      icon: Target,
      color: 'bg-peach-50 text-peach-500',
      perform: () => {
        setIsAddGoalOpen(true);
        setIsCommandPaletteOpen(false);
      }
    },
    {
      id: 'add-budget',
      title: 'Adjust Category Budget',
      subtitle: 'Set monthly envelope spending limits',
      icon: PieChart,
      color: 'bg-lavender-50 text-lavender-400',
      perform: () => {
        setIsAddBudgetOpen(true);
        setIsCommandPaletteOpen(false);
      }
    },
    {
      id: 'nav-dashboard',
      title: 'Go to Dashboard',
      subtitle: 'Overview of net worth and financial score',
      icon: Sparkles,
      color: 'bg-paper-200 text-ink',
      perform: () => {
        setActiveTab('dashboard');
        setIsCommandPaletteOpen(false);
      }
    },
    {
      id: 'nav-transactions',
      title: 'Go to Transactions OS',
      subtitle: 'Filter, search and export ledger history',
      icon: CreditCard,
      color: 'bg-sky-50 text-sky-400',
      perform: () => {
        setActiveTab('transactions');
        setIsCommandPaletteOpen(false);
      }
    },
    {
      id: 'nav-budgets',
      title: 'Go to Budgets & Envelopes',
      subtitle: 'Spending velocity and limit indicators',
      icon: PieChart,
      color: 'bg-mint-50 text-mint-400',
      perform: () => {
        setActiveTab('budgets');
        setIsCommandPaletteOpen(false);
      }
    },
    {
      id: 'nav-goals',
      title: 'Go to Savings Vaults',
      subtitle: 'Track progress towards wealth goals',
      icon: Target,
      color: 'bg-butter-50 text-butter-400',
      perform: () => {
        setActiveTab('goals');
        setIsCommandPaletteOpen(false);
      }
    },
    {
      id: 'nav-analytics',
      title: 'Go to Deep Analytics',
      subtitle: 'Cashflow trends and category heatmaps',
      icon: BarChart2,
      color: 'bg-paper-200 text-ink',
      perform: () => {
        setActiveTab('analytics');
        setIsCommandPaletteOpen(false);
      }
    },
    {
      id: 'curr-usd',
      title: 'Switch Currency to USD ($)',
      subtitle: 'Display all amounts in US Dollars',
      icon: DollarSign,
      color: 'bg-sage-50 text-sage-600',
      perform: () => {
        setCurrency('USD');
        addToast('Currency Changed', 'Display set to USD ($)');
        setIsCommandPaletteOpen(false);
      }
    },
    {
      id: 'curr-eur',
      title: 'Switch Currency to EUR (€)',
      subtitle: 'Display all amounts in Euros',
      icon: DollarSign,
      color: 'bg-sky-50 text-sky-400',
      perform: () => {
        setCurrency('EUR');
        addToast('Currency Changed', 'Display set to EUR (€)');
        setIsCommandPaletteOpen(false);
      }
    },
    {
      id: 'curr-inr',
      title: 'Switch Currency to INR (₹)',
      subtitle: 'Display all amounts in Indian Rupees',
      icon: DollarSign,
      color: 'bg-orange-50 text-orange-500',
      perform: () => {
        setCurrency('INR');
        addToast('Currency Changed', 'Display set to INR (₹)');
        setIsCommandPaletteOpen(false);
      }
    },
    {
      id: 'reset-demo',
      title: 'Reset Demo Financial Data',
      subtitle: 'Restore clean sample transactions & budgets',
      icon: RotateCcw,
      color: 'bg-peach-50 text-peach-500',
      perform: () => {
        resetDemoData();
        setIsCommandPaletteOpen(false);
      }
    }
  ];

  const filtered = actions.filter(a => 
    a.title.toLowerCase().includes(query.toLowerCase()) || 
    a.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isCommandPaletteOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCommandPaletteOpen(false)}
            className="fixed inset-0 bg-ink/20 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`relative w-full max-w-xl rounded-3xl border shadow-floating z-10 overflow-hidden ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-paper-300'}`}
          >
            {/* Search Input Bar */}
            <div className="flex items-center px-4 py-3.5 border-b border-paper-200">
              <Search className="w-5 h-5 text-ink-subtle mr-3 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Type a command or search actions... (e.g. 'Add', 'Goal', 'EUR')"
                className="w-full bg-transparent text-sm text-ink placeholder-ink-subtle focus:outline-none"
                autoFocus
              />
              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-lg bg-paper-200 text-ink-muted border border-paper-300">
                ESC
              </span>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="p-8 text-center text-ink-muted text-sm">
                  No commands found matching "{query}"
                </div>
              ) : (
                filtered.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.id}
                      onClick={action.perform}
                      className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-paper-100 transition-colors text-left group"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-xl ${action.color}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-ink group-hover:text-sage-600 transition-colors">
                            {action.title}
                          </div>
                          <div className="text-xs text-ink-muted">
                            {action.subtitle}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-ink-subtle group-hover:text-sage-600 group-hover:translate-x-0.5 transition-all" />
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2.5 bg-paper-100 border-t border-paper-200 flex items-center justify-between text-[11px] text-ink-muted">
              <span>Use <kbd className="font-mono bg-white px-1.5 py-0.5 rounded border border-paper-300">⌘K</kbd> to open anytime</span>
              <span>Lumina OS v2.4</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
