import React from 'react';
import { Card } from '../common/Card';
import { CategoryIcon } from '../common/CategoryIcon';
import { formatCurrency } from '../../utils/formatters';
import { useFinance } from '../../context/FinanceContext';
import { TrendingUp, TrendingDown } from 'lucide-react';

export const StatCard = ({ title, amount, iconName, color, bg, trend, trendType = 'up', subtitle }) => {
  const { currency } = useFinance();

  return (
    <Card className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-ink-muted uppercase tracking-wider">{title}</span>
          <div className="p-2.5 rounded-2xl" style={{ backgroundColor: bg }}>
            <CategoryIcon name={iconName} color={color} className="w-5 h-5" />
          </div>
        </div>

        <h3 className="text-2xl md:text-3xl font-extrabold text-ink font-display tracking-tight">
          {formatCurrency(amount, currency)}
        </h3>
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-paper-200 text-xs">
        <span className="text-ink-subtle">{subtitle}</span>
        {trend && (
          <span className={`inline-flex items-center gap-1 font-semibold ${trendType === 'up' ? 'text-sage-600' : 'text-peach-500'}`}>
            {trendType === 'up' ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            {trend}
          </span>
        )}
      </div>
    </Card>
  );
};
