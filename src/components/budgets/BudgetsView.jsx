import React, { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { CategoryIcon } from '../common/CategoryIcon';
import { formatCurrency } from '../../utils/formatters';
import { useFinance } from '../../context/FinanceContext';
import { PieChart, Plus, AlertCircle, Edit3, CheckCircle2 } from 'lucide-react';

export const BudgetsView = () => {
  const { budgets, updateBudgetLimit, currency, addToast } = useFinance();
  const [editingBudget, setEditingBudget] = useState(null);
  const [newLimit, setNewLimit] = useState('');

  const totalAllocated = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const overallPercent = ((totalSpent / (totalAllocated || 1)) * 100).toFixed(0);

  const handleOpenEdit = (b) => {
    setEditingBudget(b);
    setNewLimit(b.limit.toString());
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingBudget || !newLimit) return;
    updateBudgetLimit(editingBudget.id, newLimit);
    setEditingBudget(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-ink font-display tracking-tight">Budgets & Envelopes</h2>
          <p className="text-xs text-ink-muted mt-0.5">Category spending limits & velocity discipline</p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="sage" size="lg">Overall Budget Usage: {overallPercent}%</Badge>
        </div>
      </div>

      {/* Envelope Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.map((b) => {
          const percent = Math.min(100, Math.round((b.spent / b.limit) * 100));
          const isOver = b.spent > b.limit;
          const isWarning = percent >= 85 && !isOver;

          return (
            <Card key={b.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl" style={{ backgroundColor: b.bg }}>
                      <CategoryIcon name={b.icon} color={b.color} className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-ink">{b.categoryName}</h3>
                      <p className="text-[11px] text-ink-muted">Monthly Envelope</p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleOpenEdit(b)}
                    className="p-2 rounded-xl text-ink-subtle hover:text-ink hover:bg-paper-100 transition-colors"
                    title="Edit Envelope Limit"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2 my-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-ink-muted">Spent: <strong className="text-ink num-font">{formatCurrency(b.spent, currency)}</strong></span>
                    <span className="text-ink-muted">Target: <strong className="text-ink num-font">{formatCurrency(b.limit, currency)}</strong></span>
                  </div>

                  <div className="w-full bg-paper-200 rounded-full h-3 overflow-hidden p-0.5 border border-paper-300">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isOver ? 'bg-peach-500' : isWarning ? 'bg-butter-400' : 'bg-sage-500'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-paper-200 flex items-center justify-between text-xs">
                {isOver ? (
                  <span className="text-peach-500 font-semibold flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> Exceeded by {formatCurrency(b.spent - b.limit, currency)}
                  </span>
                ) : isWarning ? (
                  <span className="text-butter-400 font-semibold flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> 85% limit reached
                  </span>
                ) : (
                  <span className="text-sage-600 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {formatCurrency(b.limit - b.spent, currency)} remaining
                  </span>
                )}

                <span className="font-mono text-ink-muted font-bold">{percent}%</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Edit Budget Modal */}
      {editingBudget && (
        <Modal
          isOpen={!!editingBudget}
          onClose={() => setEditingBudget(null)}
          title={`Edit ${editingBudget.categoryName} Budget`}
        >
          <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
            <div>
              <label className="block text-ink-muted font-medium mb-1">New Monthly Limit</label>
              <input
                type="number"
                required
                value={newLimit}
                onChange={(e) => setNewLimit(e.target.value)}
                className="w-full px-4 py-3 bg-paper-50 rounded-2xl border border-paper-300 text-lg font-bold text-ink num-font focus:outline-none focus:ring-2 focus:ring-sage-400"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-3">
              <Button type="button" variant="ghost" onClick={() => setEditingBudget(null)}>Cancel</Button>
              <Button type="submit" variant="primary">Save Envelope Limit</Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
