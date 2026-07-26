import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { Plus, PiggyBank, TrendingUp, ArrowDownCircle, Sparkles } from 'lucide-react';

export const GoalsView = () => {
  const { goals, currency, addGoalDeposit, addGoal, setIsAddGoalOpen, isAddGoalOpen, setIsAddGoalOpen: closeModal, addToast } = useFinance();
  const [draft, setDraft] = useState({ title: '', targetAmount: '', initialAmount: '', category: 'General' });
  const [activeGoalId, setActiveGoalId] = useState(goals[0]?.id || null);
  const [depositValue, setDepositValue] = useState('');

  const activeGoal = goals.find((goal) => goal.id === activeGoalId) || goals[0];

  const handleDeposit = () => {
    if (!activeGoal || !depositValue) return;
    addGoalDeposit(activeGoal.id, depositValue);
    setDepositValue('');
    if (activeGoal.currentAmount + Number(depositValue) >= activeGoal.targetAmount) {
      confetti({ particleCount: 70, spread: 50, origin: { y: 0.6 } });
      addToast('Milestone Achieved', 'You hit a savings target and unlocked a celebration');
    }
  };

  const handleCreateGoal = () => {
    addGoal(draft);
    closeModal(false);
    setDraft({ title: '', targetAmount: '', initialAmount: '', category: 'General' });
  };

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-ink">Savings Goals & Wealth Vaults</h2>
            <p className="text-sm text-ink-muted">Celebrate milestones and model deposits and withdrawals with a playful, high-clarity interface.</p>
          </div>
          <Button variant="primary" icon={Plus} onClick={() => setIsAddGoalOpen(true)}>Create Vault</Button>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-4">
          {goals.map((goal) => {
            const progress = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
            return (
              <motion.button key={goal.id} whileHover={{ y: -2 }} onClick={() => setActiveGoalId(goal.id)} className={`w-full rounded-3xl border p-4 text-left transition-all ${activeGoal?.id === goal.id ? 'border-sage-300 bg-sage-50 shadow-soft-sm' : 'border-paper-300 bg-white'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="rounded-2xl bg-white p-2 shadow-sm">
                        <PiggyBank className="w-4 h-4 text-sage-600" />
                      </div>
                      <h3 className="font-semibold text-ink">{goal.title}</h3>
                    </div>
                    <p className="mt-2 text-xs text-ink-muted">{goal.description}</p>
                  </div>
                  <Badge variant="sage" size="sm">{progress}%</Badge>
                </div>
                <div className="mt-4 h-2.5 rounded-full bg-paper-200 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${progress}%`, backgroundColor: goal.color }} />
                </div>
                <div className="mt-3 flex items-center justify-between text-sm text-ink-muted">
                  <span>{formatCurrency(goal.currentAmount, currency)} saved</span>
                  <span>Target {formatCurrency(goal.targetAmount, currency)}</span>
                </div>
              </motion.button>
            );
          })}
        </div>

        <Card className="h-fit">
          {activeGoal ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-ink-muted">Active vault</p>
                  <h3 className="text-xl font-bold text-ink">{activeGoal.title}</h3>
                </div>
                <Badge variant="mint" size="sm">{Math.round((activeGoal.currentAmount / activeGoal.targetAmount) * 100)}%</Badge>
              </div>
              <div className="rounded-3xl bg-paper-50 p-4 border border-paper-200">
                <div className="flex items-center justify-between text-sm text-ink-muted">
                  <span>Current balance</span>
                  <span className="font-semibold text-ink">{formatCurrency(activeGoal.currentAmount, currency)}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm text-ink-muted">
                  <span>Goal target</span>
                  <span className="font-semibold text-ink">{formatCurrency(activeGoal.targetAmount, currency)}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <input value={depositValue} onChange={(e) => setDepositValue(e.target.value)} type="number" placeholder="Deposit amount" className="flex-1 rounded-2xl border border-paper-300 bg-paper-50 px-3 py-2.5 outline-none" />
                <Button variant="primary" icon={TrendingUp} onClick={handleDeposit}>Deposit</Button>
              </div>
              <Button variant="outline" icon={ArrowDownCircle}>Withdraw</Button>
              <div className="rounded-2xl border border-sage-200 bg-sage-50 p-3 text-sm text-sage-700">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Milestone micro-animation unlocks when you cross 100% of a target.</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-sm text-ink-muted">Create a vault to begin tracking progress.</div>
          )}
        </Card>
      </div>

      <Modal isOpen={isAddGoalOpen} onClose={() => setIsAddGoalOpen(false)} title="Create New Vault" maxWidth="max-w-md">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-ink">Goal title</label>
            <input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} className="mt-2 w-full rounded-2xl border border-paper-300 bg-paper-50 px-3 py-2.5 outline-none" />
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="text-sm font-semibold text-ink">Target amount</label>
              <input type="number" value={draft.targetAmount} onChange={(e) => setDraft({ ...draft, targetAmount: e.target.value })} className="mt-2 w-full rounded-2xl border border-paper-300 bg-paper-50 px-3 py-2.5 outline-none" />
            </div>
            <div>
              <label className="text-sm font-semibold text-ink">Initial amount</label>
              <input type="number" value={draft.initialAmount} onChange={(e) => setDraft({ ...draft, initialAmount: e.target.value })} className="mt-2 w-full rounded-2xl border border-paper-300 bg-paper-50 px-3 py-2.5 outline-none" />
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold text-ink">Category</label>
            <input value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} className="mt-2 w-full rounded-2xl border border-paper-300 bg-paper-50 px-3 py-2.5 outline-none" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setIsAddGoalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleCreateGoal}>Save Vault</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
