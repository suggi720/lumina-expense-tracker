import React, { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { CategoryIcon } from '../common/CategoryIcon';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { useFinance } from '../../context/FinanceContext';
import { 
  Search, 
  Filter, 
  Plus, 
  Download, 
  Trash2, 
  ExternalLink, 
  CheckSquare, 
  Square,
  ArrowUpDown
} from 'lucide-react';

export const TransactionsView = () => {
  const {
    transactions,
    categories,
    currency,
    deleteTransaction,
    setIsAddTxOpen,
    txSearch,
    setTxSearch,
    txCategory,
    setTxCategory,
    txType,
    setTxType,
    addToast
  } = useFinance();

  const [selectedIds, setSelectedIds] = useState([]);
  const [sortField, setSortField] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  // Filtering Logic
  const filtered = transactions.filter((tx) => {
    const matchesSearch = tx.title.toLowerCase().includes(txSearch.toLowerCase()) ||
                          tx.merchant.toLowerCase().includes(txSearch.toLowerCase()) ||
                          (tx.tags && tx.tags.some(t => t.toLowerCase().includes(txSearch.toLowerCase())));
    const matchesCategory = txCategory === 'all' || tx.category === txCategory;
    const matchesType = txType === 'all' || tx.type === txType;
    return matchesSearch && matchesCategory && matchesType;
  });

  // Sorting
  const sorted = [...filtered].sort((a, b) => {
    if (sortField === 'amount') {
      return sortOrder === 'desc' ? b.amount - a.amount : a.amount - b.amount;
    }
    return sortOrder === 'desc' ? new Date(b.date) - new Date(a.date) : new Date(a.date) - new Date(b.date);
  });

  const toggleSelectAll = () => {
    if (selectedIds.length === sorted.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(sorted.map(t => t.id));
    }
  };

  const toggleSelectOne = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleBatchDelete = () => {
    selectedIds.forEach(id => deleteTransaction(id));
    setSelectedIds([]);
  };

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + ["Date,Title,Merchant,Category,Amount,Type,PaymentMethod"]
      .concat(sorted.map(t => `${t.date},"${t.title}","${t.merchant}",${t.category},${t.amount},${t.type},${t.paymentMethod}`))
      .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `lumina_transactions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    addToast('Report Exported', 'Downloaded transactions dataset as CSV');
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-ink font-display tracking-tight">Transactions OS</h2>
          <p className="text-xs text-ink-muted mt-0.5">Financial ledger history & batch management</p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="md" icon={Download} onClick={handleExportCSV}>
            Export CSV
          </Button>
          <Button variant="primary" size="md" icon={Plus} onClick={() => setIsAddTxOpen(true)}>
            Record Entry
          </Button>
        </div>
      </div>

      {/* Search & Filter Toolbar Card */}
      <Card padding="p-4" className="space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={txSearch}
              onChange={(e) => setTxSearch(e.target.value)}
              placeholder="Search transactions by merchant, tag, or note..."
              className="w-full pl-9 pr-4 py-2 bg-paper-50 rounded-2xl border border-paper-300 text-xs font-medium text-ink placeholder-ink-subtle focus:outline-none focus:ring-2 focus:ring-sage-400"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <select
              value={txCategory}
              onChange={(e) => setTxCategory(e.target.value)}
              className="px-3 py-2 bg-paper-50 rounded-2xl border border-paper-300 text-xs font-medium text-ink focus:outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>

            {/* Type Filter */}
            <div className="flex items-center bg-paper-100 p-1 rounded-2xl border border-paper-300 text-xs font-medium">
              <button
                onClick={() => setTxType('all')}
                className={`px-3 py-1 rounded-xl transition-all ${txType === 'all' ? 'bg-white text-ink shadow-soft-sm font-bold' : 'text-ink-muted'}`}
              >
                All
              </button>
              <button
                onClick={() => setTxType('expense')}
                className={`px-3 py-1 rounded-xl transition-all ${txType === 'expense' ? 'bg-peach-500 text-white shadow-soft-sm font-bold' : 'text-ink-muted'}`}
              >
                Expenses
              </button>
              <button
                onClick={() => setTxType('income')}
                className={`px-3 py-1 rounded-xl transition-all ${txType === 'income' ? 'bg-sage-500 text-white shadow-soft-sm font-bold' : 'text-ink-muted'}`}
              >
                Income
              </button>
            </div>
          </div>
        </div>

        {/* Batch Actions Bar if items selected */}
        {selectedIds.length > 0 && (
          <div className="flex items-center justify-between p-2.5 bg-peach-50 border border-peach-200 rounded-2xl text-xs text-peach-700">
            <span className="font-bold">{selectedIds.length} transactions selected</span>
            <button
              onClick={handleBatchDelete}
              className="flex items-center gap-1 bg-peach-500 hover:bg-peach-600 text-white px-3 py-1 rounded-xl font-medium transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete Selected
            </button>
          </div>
        )}
      </Card>

      {/* Transactions Data Table */}
      <Card padding="p-0" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-paper-100 border-b border-paper-200 text-ink-muted uppercase tracking-wider font-semibold">
              <tr>
                <th className="p-4 w-10">
                  <button onClick={toggleSelectAll} className="text-ink-subtle hover:text-ink">
                    {selectedIds.length === sorted.length && sorted.length > 0 ? (
                      <CheckSquare className="w-4 h-4 text-sage-600" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                </th>
                <th className="p-4 cursor-pointer hover:text-ink" onClick={() => { setSortField('date'); setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'); }}>
                  <div className="flex items-center gap-1">Date <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="p-4">Transaction / Merchant</th>
                <th className="p-4">Category</th>
                <th className="p-4">Payment Method</th>
                <th className="p-4 text-right cursor-pointer hover:text-ink" onClick={() => { setSortField('amount'); setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'); }}>
                  <div className="flex items-center justify-end gap-1">Amount <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-paper-200">
              {sorted.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-12 text-center text-ink-muted">
                    No transactions found matching criteria.
                  </td>
                </tr>
              ) : (
                sorted.map((tx) => {
                  const catObj = categories.find(c => c.id === tx.category) || {};
                  const isSelected = selectedIds.includes(tx.id);

                  return (
                    <tr key={tx.id} className={`hover:bg-paper-50/80 transition-colors ${isSelected ? 'bg-sage-50/40' : ''}`}>
                      <td className="p-4">
                        <button onClick={() => toggleSelectOne(tx.id)} className="text-ink-subtle hover:text-ink">
                          {isSelected ? <CheckSquare className="w-4 h-4 text-sage-600" /> : <Square className="w-4 h-4" />}
                        </button>
                      </td>

                      <td className="p-4 font-mono font-medium text-ink-muted whitespace-nowrap">
                        {formatDate(tx.date)}
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-2xl" style={{ backgroundColor: catObj.bg || '#F2F6F3' }}>
                            <CategoryIcon name={catObj.icon || 'CircleDollarSign'} color={catObj.color || '#5A7A68'} className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-bold text-ink text-xs">{tx.title}</p>
                            <p className="text-[11px] text-ink-muted">{tx.merchant}</p>
                          </div>
                        </div>
                      </td>

                      <td className="p-4">
                        <Badge variant="default" size="sm" className="font-medium">
                          {catObj.name || tx.category}
                        </Badge>
                      </td>

                      <td className="p-4 text-ink-muted font-medium">
                        {tx.paymentMethod}
                      </td>

                      <td className="p-4 text-right whitespace-nowrap">
                        <span className={`font-bold num-font text-sm ${tx.type === 'expense' ? 'text-ink' : 'text-sage-600'}`}>
                          {tx.type === 'expense' ? '-' : '+'}{formatCurrency(tx.amount, currency)}
                        </span>
                      </td>

                      <td className="p-4 text-center">
                        <button
                          onClick={() => deleteTransaction(tx.id)}
                          className="p-1.5 rounded-xl hover:bg-peach-50 text-ink-subtle hover:text-peach-500 transition-colors"
                          title="Delete Record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
