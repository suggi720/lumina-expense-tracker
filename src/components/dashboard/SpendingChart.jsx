import React, { useState } from 'react';
import { Card } from '../common/Card';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { TrendingUp, BarChart2 } from 'lucide-react';

const CustomTooltip = ({ active, payload, label, currency }) => {
  if (active && payload && payload.length) {
    const incomeItem = payload.find((item) => item.dataKey === 'income');
    const expenseItem = payload.find((item) => item.dataKey === 'expense');
    const incomeValue = incomeItem?.value || 0;
    const expenseValue = expenseItem?.value || 0;

    return (
      <div className="bg-white/95 backdrop-blur-md border border-paper-300 p-3 rounded-2xl shadow-floating text-xs">
        <p className="font-bold text-ink mb-1">{label} Cashflow Overview</p>
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-4 text-sage-700 font-semibold">
            <span>Income:</span>
            <span>{formatCurrency(incomeValue, currency)}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-peach-500 font-semibold">
            <span>Expenses:</span>
            <span>{formatCurrency(expenseValue, currency)}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-sky-400 font-semibold pt-1 border-t border-paper-200">
            <span>Net Savings:</span>
            <span>{formatCurrency(incomeValue - expenseValue, currency)}</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export const SpendingChart = () => {
  const { cashflowData, currency } = useFinance();
  const [viewType, setViewType] = useState('both'); // both | income | expense

  return (
    <Card className="flex flex-col justify-between">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-sage-50 text-sage-600 border border-sage-200">
              <BarChart2 className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-bold text-ink font-display">Cashflow & Spending Dynamics</h3>
          </div>
          <p className="text-xs text-ink-muted mt-0.5">Monthly trajectory comparison (Feb - Jul 2026)</p>
        </div>

        {/* Legend / View Toggle */}
        <div className="flex items-center gap-2 bg-paper-100 p-1 rounded-2xl border border-paper-300 text-xs">
          <button
            onClick={() => setViewType('both')}
            className={`px-3 py-1 rounded-xl transition-all ${viewType === 'both' ? 'bg-white text-ink shadow-soft-sm font-semibold' : 'text-ink-muted'}`}
          >
            All Flows
          </button>
          <button
            onClick={() => setViewType('income')}
            className={`px-3 py-1 rounded-xl transition-all ${viewType === 'income' ? 'bg-sage-500 text-white shadow-soft-sm font-semibold' : 'text-ink-muted'}`}
          >
            Income
          </button>
          <button
            onClick={() => setViewType('expense')}
            className={`px-3 py-1 rounded-xl transition-all ${viewType === 'expense' ? 'bg-peach-500 text-white shadow-soft-sm font-semibold' : 'text-ink-muted'}`}
          >
            Expenses
          </button>
        </div>
      </div>

      {/* Chart Area */}
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={cashflowData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#5A7A68" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#5A7A68" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F28C7D" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#F28C7D" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#EBE8E1" vertical={false} />
            <XAxis 
              dataKey="month" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#5C6470', fontSize: 12 }} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#5C6470', fontSize: 12 }} 
              tickFormatter={(v) => `$${v / 1000}k`} 
            />
            <Tooltip content={<CustomTooltip currency={currency} />} />
            
            {(viewType === 'both' || viewType === 'income') && (
              <Area
                type="monotone"
                dataKey="income"
                stroke="#5A7A68"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#incomeGradient)"
                activeDot={{ r: 5, strokeWidth: 0, fill: '#5A7A68' }}
              />
            )}

            {(viewType === 'both' || viewType === 'expense') && (
              <Area
                type="monotone"
                dataKey="expense"
                stroke="#F28C7D"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#expenseGradient)"
                activeDot={{ r: 5, strokeWidth: 0, fill: '#F28C7D' }}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
