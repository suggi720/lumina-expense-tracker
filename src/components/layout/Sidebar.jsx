import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  CreditCard, 
  PieChart, 
  Target, 
  BarChart3, 
  Repeat, 
  Command, 
  Plus
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

export const Sidebar = () => {
  const {
    activeTab,
    setActiveTab,
    user,
    currency,
    setCurrency,
    addToast,
    setIsCommandPaletteOpen,
    setIsAddTxOpen,
    budgets,
    goals
  } = useFinance();

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: Sparkles, badge: null },
    { id: 'transactions', label: 'Transactions OS', icon: CreditCard, badge: 'Live' },
    { id: 'budgets', label: 'Budgets & Envelopes', icon: PieChart, badge: budgets.length },
    { id: 'goals', label: 'Savings Vaults', icon: Target, badge: goals.length },
    { id: 'analytics', label: 'Deep Analytics', icon: BarChart3, badge: null },
    { id: 'subscriptions', label: 'Recurring & Subscriptions', icon: Repeat, badge: '5 Active' }
  ];

  return (
    <motion.aside
      initial={{ width: 288 }}
      animate={{ width: 288 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="hidden md:flex fixed left-0 top-0 bottom-0 z-40 w-72 bg-slate-950 border-r border-slate-800 flex-col justify-between p-5 select-none shadow-[0_0_50px_-20px_rgba(15,23,42,0.75)]"
    >
      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-3xl flex items-center justify-center bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 text-white text-lg font-semibold shadow-[0_20px_40px_-24px_rgba(15,23,42,0.9)]">
            L
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-slate-100">Lumina Finance</h1>
            <p className="text-[10px] uppercase tracking-[0.28em] text-slate-400">Finance OS</p>
          </div>
        </div>

        <button
          onClick={() => setIsAddTxOpen(true)}
          className="w-full mb-6 rounded-3xl bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 hover:from-slate-600 hover:to-slate-800 text-white font-semibold py-3 flex items-center justify-center gap-2 transition-all shadow-[0_20px_50px_-30px_rgba(15,23,42,0.85)] border border-slate-700"
        >
          <Plus className="w-4 h-4" />
          Add Transaction
        </button>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between gap-3 rounded-[26px] px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-slate-900 text-slate-100 shadow-[0_16px_30px_-18px_rgba(15,23,42,0.9)] border border-slate-800'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/70 border border-transparent hover:border-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[11px] rounded-full px-2.5 py-1 font-semibold ${
                    isActive ? 'bg-slate-800 text-slate-200' : 'bg-slate-800/80 text-slate-400'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-4">
        <div className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-4 text-slate-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold">Currency</span>
            <span className="text-xs text-slate-400">{currency}</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['USD', 'EUR', 'INR'].map((code) => (
              <button
                key={code}
                onClick={() => {
                  setCurrency(code);
                  addToast('Currency Updated', `Now displaying values in ${code}`);
                }}
                className={`rounded-2xl py-2 text-xs font-semibold transition ${currency === code ? 'bg-sky-500 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'}`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => setIsCommandPaletteOpen(true)}
          className="w-full rounded-[28px] border border-slate-800 bg-slate-900/80 px-4 py-3 text-left text-sm font-semibold text-slate-100 hover:bg-slate-900 transition"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2">
              <Command className="w-4 h-4 text-cyan-300" />
              Command Palette
            </span>
            <kbd className="rounded-xl border border-slate-800 bg-slate-950 px-2 py-1 text-[11px] font-mono text-slate-400">⌘K</kbd>
          </div>
        </button>

        <div className="rounded-4xl border border-slate-800 bg-slate-900/80 p-4 flex items-center gap-3 shadow-[0_20px_40px_-30px_rgba(15,23,42,0.9)]">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-12 h-12 rounded-2xl object-cover border border-slate-800"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-100 truncate">{user.name}</p>
            <p className="text-xs text-slate-400 truncate">{user.email}</p>
          </div>
        </div>
      </div>
    </motion.aside>
  );
};
