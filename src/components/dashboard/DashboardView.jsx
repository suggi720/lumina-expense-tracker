import React from 'react';
import { HeroNetWorth } from './HeroNetWorth';
import { StatCard } from './StatCard';
import { FinancialHealthScore } from './FinancialHealthScore';
import { SpendingChart } from './SpendingChart';
import { CategoryDonutChart } from './CategoryDonutChart';
import { WeeklyVelocityChart } from './WeeklyVelocityChart';
import { AIInsightsCard } from './AIInsightsCard';
import { RecentTransactionsWidget } from './RecentTransactionsWidget';
import { UpcomingBillsWidget } from './UpcomingBillsWidget';
import { useFinance } from '../../context/FinanceContext';

export const DashboardView = () => {
  const { user } = useFinance();

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Banner */}
      <HeroNetWorth />

      {/* Top 4 KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Monthly Income"
          amount={user.monthlyIncome}
          iconName="Briefcase"
          color="#5A7A68"
          bg="#F2F6F3"
          trend="+8.5%"
          trendType="up"
          subtitle="Salary & Retainers"
        />
        <StatCard
          title="Monthly Expenses"
          amount={user.monthlyExpenses}
          iconName="ShoppingBag"
          color="#F28C7D"
          bg="#FFF7F5"
          trend="-4.2%"
          trendType="up"
          subtitle="Envelope Budgets"
        />
        <StatCard
          title="Net Monthly Savings"
          amount={user.netSavings}
          iconName="ShieldCheck"
          color="#88B2CC"
          bg="#F4F8FA"
          trend="+15.1%"
          trendType="up"
          subtitle="57.9% Savings Rate"
        />
        <StatCard
          title="Investment Yield"
          amount={12450.80}
          iconName="TrendingUp"
          color="#B69FD9"
          bg="#F8F6FC"
          trend="+4.85% APY"
          trendType="up"
          subtitle="Treasury Vaults"
        />
      </div>

      {/* Main Charts & Health Index Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SpendingChart />
        </div>
        <div>
          <FinancialHealthScore />
        </div>
      </div>

      {/* AI Advisory & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AIInsightsCard />
        </div>
        <div>
          <CategoryDonutChart />
        </div>
      </div>

      {/* Velocity, Recent Activity, and Bills */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <WeeklyVelocityChart />
        <RecentTransactionsWidget />
        <UpcomingBillsWidget />
      </div>
    </div>
  );
};
