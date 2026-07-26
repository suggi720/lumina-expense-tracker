import React, { useRef, useState } from 'react';
import {
  Search,
  Bell,
  Plus,
  Command,
  Sparkles,
  Calendar as CalendarIcon,
  CheckCircle2,
  Menu,
  Download,
  Upload
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { getTimeGreeting } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

export const Navbar = () => {
  const {
    user,
    setIsCommandPaletteOpen,
    setIsAddTxOpen,
    insights,
    setIsMobileNavOpen,
    exportData,
    importData
  } = useFinance();

  const [showNotifications, setShowNotifications] = useState(false);
  const fileInputRef = useRef(null);

  const todayStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  const handleImportFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => importData(reader.result);
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <header className="sticky top-0 z-30 bg-paper-100/90 backdrop-blur-md border-b border-paper-300/80 px-6 py-4 transition-all">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 max-w-7xl mx-auto">
        {/* Left: Dynamic Time Greeting & Date */}
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-sage-600 bg-sage-50 px-2.5 py-0.5 rounded-full border border-sage-200 inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> {todayStr}
            </span>
            <span className="text-xs text-ink-muted hidden sm:inline">•</span>
            <span className="text-xs text-ink-muted hidden sm:inline">Financial Health Score: <strong>{user.healthScore}/100</strong></span>
          </div>
          <h2 className="text-2xl font-extrabold text-ink tracking-tight mt-1 font-display">
            {getTimeGreeting()}, {user.name.split(' ')[0]} 👋
          </h2>
        </div>

        {/* Right Actions Bar */}
        <div className="flex items-center gap-3">
          <button onClick={() => setIsMobileNavOpen(true)} className="md:hidden p-2.5 rounded-2xl border border-paper-300 bg-white text-ink-muted">
            <Menu className="w-4 h-4" />
          </button>

          <button onClick={exportData} className="hidden sm:flex items-center gap-2 rounded-2xl border border-paper-300 bg-white px-3 py-2 text-sm text-ink-muted hover:text-ink transition-colors">
            <Download className="w-4 h-4" /> Export
          </button>

          <button onClick={() => fileInputRef.current?.click()} className="hidden sm:flex items-center gap-2 rounded-2xl border border-paper-300 bg-white px-3 py-2 text-sm text-ink-muted hover:text-ink transition-colors">
            <Upload className="w-4 h-4" /> Import
          </button>
          <input ref={fileInputRef} type="file" accept="application/json" className="hidden" onChange={handleImportFile} />
          {/* Quick Search Button */}
          <button
            onClick={() => setIsCommandPaletteOpen(true)}
            className="flex items-center gap-3 bg-white hover:bg-paper-50 text-ink-muted px-4 py-2.5 rounded-2xl border border-paper-300 shadow-soft-sm transition-all text-xs"
          >
            <Search className="w-4 h-4 text-ink-subtle" />
            <span className="hidden sm:inline">Search transactions, goals, budgets...</span>
            <span className="sm:hidden">Search...</span>
            <kbd className="font-mono text-[10px] bg-paper-100 px-1.5 py-0.5 rounded border border-paper-300">⌘K</kbd>
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2.5 bg-white hover:bg-paper-50 rounded-2xl border border-paper-300 text-ink-muted hover:text-ink shadow-soft-sm transition-all relative"
              title="Notifications & Alerts"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-peach-400 animate-pulse" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 bg-white rounded-3xl border border-paper-300 shadow-floating p-4 z-50">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-paper-200">
                  <h4 className="text-xs font-bold text-ink">Smart Notifications</h4>
                  <Badge variant="sage" size="sm">{insights.length} Insights</Badge>
                </div>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {insights.map((ins) => (
                    <div key={ins.id} className="p-2.5 rounded-2xl bg-paper-50 border border-paper-200">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-ink">
                        <span>{ins.badge}</span>
                        <span className="text-sage-600 font-mono">{ins.impact}</span>
                      </div>
                      <p className="text-xs text-ink-muted mt-1 leading-snug">{ins.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Add Expense Primary Action */}
          <Button
            variant="primary"
            size="md"
            icon={Plus}
            onClick={() => setIsAddTxOpen(true)}
            className="shadow-soft-sm hover:shadow-soft-md"
          >
            <span className="hidden sm:inline">Quick Add</span>
          </Button>
        </div>
      </div>
    </header>
  );
};
