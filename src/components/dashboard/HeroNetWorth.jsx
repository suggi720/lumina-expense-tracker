import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ArrowUpRight, ShieldCheck, Wallet, Sparkles } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { AnimatedCounter } from '../common/AnimatedCounter';
import { Button } from '../common/Button';

export const HeroNetWorth = () => {
  const { user, currency, setIsAddTxOpen, setIsAddGoalOpen } = useFinance();
  const [period, setPeriod] = useState('month');

  return (
    <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-sage-500 via-sage-600 to-sage-700 text-white p-8 md:p-10 shadow-soft-lg border border-sage-400/30">
      {/* Decorative Soft Glowing Circles */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-sage-300/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          {/* Badge & Period Switcher */}
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold text-white border border-white/20">
              <ShieldCheck className="w-3.5 h-3.5 text-mint-200" /> Net Wealth Portfolio
            </span>
            <div className="flex items-center bg-black/20 p-0.5 rounded-xl text-xs font-medium border border-white/10">
              <button
                onClick={() => setPeriod('month')}
                className={`px-3 py-1 rounded-lg transition-all ${period === 'month' ? 'bg-white text-sage-700 shadow-sm font-semibold' : 'text-white/80 hover:text-white'}`}
              >
                This Month
              </button>
              <button
                onClick={() => setPeriod('ytd')}
                className={`px-3 py-1 rounded-lg transition-all ${period === 'ytd' ? 'bg-white text-sage-700 shadow-sm font-semibold' : 'text-white/80 hover:text-white'}`}
              >
                YTD
              </button>
            </div>
          </div>

          {/* Big Amount */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight font-display mb-2">
            {formatCurrency(user.netWorth, currency)}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-sage-100 font-medium">
            <span className="inline-flex items-center gap-1 text-mint-200 bg-white/10 px-2.5 py-1 rounded-full border border-white/15">
              <TrendingUp className="w-4 h-4" /> +12.4% stronger pace
            </span>
            <span>Monthly Cashflow: <strong className="text-white">{formatCurrency(user.netSavings, currency)}</strong></span>
          </div>
        </div>

        {/* Quick Deposit / Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="secondary"
            size="lg"
            icon={Wallet}
            onClick={() => setIsAddTxOpen(true)}
            className="bg-white text-sage-700 hover:bg-sage-50 font-semibold shadow-soft-md"
          >
            Record Entry
          </Button>
          <button
            onClick={() => setIsAddGoalOpen(true)}
            className="px-5 py-3.5 rounded-3xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm border border-white/20 backdrop-blur-md transition-all flex items-center gap-2 group"
          >
            <span>Goal Deposit</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
