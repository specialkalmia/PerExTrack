import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Trash2, 
  Edit3, 
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  FileSpreadsheet
} from 'lucide-react';
import { CATEGORIES, CURRENCIES } from '../mockData';

export default function TransactionList({ 
  transactions, 
  onEdit, 
  onDelete, 
  currencyCode,
  onOpenAddModal 
}) {
  const currencySymbol = CURRENCIES.find(c => c.code === currencyCode)?.symbol || '$';

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // all | income | expense
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterTime, setFilterTime] = useState('all'); // all | this_month | last_30 | this_year
  const [sortBy, setSortBy] = useState('date_desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filtered & Sorted Data computation
  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch = 
        t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (t.notes && t.notes.toLowerCase().includes(searchTerm.toLowerCase())) ||
        t.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = filterType === 'all' || t.type === filterType;
      const matchesCategory = filterCategory === 'all' || t.category === filterCategory;

      let matchesTime = true;
      if (filterTime !== 'all') {
        const txDate = new Date(t.date);
        const now = new Date();

        if (filterTime === 'this_month') {
          matchesTime = txDate.getMonth() === now.getMonth() && txDate.getFullYear() === now.getFullYear();
        } else if (filterTime === 'last_30') {
          const thirtyDaysAgo = new Date(now.setDate(now.getDate() - 30));
          matchesTime = txDate >= thirtyDaysAgo;
        } else if (filterTime === 'this_year') {
          matchesTime = txDate.getFullYear() === new Date().getFullYear();
        }
      }

      return matchesSearch && matchesType && matchesCategory && matchesTime;
    }).sort((a, b) => {
      if (sortBy === 'date_desc') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'date_asc') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'amount_desc') return b.amount - a.amount;
      if (sortBy === 'amount_asc') return a.amount - b.amount;
      return 0;
    });
  }, [transactions, searchTerm, filterType, filterCategory, filterTime, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage) || 1;
  const paginatedTransactions = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredTransactions.slice(start, start + itemsPerPage);
  }, [filteredTransactions, currentPage]);

  return (
    <div className="glass-card p-7 mb-8">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-7">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold text-slate-100 light:text-slate-900 flex items-center gap-2.5">
            <FileSpreadsheet className="w-5 h-5 text-indigo-400" />
            <span>Transaction Ledger Table</span>
            <span className="text-xs px-3 py-1 rounded-full font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {filteredTransactions.length} records
            </span>
          </h2>
          <p className="text-xs text-slate-400 light:text-slate-500 leading-relaxed">
            High-density ledger view with category tags, date filters, and instant keyword search.
          </p>
        </div>

        {/* Search & New Transaction Button */}
        <div className="flex items-center space-x-3 shrink-0">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search title, category..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-700 light:border-slate-300 bg-slate-800/60 light:bg-white text-slate-100 light:text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            onClick={onOpenAddModal}
            className="px-4.5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md transition-all shrink-0"
          >
            + Log Entry
          </button>
        </div>
      </div>

      {/* Filter Control Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 pb-5 border-b border-slate-800 light:border-slate-200">
        <select
          value={filterType}
          onChange={(e) => { setFilterType(e.target.value); setCurrentPage(1); }}
          className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-700 light:border-slate-300 bg-slate-800/70 light:bg-slate-100 text-slate-200 light:text-slate-800 focus:outline-none"
        >
          <option value="all">All Types</option>
          <option value="expense">Expenses Outflow</option>
          <option value="income">Income Inflow</option>
        </select>

        <select
          value={filterCategory}
          onChange={(e) => { setFilterCategory(e.target.value); setCurrentPage(1); }}
          className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-700 light:border-slate-300 bg-slate-800/70 light:bg-slate-100 text-slate-200 light:text-slate-800 focus:outline-none"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.name} value={c.name}>{c.name}</option>
          ))}
        </select>

        <select
          value={filterTime}
          onChange={(e) => { setFilterTime(e.target.value); setCurrentPage(1); }}
          className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-700 light:border-slate-300 bg-slate-800/70 light:bg-slate-100 text-slate-200 light:text-slate-800 focus:outline-none"
        >
          <option value="all">All Horizon</option>
          <option value="this_month">This Month</option>
          <option value="last_30">Last 30 Days</option>
          <option value="this_year">This Year</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-700 light:border-slate-300 bg-slate-800/70 light:bg-slate-100 text-slate-200 light:text-slate-800 focus:outline-none"
        >
          <option value="date_desc">Newest First</option>
          <option value="date_asc">Oldest First</option>
          <option value="amount_desc">Highest Amount</option>
          <option value="amount_asc">Lowest Amount</option>
        </select>
      </div>

      {/* Desktop Spreadsheet Table View */}
      {paginatedTransactions.length === 0 ? (
        <div className="py-14 text-center text-slate-500 text-xs">
          <AlertCircle className="w-8 h-8 mx-auto mb-3 opacity-50" />
          <span>No transactions match the selected filter criteria.</span>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 light:border-slate-200 text-xs font-extrabold uppercase tracking-wider text-slate-400 light:text-slate-500">
                <th className="py-4 px-4">Date</th>
                <th className="py-4 px-4">Description</th>
                <th className="py-4 px-4">Category</th>
                <th className="py-4 px-4">Payment Method</th>
                <th className="py-4 px-4 text-right">Amount</th>
                <th className="py-4 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 light:divide-slate-200 text-xs font-medium">
              {paginatedTransactions.map((tx) => {
                const isIncome = tx.type === 'income';
                const catObj = CATEGORIES.find(c => c.name === tx.category);

                return (
                  <tr key={tx.id} className="hover:bg-slate-800/40 light:hover:bg-slate-100/60 transition-colors group">
                    <td className="py-4 px-4 whitespace-nowrap text-slate-300 light:text-slate-700 font-semibold">{tx.date}</td>
                    <td className="py-4 px-4">
                      <div className="font-bold text-slate-100 light:text-slate-900 text-sm">{tx.title}</div>
                      {tx.notes && <div className="text-xs text-slate-400 italic truncate max-w-xs mt-0.5">{tx.notes}</div>}
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 light:bg-slate-200 text-slate-200 light:text-slate-800 text-xs font-bold">
                        <span>{catObj?.emoji || '📦'}</span>
                        <span>{tx.category}</span>
                      </span>
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap text-slate-400 font-semibold">{tx.paymentMethod}</td>
                    <td className="py-4 px-4 text-right whitespace-nowrap font-black text-sm">
                      <span className={isIncome ? 'text-emerald-400' : 'text-slate-100 light:text-slate-900'}>
                        {isIncome ? '+' : '-'}{currencySymbol}{tx.amount.toFixed(2)}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center space-x-2 opacity-80 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => onEdit(tx)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-800 transition-colors"
                          title="Edit Entry"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(tx.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                          title="Delete Entry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-5 mt-5 border-t border-slate-800 light:border-slate-200 text-xs font-medium">
          <span className="text-slate-400">Page {currentPage} of {totalPages}</span>
          <div className="flex items-center space-x-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              className="p-2 rounded-xl border border-slate-700 text-slate-300 disabled:opacity-40 hover:bg-slate-800"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              className="p-2 rounded-xl border border-slate-700 text-slate-300 disabled:opacity-40 hover:bg-slate-800"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
