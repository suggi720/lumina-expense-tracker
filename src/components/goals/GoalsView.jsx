import React, { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Modal } from '../common/Modal';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { useFinance } from '../../context/FinanceContext';
import { Target, Plus, ArrowUpRight, ShieldCheck, Plane, Camera, Zap, PiggyBank, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const GoalsView = () => {
  const { goals, addGoalDeposit, addGoal, currency, isAddGoalOpen, setIsAddGoalOpen } = useFinance();

  const [depositGoal, setDepositGoal] = useState(null);
  const [depositAmount, setDepositAmount] = useState('');

  // New Goal Form
  const [newTitle, setNewTitle] = useState('');
  const [newTarget, setNewTarget] = useState('');
  const [newCategory, setNewCategory] = useState('Travel');

  const handleDepositSubmit = (e) => {
    e.preventDefault();
    if (!depositGoal || !depositAmount) return;
    addGoalDeposit(depositGoal.id, depositAmount);

    // Trigger celebratory confetti burst!
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    setDepositGoal(null);
    setDepositAmount('');
  };

  const handleCreateGoalSubmit = (e) => {
    e.preventDefault();
    if (!newTitle || !newTarget) return;
    addGoal({
      title: newTitle,
      targetAmount: newTarget,
      category: newCategory
    });
    setNewTitle('');
    setNewTarget('');
    setIsAddGoalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-ink font-display tracking-tight">Savings Vaults & Goals</h2>
          <p className="text-xs text-ink-muted mt-0.5">Dedicated wealth targets & milestone tracking</p>
        </div>

        <Button variant="primary" size="md" icon={Plus} onClick={() => setIsAddGoalOpen(true)}>
          Create New Vault
        </Button>
      </div>

      {/* Goal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goals.map((g) => {
          const percent = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100));
          return (
            <Card key={g.id} className="flex flex-col justify-between relative overflow-hidden">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl text-white font-bold shadow-soft-sm" style={{ backgroundColor: g.color }}>
                      <Target className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-ink font-display">{g.title}</h3>
                      <p className="text-xs text-ink-muted">{g.category} • Target {formatDate(g.targetDate)}</p>
                    </div>
                  </div>

                  <Badge variant="sage" size="md">{percent}% Saved</Badge>
                </div>

                <p className="text-xs text-ink-muted mb-6 leading-relaxed">{g.description}</p>

                {/* Progress Bar */}
                <div className="space-y-2 my-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-ink-muted">Saved: <strong className="text-ink num-font">{formatCurrency(g.currentAmount, currency)}</strong></span>
                    <span className="text-ink-muted">Target: <strong className="text-ink num-font">{formatCurrency(g.targetAmount, currency)}</strong></span>
                  </div>

                  <div className="w-full bg-paper-200 rounded-full h-3.5 overflow-hidden p-0.5 border border-paper-300">
                    <div
                      className="h-full rounded-full bg-sage-500 transition-all duration-700"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-paper-200 flex items-center justify-between">
                <span className="text-xs text-ink-muted font-medium">
                  {formatCurrency(g.targetAmount - g.currentAmount, currency)} left to target
                </span>

                <Button
                  variant="sageSoft"
                  size="sm"
                  icon={ArrowUpRight}
                  onClick={() => setDepositGoal(g)}
                >
                  Deposit Funds
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Deposit Modal */}
      {depositGoal && (
        <Modal
          isOpen={!!depositGoal}
          onClose={() => setDepositGoal(null)}
          title={`Deposit into ${depositGoal.title}`}
        >
          <form onSubmit={handleDepositSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-ink-muted font-medium mb-1">Deposit Amount</label>
              <input
                type="number"
                step="0.01"
                required
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                placeholder="0.00"
                className="w-full px-4 py-3 bg-paper-50 rounded-2xl border border-paper-300 text-xl font-bold text-ink num-font focus:outline-none focus:ring-2 focus:ring-sage-400"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-3">
              <Button type="button" variant="ghost" onClick={() => setDepositGoal(null)}>Cancel</Button>
              <Button type="submit" variant="primary">Confirm Deposit</Button>
            </div>
          </form>
        </Modal>
      )}

      {/* Create New Goal Modal */}
      <Modal
        isOpen={isAddGoalOpen}
        onClose={() => setIsAddGoalOpen(false)}
        title="Create Savings Vault Target"
      >
        <form onSubmit={handleCreateGoalSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-ink-muted font-medium mb-1">Goal Title</label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Dream House, New Car, Leica Camera"
              className="w-full px-4 py-2.5 bg-paper-50 rounded-2xl border border-paper-300 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-sage-400"
            />
          </div>

          <div>
            <label className="block text-ink-muted font-medium mb-1">Target Amount</label>
            <input
              type="number"
              required
              value={newTarget}
              onChange={(e) => setNewTarget(e.target.value)}
              placeholder="10000"
              className="w-full px-4 py-2.5 bg-paper-50 rounded-2xl border border-paper-300 text-sm font-bold text-ink num-font focus:outline-none focus:ring-2 focus:ring-sage-400"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-3">
            <Button type="button" variant="ghost" onClick={() => setIsAddGoalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Create Vault</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
