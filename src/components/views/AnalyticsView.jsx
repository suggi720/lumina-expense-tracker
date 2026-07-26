import React from 'react';
import { Card } from '../common/Card';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { BarChart3, TrendingUp, Flame } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid, LineChart, Line } from 'recharts';

const heatmapData = [
  { label: 'Housing', value: 82 },
  { label: 'Dining', value: 54 },
  { label: 'Shopping', value: 91 },
  { label: 'Transport', value: 39 },
  { label: 'Entertainment', value: 44 },
  { label: 'Wellness', value: 46 },
];

export const AnalyticsView = () => {
  const { cashflowData, currency, budgets } = useFinance();

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex items-center gap-2">
          <div className="rounded-2xl bg-sage-50 p-2 text-sage-600">
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ink">Analytics & Deep Insights</h2>
            <p className="text-sm text-ink-muted">Income vs expense cadence, category intensity, and spending momentum.</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-sage-600" />
            <h3 className="text-lg font-bold text-ink">Income vs Expense</h3>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashflowData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EBE8E1" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#5C6470', fontSize: 12 }} />
                <YAxis tick={{ fill: '#5C6470', fontSize: 12 }} />
                <Tooltip formatter={(value) => [formatCurrency(value, currency), '']} />
                <Bar dataKey="income" radius={[8, 8, 0, 0]} fill="#5A7A68" />
                <Bar dataKey="expense" radius={[8, 8, 0, 0]} fill="#F28C7D" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Flame className="w-4 h-4 text-peach-500" />
            <h3 className="text-lg font-bold text-ink">Category Heatmap</h3>
          </div>
          <div className="space-y-3">
            {heatmapData.map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-ink-muted">{item.label}</span>
                  <span className="font-semibold text-ink">{item.value}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-paper-200 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${item.value}%`, backgroundColor: item.value > 70 ? '#F28C7D' : '#5A7A68' }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-sky-400" />
          <h3 className="text-lg font-bold text-ink">Spending Trends</h3>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={cashflowData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EBE8E1" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#5C6470', fontSize: 12 }} />
              <YAxis tick={{ fill: '#5C6470', fontSize: 12 }} />
              <Tooltip formatter={(value) => [formatCurrency(value, currency), '']} />
              <Line type="monotone" dataKey="savings" stroke="#88B2CC" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};
