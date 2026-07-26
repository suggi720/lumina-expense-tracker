import React from 'react';
import { Card } from '../common/Card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { Zap } from 'lucide-react';

export const WeeklyVelocityChart = () => {
  const { velocityData, currency } = useFinance();

  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-xl bg-butter-50 text-butter-400 border border-butter-200">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-ink font-display">Daily Spend Velocity</h3>
            <p className="text-xs text-ink-muted">Weekly run-rate vs $140/day limit</p>
          </div>
        </div>

        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={velocityData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="velocityGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5A7A68" stopOpacity={0.95} />
                  <stop offset="100%" stopColor="#88B2CC" stopOpacity={0.8} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#5C6470', fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5C6470', fontSize: 11 }} />
              <Tooltip
                formatter={(val) => [formatCurrency(val, currency), 'Daily Spend']}
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '16px',
                  border: '1px solid #EBE8E1',
                  boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)',
                  fontSize: '12px'
                }}
              />
              <ReferenceLine y={140} stroke="#E9C46A" strokeDasharray="3 3" label={{ value: 'Target $140/day', fill: '#D2A745', fontSize: 10, position: 'top' }} />
              <Bar dataKey="amount" radius={[10, 10, 0, 0]}>
                {velocityData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.amount > entry.limit ? '#F28C7D' : 'url(#velocityGradient)'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="pt-3 border-t border-paper-200 text-xs text-ink-muted flex items-center justify-between">
        <span>Sat was highest ($320)</span>
        <span className="font-semibold text-sage-600">Weekly Avg: $154/day</span>
      </div>
    </Card>
  );
};
