import React from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { useFinance } from '../../context/FinanceContext';
import { Repeat, Calendar, CheckCircle2, PauseCircle, Sparkles } from 'lucide-react';

export const SubscriptionsView = () => {
  const { recurring, toggleRecurring, currency } = useFinance();

  const totalMonthly = recurring
    .filter(r => r.active)
    .reduce((sum, r) => sum + r.amount, 0);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-ink font-display tracking-tight">Recurring & Subscriptions</h2>
          <p className="text-xs text-ink-muted mt-0.5">Automated billing cycles & subscription optimizations</p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="sage" size="lg">Monthly Commitment: {formatCurrency(totalMonthly, currency)}</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recurring.map((item) => (
          <Card key={item.id} className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white font-bold text-sm shadow-soft-sm" style={{ backgroundColor: item.color }}>
                    {item.title.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                    <p className="text-[11px] text-ink-muted">{item.category}</p>
                  </div>
                </div>

                <Badge variant={item.active ? 'sage' : 'default'} size="sm">
                  {item.active ? 'Active' : 'Paused'}
                </Badge>
              </div>

              <div className="my-4 p-3 rounded-2xl bg-paper-50 border border-paper-200 flex items-center justify-between">
                <span className="text-xs text-ink-muted">Renewal Amount:</span>
                <span className="text-sm font-bold font-mono text-ink">{formatCurrency(item.amount, currency)}/{item.frequency === 'Monthly' ? 'mo' : 'yr'}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-paper-200 flex items-center justify-between text-xs">
              <span className="text-ink-muted flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-ink-subtle" /> Next: {formatDate(item.nextDate)}
              </span>

              <button
                onClick={() => toggleRecurring(item.id)}
                className={`font-semibold px-3 py-1 rounded-xl transition-all ${
                  item.active ? 'text-peach-500 hover:bg-peach-50' : 'text-sage-600 hover:bg-sage-50'
                }`}
              >
                {item.active ? 'Pause Sub' : 'Reactivate'}
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
