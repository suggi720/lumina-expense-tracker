import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { CategoryIcon } from '../common/CategoryIcon';
import { useFinance } from '../../context/FinanceContext';
import { Upload, Check, DollarSign, Calendar as CalendarIcon, Tag, FileText } from 'lucide-react';

export const AddTransactionModal = () => {
  const { isAddTxOpen, setIsAddTxOpen, categories, addTransaction, currency } = useFinance();

  const [type, setType] = useState('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('dining');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentMethod, setPaymentMethod] = useState('Apple Pay');
  const [tags, setTags] = useState('');
  const [notes, setNotes] = useState('');
  const [receiptSim, setReceiptSim] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    addTransaction({
      title,
      amount,
      type,
      category,
      date,
      paymentMethod,
      tags,
      notes,
      receiptUrl: receiptSim
    });

    // Reset Form
    setTitle('');
    setAmount('');
    setNotes('');
    setTags('');
    setReceiptSim(null);
    setIsAddTxOpen(false);
  };

  const handleSimulateReceipt = () => {
    setReceiptSim('https://images.unsplash.com/photo-1556742049-0a675409b768?w=400&auto=format&fit=crop&q=80');
  };

  return (
    <Modal
      isOpen={isAddTxOpen}
      onClose={() => setIsAddTxOpen(false)}
      title="Record Financial Transaction"
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {/* Expense vs Income Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-paper-100 rounded-2xl border border-paper-300">
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`py-2 rounded-xl font-bold transition-all ${type === 'expense' ? 'bg-peach-500 text-white shadow-soft-sm' : 'text-ink-muted'}`}
          >
            Expense (-)
          </button>
          <button
            type="button"
            onClick={() => setType('income')}
            className={`py-2 rounded-xl font-bold transition-all ${type === 'income' ? 'bg-sage-500 text-white shadow-soft-sm' : 'text-ink-muted'}`}
          >
            Income (+)
          </button>
        </div>

        {/* Big Amount Input */}
        <div>
          <label className="block text-ink-muted font-medium mb-1">Amount</label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg font-bold text-ink-muted num-font">$</span>
            <input
              type="number"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full pl-8 pr-4 py-3 bg-paper-50 rounded-2xl border border-paper-300 text-xl font-bold text-ink num-font focus:outline-none focus:ring-2 focus:ring-sage-400"
            />
          </div>
        </div>

        {/* Title / Merchant */}
        <div>
          <label className="block text-ink-muted font-medium mb-1">Title / Merchant Name</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Apple Store, Sweetgreen, Stripe Payout"
            className="w-full px-4 py-2.5 bg-paper-50 rounded-2xl border border-paper-300 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-sage-400"
          />
        </div>

        {/* Category Picker */}
        <div>
          <label className="block text-ink-muted font-medium mb-1">Category</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-36 overflow-y-auto p-1 bg-paper-50 rounded-2xl border border-paper-300">
            {categories.filter(c => type === 'expense' ? c.type === 'expense' : c.type === 'income').map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all ${
                  category === cat.id
                    ? 'bg-white border-sage-400 shadow-soft-sm font-bold text-ink'
                    : 'border-transparent text-ink-muted hover:bg-white/60'
                }`}
              >
                <div className="p-1.5 rounded-lg" style={{ backgroundColor: cat.bg }}>
                  <CategoryIcon name={cat.icon} color={cat.color} className="w-3.5 h-3.5" />
                </div>
                <span className="truncate">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Date & Payment Method Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-ink-muted font-medium mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 bg-paper-50 rounded-2xl border border-paper-300 text-xs text-ink focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-ink-muted font-medium mb-1">Payment Method</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full px-3 py-2 bg-paper-50 rounded-2xl border border-paper-300 text-xs text-ink focus:outline-none"
            >
              <option value="Apple Pay">Apple Pay</option>
              <option value="Apple Card">Apple Card</option>
              <option value="Amex Gold">Amex Gold</option>
              <option value="Chase Sapphire">Chase Sapphire</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>
        </div>

        {/* Receipt Scanner Simulation */}
        <div>
          <label className="block text-ink-muted font-medium mb-1">Attach Receipt (Optional)</label>
          {!receiptSim ? (
            <button
              type="button"
              onClick={handleSimulateReceipt}
              className="w-full border-2 border-dashed border-paper-300 hover:border-sage-400 p-3 rounded-2xl text-center text-ink-muted hover:text-sage-600 transition-colors flex items-center justify-center gap-2"
            >
              <Upload className="w-4 h-4" />
              <span>Simulate AI Receipt Scan</span>
            </button>
          ) : (
            <div className="flex items-center justify-between p-2 rounded-2xl bg-sage-50 border border-sage-200">
              <div className="flex items-center gap-2 text-sage-700 font-semibold">
                <Check className="w-4 h-4 text-sage-600" />
                <span>Receipt attached & verified by OCR</span>
              </div>
              <button type="button" onClick={() => setReceiptSim(null)} className="text-peach-500 underline font-medium">Remove</button>
            </div>
          )}
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-paper-200">
          <Button type="button" variant="ghost" size="md" onClick={() => setIsAddTxOpen(false)}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="md">
            Save Transaction
          </Button>
        </div>
      </form>
    </Modal>
  );
};
