import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Search, Filter, Upload, ChevronLeft, ChevronRight, CheckSquare, Square, ReceiptText, CalendarRange } from 'lucide-react';

const ITEMS_PER_PAGE = 6;

export const TransactionsView = () => {
  const {
    transactions,
    categories,
    currency,
    txSearch,
    setTxSearch,
    txCategory,
    setTxCategory,
    txType,
    setTxType,
    addTransaction,
    deleteTransaction,
    addToast
  } = useFinance();

  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesSearch = `${tx.title} ${tx.merchant} ${tx.notes}`.toLowerCase().includes(txSearch.toLowerCase());
      const matchesCategory = txCategory === 'all' || tx.category === txCategory;
      const matchesType = txType === 'all' || tx.type === txType;
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [transactions, txSearch, txCategory, txType]);

  const pagedTransactions = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filteredTransactions.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredTransactions, page]);

  const totalPages = Math.max(1, Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE));

  const toggleSelected = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleBulkDelete = () => {
    selectedIds.forEach((id) => deleteTransaction(id));
    setSelectedIds([]);
  };

  const handleReceiptUpload = () => {
    addTransaction({
      title: 'Receipt Upload Simulated',
      merchant: 'Upload Queue',
      category: 'dining',
      amount: 86.4,
      type: 'expense',
      paymentMethod: 'Upload',
      notes: 'Simulated import from uploaded receipt',
      receiptUrl: 'https://images.unsplash.com/photo-1556742049-0a675409b768?w=400&auto=format&fit=crop&q=80'
    });
    addToast('Receipt Added', 'Imported a demo receipt into the ledger');
  };

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-ink">Transactions OS</h2>
            <p className="text-sm text-ink-muted">Search, sort, batch-manage, and review every move in your financial operating system.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" size="sm" icon={Upload} onClick={handleReceiptUpload}>Upload Receipt</Button>
            <Button variant="primary" size="sm">Export CSV</Button>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="flex-1 flex items-center gap-2 rounded-2xl border border-paper-300 bg-paper-50 px-3 py-2.5">
            <Search className="w-4 h-4 text-ink-muted" />
            <input value={txSearch} onChange={(e) => setTxSearch(e.target.value)} placeholder="Search transactions" className="w-full bg-transparent text-sm outline-none" />
          </label>
          <div className="flex flex-wrap gap-2">
            <label className="flex items-center gap-2 rounded-2xl border border-paper-300 bg-white px-3 py-2 text-sm">
              <Filter className="w-4 h-4 text-ink-muted" />
              <select value={txCategory} onChange={(e) => setTxCategory(e.target.value)} className="bg-transparent outline-none">
                <option value="all">All categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 rounded-2xl border border-paper-300 bg-white px-3 py-2 text-sm">
              <CalendarRange className="w-4 h-4 text-ink-muted" />
              <select value={txType} onChange={(e) => setTxType(e.target.value)} className="bg-transparent outline-none">
                <option value="all">All types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </label>
          </div>
        </div>
      </Card>

      <Card className="p-0 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between border-b border-paper-200 px-4 py-3">
          <div className="flex items-center gap-2">
            <Badge variant="sage" size="sm">{filteredTransactions.length} matches</Badge>
            {selectedIds.length > 0 && <Badge variant="peach" size="sm">{selectedIds.length} selected</Badge>}
          </div>
          {selectedIds.length > 0 && (
            <Button variant="danger" size="sm" onClick={handleBulkDelete}>Delete Selected</Button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-paper-50 text-left text-xs uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="px-4 py-3">
                  <button onClick={() => setSelectedIds(selectedIds.length === pagedTransactions.length ? [] : pagedTransactions.map((tx) => tx.id))} className="text-ink-muted">
                    {selectedIds.length === pagedTransactions.length && pagedTransactions.length > 0 ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4" />}
                  </button>
                </th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Merchant</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Tags</th>
                <th className="px-4 py-3">Receipt</th>
              </tr>
            </thead>
            <tbody>
              {pagedTransactions.map((tx) => {
                const category = categories.find((item) => item.id === tx.category);
                return (
                  <tr key={tx.id} className="border-t border-paper-200 hover:bg-paper-50 transition-colors">
                    <td className="px-4 py-3">
                      <button onClick={() => toggleSelected(tx.id)}>
                        {selectedIds.includes(tx.id) ? <CheckSquare className="w-4 h-4 text-sage-600" /> : <Square className="w-4 h-4 text-ink-muted" />}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-ink-muted">{formatDate(tx.date)}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-ink">{tx.title}</div>
                      <div className="text-xs text-ink-muted">{tx.merchant}</div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="sage" size="sm">{category?.name || tx.category}</Badge>
                    </td>
                    <td className={`px-4 py-3 font-semibold num-font ${tx.type === 'expense' ? 'text-ink' : 'text-sage-600'}`}>
                      {tx.type === 'expense' ? '-' : '+'}{formatCurrency(tx.amount, currency)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {tx.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-paper-100 px-2 py-0.5 text-[10px] text-ink-muted">{tag}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {tx.receiptUrl ? <ReceiptText className="w-4 h-4 text-sage-600" /> : <span className="text-xs text-ink-muted">—</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between border-t border-paper-200 px-4 py-3">
          <p className="text-sm text-ink-muted">Page {page} of {totalPages}</p>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" icon={ChevronLeft} onClick={() => setPage((prev) => Math.max(1, prev - 1))} disabled={page === 1}>Prev</Button>
            <Button size="sm" variant="outline" icon={ChevronRight} iconPosition="right" onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))} disabled={page === totalPages}>Next</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
