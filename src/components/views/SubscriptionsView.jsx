import React from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { Repeat, AlertTriangle, Sparkles } from 'lucide-react';

export const SubscriptionsView = () => {
  const { recurring, currency, toggleRecurring } = useFinance();

  const yearlyTotal = recurring.reduce((sum, item) => sum + item.amount * 12, 0);
  const savingsEstimate = recurring.filter((item) => item.active).reduce((sum, item) => sum + item.amount * 0.35, 0);

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-ink">Subscriptions & Recurring Bills</h2>
            <p className="text-sm text-ink-muted">Inspect commitments, pause renewals, and model cancellation savings.</p>
          </div>
          <Badge variant="peach" size="sm">{recurring.length} active</Badge>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          {recurring.map((item) => (
            <Card key={item.id} className="p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-paper-100 p-2.5">
                    <Repeat className="w-4 h-4 text-sage-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">{item.title}</h3>
                    <p className="text-xs text-ink-muted">{item.frequency} • next {item.nextDate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-semibold text-ink">{formatCurrency(item.amount, currency)}</p>
                    <p className="text-xs text-ink-muted">{item.category}</p>
                  </div>
                  <Button variant={item.active ? 'outline' : 'primary'} size="sm" onClick={() => toggleRecurring(item.id)}>{item.active ? 'Pause' : 'Resume'}</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="space-y-4">
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-4 h-4 text-peach-500" />
              <h3 className="text-lg font-bold text-ink">Trial & Expiry Alerts</h3>
            </div>
            <div className="space-y-3 text-sm text-ink-muted">
              <div className="rounded-2xl bg-paper-50 p-3 border border-paper-200">ChatGPT Plus renews in 4 days</div>
              <div className="rounded-2xl bg-paper-50 p-3 border border-paper-200">Arc Max Pro trial ends next week</div>
              <div className="rounded-2xl bg-paper-50 p-3 border border-paper-200">Spotify Duo has a 20% family plan discount</div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-sage-600" />
              <h3 className="text-lg font-bold text-ink">Cancellation Savings Estimator</h3>
            </div>
            <div className="space-y-3">
              <div className="rounded-2xl bg-sage-50 p-3 border border-sage-200 text-sm text-sage-700">
                Estimated annual savings from trimming underused subscriptions: {formatCurrency(savingsEstimate, currency)}
              </div>
              <div className="text-sm text-ink-muted">Yearly recurring commitment load: {formatCurrency(yearlyTotal, currency)}</div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
