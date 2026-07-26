import React from 'react';
import { Card } from '../common/Card';
import { CategoryIcon } from '../common/CategoryIcon';
import { Badge } from '../common/Badge';
import { formatCurrency, formatRelativeTime } from '../../utils/formatters';
import { useFinance } from '../../context/FinanceContext';
import { ArrowRight, Receipt } from 'lucide-react';

export const RecentTransactionsWidget = () => {
  const { transactions, categories, currency, setActiveTab } = useFinance();

  const recent = transactions.slice(0, 5);

  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-sky-50 text-sky-400 border border-sky-200">
              <Receipt className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-ink font-display">Recent Activity</h3>
              <p className="text-xs text-ink-muted">Latest ledger postings</p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('transactions')}
            className="text-xs font-semibold text-sage-600 hover:text-sage-700 flex items-center gap-1 group"
          >
            View All OS <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="space-y-3">
          {recent.map((tx) => {
            const catObj = categories.find(c => c.id === tx.category) || {};
            return (
              <div key={tx.id} className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-paper-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl" style={{ backgroundColor: catObj.bg || '#F2F6F3' }}>
                    <CategoryIcon name={catObj.icon || 'CircleDollarSign'} color={catObj.color || '#5A7A68'} className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-ink truncate max-w-[140px] sm:max-w-[200px]">{tx.title}</p>
                    <p className="text-[11px] text-ink-muted">{formatRelativeTime(tx.date)} • {tx.paymentMethod}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className={`text-xs font-bold num-font ${tx.type === 'expense' ? 'text-ink' : 'text-sage-600'}`}>
                    {tx.type === 'expense' ? '-' : '+'}{formatCurrency(tx.amount, currency)}
                  </p>
                  <span className="text-[10px] text-ink-subtle uppercase font-semibold">{catObj.name || tx.category}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
};
