import React from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { CommandPalette } from '../common/CommandPalette';
import { ToastContainer } from '../common/Toast';
import { useFinance } from '../../context/FinanceContext';
import { Drawer } from '../common/Drawer';
import { CreditCard, PieChart, Target, BarChart3, Repeat, Sparkles } from 'lucide-react';

export const Layout = ({ children }) => {
  const { isMobileNavOpen, setIsMobileNavOpen, activeTab, setActiveTab } = useFinance();

  const mobileNavItems = [
    { id: 'dashboard', label: 'Overview', icon: Sparkles },
    { id: 'transactions', label: 'Transactions', icon: CreditCard },
    { id: 'budgets', label: 'Budgets', icon: PieChart },
    { id: 'goals', label: 'Vaults', icon: Target },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'subscriptions', label: 'Subscriptions', icon: Repeat }
  ];

  return (
    <div className="min-h-screen bg-paper-100 flex flex-col md:flex-row font-sans">
      {/* Sidebar Navigation */}
      <Sidebar />
      <Drawer isOpen={isMobileNavOpen} onClose={() => setIsMobileNavOpen(false)} title="Navigate">
        <div className="space-y-3">
          <div className="rounded-2xl border border-paper-200 bg-paper-50 p-3 text-sm text-ink-muted">
            Open the full command center or switch between overview, transactions, budgets, vaults, analytics, and subscriptions.
          </div>
          <div className="space-y-2">
            {mobileNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileNavOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-2xl border px-3 py-3 text-left text-sm transition-all ${isActive ? 'border-sage-300 bg-sage-50 text-sage-700' : 'border-paper-300 bg-white text-ink-muted hover:text-ink'}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Drawer>

      {/* Main Content Area */}
      <div className="flex-1 md:pl-72 flex flex-col transition-all duration-300 min-w-0">
        <Navbar />
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto space-y-8">
          {children}
        </main>
      </div>

      {/* Floating Utilities */}
      <CommandPalette />
      <ToastContainer />
    </div>
  );
};
