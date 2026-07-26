import React from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { formatCurrency } from '../../utils/formatters';
import { useFinance } from '../../context/FinanceContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { BarChart3, TrendingUp, DollarSign } from 'lucide-react';

export const AnalyticsView = () => {
  const { cashflowData, currency } = useFinance();

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-extrabold text-ink font-display tracking-tight">Deep Analytics & Intelligence</h2>
        <p className="text-xs text-ink-muted mt-0.5">Comparative financial velocity & cashflow heatmaps</p>
      </div>

      {/* Main Income vs Expense Bar Chart */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-sage-50 text-sage-600 border border-sage-200">
              <BarChart3 className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-ink font-display">Comparative Income vs Expense Trajectory</h3>
          </div>
          <Badge variant="sage" size="md">Feb - Jul 2026</Badge>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cashflowData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EBE8E1" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#5C6470', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5C6470', fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip
                formatter={(val) => [formatCurrency(val, currency)]}
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '16px',
                  border: '1px solid #EBE8E1',
                  boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)',
                  fontSize: '12px'
                }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} />
              <Bar dataKey="income" name="Monthly Income" fill="#5A7A68" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expense" name="Monthly Expense" fill="#F28C7D" radius={[6, 6, 0, 0]} />
              <Bar dataKey="savings" name="Net Savings" fill="#88B2CC" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};
