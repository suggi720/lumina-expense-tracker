import React from 'react';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import { Layout } from './components/layout/Layout';
import { DashboardView } from './components/dashboard/DashboardView';
import { TransactionsView } from './components/transactions/TransactionsView';
import { BudgetsView } from './components/budgets/BudgetsView';
import { GoalsView } from './components/goals/GoalsView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { SubscriptionsView } from './components/subscriptions/SubscriptionsView';
import { AddTransactionModal } from './components/transactions/AddTransactionModal';

const AppContent = () => {
  const { activeTab } = useFinance();

  return (
    <Layout>
      {activeTab === 'dashboard' && <DashboardView />}
      {activeTab === 'transactions' && <TransactionsView />}
      {activeTab === 'budgets' && <BudgetsView />}
      {activeTab === 'goals' && <GoalsView />}
      {activeTab === 'analytics' && <AnalyticsView />}
      {activeTab === 'subscriptions' && <SubscriptionsView />}
      
      {/* Global Modals */}
      <AddTransactionModal />
    </Layout>
  );
};

export default function App() {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  );
}
