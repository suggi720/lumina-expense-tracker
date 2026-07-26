import React from 'react';
import { Card } from '../common/Card';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { PieChart as PieIcon } from 'lucide-react';

export const CategoryDonutChart = () => {
  const { budgets, currency } = useFinance();

  const data = budgets.map(b => ({
    name: b.categoryName,
    value: b.spent,
    color: b.color
  }));

  const totalSpent = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-xl bg-peach-50 text-peach-500 border border-peach-200">
            <PieIcon className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-ink font-display">Expense Allocation</h3>
            <p className="text-xs text-ink-muted">Category breakdown this month</p>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="h-48 w-full relative flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={58}
                outerRadius={84}
                paddingAngle={4}
                dataKey="value"
                stroke="#FFFFFF"
                strokeWidth={2}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [formatCurrency(value, currency), 'Spent']}
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '16px',
                  border: '1px solid #EBE8E1',
                  boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)',
                  fontSize: '12px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="text-[10px] text-ink-muted uppercase tracking-wider font-semibold">Total</span>
            <span className="text-base font-extrabold text-ink num-font">{formatCurrency(totalSpent, currency)}</span>
          </div>
        </div>
      </div>

      {/* Legend list */}
      <div className="space-y-2 pt-3 border-t border-paper-200">
        {data.slice(0, 4).map((item, idx) => {
          const percent = ((item.value / (totalSpent || 1)) * 100).toFixed(0);
          return (
            <div key={idx} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-ink-muted truncate max-w-[120px]">{item.name}</span>
              </div>
              <span className="font-semibold text-ink font-mono">{percent}%</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
