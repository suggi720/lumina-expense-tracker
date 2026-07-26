import React from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { useFinance } from '../../context/FinanceContext';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export const UpcomingBillsWidget = () => {
  const { recurring, currency, setActiveTab } = useFinance();

  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-lavender-50 text-lavender-400 border border-lavender-200">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-ink font-display">Upcoming Bills</h3>
              <p className="text-xs text-ink-muted">Auto-pay & subscriptions due</p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('subscriptions')}
            className="text-xs font-semibold text-sage-600 hover:text-sage-700 flex items-center gap-1 group"
          >
            Manage <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="space-y-3">
          {recurring.slice(0, 3).map((item) => (
            <div key={item.id} className="flex items-center justify-between p-2.5 rounded-2xl bg-paper-50 border border-paper-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl flex items-center justify-center text-white font-bold text-xs shadow-soft-sm" style={{ backgroundColor: item.color }}>
                  {item.title.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-ink">{item.title}</h4>
                  <p className="text-[11px] text-ink-muted flex items-center gap-1">
                    <Clock className="w-3 h-3 text-ink-subtle" /> Due {formatDate(item.nextDate)}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold font-mono text-ink">{formatCurrency(item.amount, currency)}</span>
                <p className="text-[10px] text-ink-subtle">{item.frequency}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
