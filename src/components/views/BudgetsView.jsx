import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { Plus, TrendingUp, Gauge, PieChart as PieIcon } from 'lucide-react';

export const BudgetsView = () => {
  const { budgets, currency, setIsAddBudgetOpen, isAddBudgetOpen, setIsAddBudgetOpen: closeModal, updateBudgetLimit, addToast } = useFinance();
  const [draftLimit, setDraftLimit] = useState('');
  const [activeBudgetId, setActiveBudgetId] = useState(budgets[0]?.id || null);

  const selectedBudget = budgets.find((b) => b.id === activeBudgetId) || budgets[0];

  const handleSave = () => {
    if (!selectedBudget || !draftLimit) return;
    updateBudgetLimit(selectedBudget.id, draftLimit);
    setDraftLimit('');
    closeModal(false);
    addToast('Budget Updated', 'Envelope limit saved successfully');
  };

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-ink">Budgets & Envelopes</h2>
            <p className="text-sm text-ink-muted">Track monthly reserves, pacing, and expansion opportunities.</p>
          </div>
          <Button variant="primary" icon={Plus} onClick={() => setIsAddBudgetOpen(true)}>Create Budget</Button>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          {budgets.map((budget) => {
            const progress = Math.min(100, Math.round((budget.spent / budget.limit) * 100));
            const over = budget.spent > budget.limit;
            return (
              <motion.div key={budget.id} whileHover={{ y: -2 }} className="rounded-3xl border border-paper-300 bg-white p-4 shadow-soft-sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl p-2.5" style={{ backgroundColor: budget.bg }}>
                      <PieIcon className="w-4 h-4" style={{ color: budget.color }} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-ink">{budget.categoryName}</h3>
                      <p className="text-xs text-ink-muted">{formatCurrency(budget.spent, currency)} of {formatCurrency(budget.limit, currency)} used</p>
                    </div>
                  </div>
                  <Badge variant={over ? 'peach' : 'sage'} size="sm">{progress}%</Badge>
                </div>
                <div className="mt-4 h-2.5 rounded-full bg-paper-200 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${progress}%`, backgroundColor: budget.color }} />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-ink-muted">
                  <span>Velocity: {progress > 80 ? 'Accelerating' : 'Healthy'}</span>
                  <button onClick={() => { setActiveBudgetId(budget.id); setDraftLimit(budget.limit); setIsAddBudgetOpen(true); }} className="font-semibold text-sage-600">Adjust</button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <Card className="h-fit">
          <div className="flex items-center gap-2 mb-4">
            <div className="rounded-2xl bg-sage-50 p-2 text-sage-600">
              <Gauge className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-ink">Envelope Pulse</h3>
              <p className="text-xs text-ink-muted">Live pacing summary</p>
            </div>
          </div>
          <div className="space-y-3">
            {budgets.slice(0, 4).map((budget) => {
              const progress = Math.min(100, Math.round((budget.spent / budget.limit) * 100));
              return (
                <div key={budget.id} className="rounded-2xl border border-paper-200 bg-paper-50 p-3">
                  <div className="flex items-center justify-between text-sm font-semibold text-ink">
                    <span>{budget.categoryName}</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${progress}%`, backgroundColor: budget.color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Modal isOpen={isAddBudgetOpen} onClose={() => setIsAddBudgetOpen(false)} title="Create or Edit Budget" maxWidth="max-w-md">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-ink">Target Category</label>
            <select value={selectedBudget?.id || ''} onChange={(e) => {
              const nextBudget = budgets.find((b) => b.id === e.target.value);
              setActiveBudgetId(nextBudget?.id || null);
              setDraftLimit(nextBudget?.limit || '');
            }} className="mt-2 w-full rounded-2xl border border-paper-300 bg-paper-50 px-3 py-2.5 outline-none">
              {budgets.map((budget) => (
                <option key={budget.id} value={budget.id}>{budget.categoryName}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-ink">Monthly Limit</label>
            <input value={draftLimit} onChange={(e) => setDraftLimit(e.target.value)} type="number" className="mt-2 w-full rounded-2xl border border-paper-300 bg-paper-50 px-3 py-2.5 outline-none" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setIsAddBudgetOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleSave}>Save Envelope</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
