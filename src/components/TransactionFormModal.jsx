import React, { useState, useEffect } from 'react';
import { X, PlusCircle, Check, DollarSign, Calendar, Tag, CreditCard, FileText } from 'lucide-react';
import { CATEGORIES, PAYMENT_METHODS, CURRENCIES } from '../mockData';

export default function TransactionFormModal({ 
  isOpen, 
  onClose, 
  onSave, 
  editingTransaction, 
  currencyCode 
}) {
  const currencySymbol = CURRENCIES.find(c => c.code === currencyCode)?.symbol || '$';

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    type: 'expense',
    category: 'Food & Dining',
    date: new Date().toISOString().split('T')[0],
    paymentMethod: 'Credit Card',
    notes: '',
    isRecurring: false
  });

  useEffect(() => {
    if (editingTransaction) {
      setFormData({
        ...editingTransaction,
        amount: editingTransaction.amount.toString(),
        notes: editingTransaction.notes || '',
        isRecurring: !!editingTransaction.isRecurring
      });
    } else {
      setFormData({
        title: '',
        amount: '',
        type: 'expense',
        category: 'Food & Dining',
        date: new Date().toISOString().split('T')[0],
        paymentMethod: 'Credit Card',
        notes: '',
        isRecurring: false
      });
    }
  }, [editingTransaction, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.amount || Number(formData.amount) <= 0) {
      alert('Please provide a valid title and positive amount.');
      return;
    }

    onSave({
      id: editingTransaction ? editingTransaction.id : `tx-${Date.now()}`,
      title: formData.title.trim(),
      amount: parseFloat(formData.amount),
      type: formData.type,
      category: formData.category,
      date: formData.date,
      paymentMethod: formData.paymentMethod,
      notes: formData.notes.trim(),
      isRecurring: formData.isRecurring
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="glass-card w-full max-w-lg p-6 relative overflow-hidden bg-slate-900 light:bg-white border border-slate-700 light:border-slate-200 shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800 light:border-slate-200">
          <div className="flex items-center space-x-2">
            <div className={`p-2 rounded-lg text-white ${formData.type === 'income' ? 'bg-emerald-600' : 'bg-rose-600'}`}>
              <DollarSign className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-100 light:text-slate-900">
              {editingTransaction ? 'Edit Transaction' : 'Record New Transaction'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 light:hover:text-slate-800 hover:bg-slate-800 light:hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Transaction Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Income vs Expense Selector */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-800/80 light:bg-slate-100">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, type: 'expense' })}
              className={`py-2 rounded-lg text-sm font-semibold transition-all ${
                formData.type === 'expense'
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-slate-400 light:text-slate-600 hover:text-slate-200'
              }`}
            >
              💸 Expense Outflow
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, type: 'income' })}
              className={`py-2 rounded-lg text-sm font-semibold transition-all ${
                formData.type === 'income'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 light:text-slate-600 hover:text-slate-200'
              }`}
            >
              💰 Income Inflow
            </button>
          </div>

          {/* Title & Amount Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Description / Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Grocery store, Freelance invoice"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-700 light:border-slate-300 bg-slate-800/60 light:bg-white text-slate-100 light:text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Amount ({currencySymbol})
              </label>
              <input
                type="number"
                step="0.01"
                required
                min="0.01"
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-700 light:border-slate-300 bg-slate-800/60 light:bg-white text-slate-100 light:text-slate-900 text-sm font-bold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Category & Date Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-700 light:border-slate-300 bg-slate-800/60 light:bg-white text-slate-100 light:text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.name} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Date
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-700 light:border-slate-300 bg-slate-800/60 light:bg-white text-slate-100 light:text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Payment Method & Recurring Option */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Payment Method
              </label>
              <select
                value={formData.paymentMethod}
                onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-700 light:border-slate-300 bg-slate-800/60 light:bg-white text-slate-100 light:text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none cursor-pointer"
              >
                {PAYMENT_METHODS.map((pm) => (
                  <option key={pm} value={pm}>
                    {pm}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <label className="flex items-center space-x-2 py-2 px-3 rounded-lg border border-slate-700/60 light:border-slate-300 bg-slate-800/40 light:bg-slate-50 w-full cursor-pointer hover:bg-slate-800 light:hover:bg-slate-100 transition-colors">
                <input
                  type="checkbox"
                  checked={formData.isRecurring}
                  onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
                  className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-600"
                />
                <span className="text-xs font-medium text-slate-300 light:text-slate-700">
                  Recurring Subscription/Bill
                </span>
              </label>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Optional Notes / Tags
            </label>
            <textarea
              rows="2"
              placeholder="Add extra context or tag..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-700 light:border-slate-300 bg-slate-800/60 light:bg-white text-slate-100 light:text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Submit Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800 light:border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-slate-400 hover:text-slate-200 light:hover:text-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center space-x-1.5 px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 hover:from-indigo-600 hover:to-purple-700 transition-all hover:scale-[1.02]"
            >
              <Check className="w-4 h-4" />
              <span>{editingTransaction ? 'Update Transaction' : 'Save Transaction'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
