import React from 'react';
import { motion } from 'framer-motion';
import { HeroNetWorth } from '../dashboard/HeroNetWorth';
import { StatCard } from '../dashboard/StatCard';
import { FinancialHealthScore } from '../dashboard/FinancialHealthScore';
import { SpendingChart } from '../dashboard/SpendingChart';
import { CategoryDonutChart } from '../dashboard/CategoryDonutChart';
import { WeeklyVelocityChart } from '../dashboard/WeeklyVelocityChart';
import { AIInsightsCard } from '../dashboard/AIInsightsCard';
import { RecentTransactionsWidget } from '../dashboard/RecentTransactionsWidget';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { CalendarClock, ArrowUpRight, Sparkles } from 'lucide-react';

const UpcomingBillsCard = () => {
  const { recurring, currency } = useFinance();

  return (
    <Card className="h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-ink">Upcoming Bills</h3>
          <p className="text-xs text-ink-muted">Smart reminders for this week</p>
        </div>
        <Badge variant="butter" size="sm">4 due</Badge>
      </div>
      <div className="space-y-3">
        {recurring.slice(0, 4).map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-2xl bg-paper-50 p-3 border border-paper-200">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-white border border-paper-300">
                <CalendarClock className="w-4 h-4 text-sage-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">{item.title}</p>
                <p className="text-[11px] text-ink-muted">{item.nextDate}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-ink num-font">{formatCurrency(item.amount, currency)}</p>
              <p className="text-[11px] text-ink-muted">{item.frequency}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export const DashboardView = () => {
  const { user, currency, budgets, recurring } = useFinance();

  const totalBudgeted = budgets.reduce((sum, item) => sum + item.limit, 0);
  const totalCommitted = recurring.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <HeroNetWorth />
        <AIInsightsCard />
      </motion.div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Monthly Income" amount={user.monthlyIncome} iconName="Briefcase" color="#5A7A68" bg="#F2F6F3" trend="+$480" trendType="up" subtitle="vs last month" />
        <StatCard title="Monthly Expenses" amount={user.monthlyExpenses} iconName="Wallet" color="#F28C7D" bg="#FFF7F5" trend="-3.2%" trendType="down" subtitle="operating burn" />
        <StatCard title="Net Savings" amount={user.netSavings} iconName="TrendingUp" color="#88B2CC" bg="#F4F8FA" trend="12.4%" trendType="up" subtitle="auto-saved" />
        <StatCard title="Envelope Budget" amount={totalBudgeted} iconName="PieChart" color="#85C8A6" bg="#F2FAF5" trend="$1.2k" trendType="up" subtitle="planned spend" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <SpendingChart />
          <div className="grid gap-6 lg:grid-cols-2">
            <CategoryDonutChart />
            <WeeklyVelocityChart />
          </div>
        </div>
        <div className="space-y-6">
          <FinancialHealthScore />
          <UpcomingBillsCard />
          <RecentTransactionsWidget />
        </div>
      </div>

      <Card className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-sage-600" />
            <h3 className="text-base font-bold text-ink">Wealth pacing is on track</h3>
          </div>
          <p className="text-sm text-ink-muted">You are allocating {formatCurrency(totalCommitted, currency)} monthly to recurring commitments while still holding {formatCurrency(user.netWorth - totalCommitted, currency)} in flexible liquid wealth.</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-2xl border border-sage-200 bg-sage-50 px-3 py-2 text-sm font-semibold text-sage-700">
          <ArrowUpRight className="w-4 h-4" /> +$1,280 runway buffer
        </div>
      </Card>
    </div>
  );
};
