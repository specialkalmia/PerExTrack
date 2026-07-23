import React, { useState, useEffect } from 'react';
import { X, Check, DollarSign, Calendar, Tag } from 'lucide-react';
import { CATEGORIES, PAYMENT_METHODS, CURRENCIES, PRESET_AMOUNTS } from '../mockData';

export default function QuickAddModal({ 
  isOpen, 
  onClose, 
  onSave, 
  editingTransaction, 
  currencyCode 
}) {
  const currencySymbol = CURRENCIES.find(c => c.code === currencyCode)?.symbol || '$';

  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Food & Dining');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (editingTransaction) {
      setType(editingTransaction.type);
      setAmount(editingTransaction.amount.toString());
      setTitle(editingTransaction.title);
      setCategory(editingTransaction.category);
      setDate(editingTransaction.date);
      setPaymentMethod(editingTransaction.paymentMethod || 'Credit Card');
      setNotes(editingTransaction.notes || '');
    } else {
      setType('expense');
      setAmount('');
      setTitle('');
      setCategory('Food & Dining');
      setDate(new Date().toISOString().split('T')[0]);
      setPaymentMethod('Credit Card');
      setNotes('');
    }
  }, [editingTransaction, isOpen]);

  if (!isOpen) return null;

  const handleApplyPreset = (preset) => {
    setAmount(preset.amount.toString());
    setTitle(preset.title);
    setCategory(preset.category);
    setType('expense');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert('Please enter a valid amount.');
      return;
    }

    const defaultTitle = title.trim() || `${category} ${type === 'income' ? 'Income' : 'Expense'}`;

    onSave({
      id: editingTransaction ? editingTransaction.id : `tx-${Date.now()}`,
      title: defaultTitle,
      amount: parsedAmount,
      type,
      category,
      date,
      paymentMethod,
      notes: notes.trim()
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="glass-card w-full max-w-lg p-6 bg-slate-900 light:bg-white border border-slate-700 light:border-slate-200 shadow-2xl rounded-3xl">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 light:border-slate-200">
          <h2 className="text-xl font-extrabold text-slate-100 light:text-slate-900 flex items-center gap-2">
            <span>{editingTransaction ? 'Edit Transaction' : 'Quick Add Transaction'}</span>
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-100 light:hover:text-slate-800 hover:bg-slate-800 light:hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 pt-4">
          {/* Income vs Expense Pill Switch */}
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-800/80 light:bg-slate-100">
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`py-2.5 rounded-xl text-sm font-bold transition-all ${
                type === 'expense'
                  ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/25 scale-[1.01]'
                  : 'text-slate-400 light:text-slate-600 hover:text-slate-200'
              }`}
            >
              💸 Expense Outflow
            </button>
            <button
              type="button"
              onClick={() => setType('income')}
              className={`py-2.5 rounded-xl text-sm font-bold transition-all ${
                type === 'income'
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 scale-[1.01]'
                  : 'text-slate-400 light:text-slate-600 hover:text-slate-200'
              }`}
            >
              💰 Income Inflow
            </button>
          </div>

          {/* Big Friendly Amount Input */}
          <div className="text-center py-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Enter Amount
            </label>
            <div className="relative inline-flex items-center justify-center">
              <span className="text-3xl font-extrabold text-indigo-400 mr-1">{currencySymbol}</span>
              <input
                type="number"
                step="0.01"
                min="0.01"
                required
                autoFocus
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-48 text-center text-4xl font-extrabold bg-transparent text-slate-100 light:text-slate-900 border-b-2 border-indigo-500 focus:outline-none placeholder-slate-600"
              />
            </div>
          </div>

          {/* Quick Presets (Only on Expense creation) */}
          {!editingTransaction && type === 'expense' && (
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Quick Presets
              </span>
              <div className="flex flex-wrap gap-2">
                {PRESET_AMOUNTS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    className="px-3 py-1.5 rounded-xl text-xs font-medium border border-slate-700 light:border-slate-300 bg-slate-800/60 light:bg-slate-100 text-slate-300 light:text-slate-700 hover:border-indigo-500 hover:text-indigo-400 transition-all"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Description & Category */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                What is this for? (Description)
              </label>
              <input
                type="text"
                placeholder="e.g. Starbucks Coffee, Grocery Run, Uber"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 light:border-slate-300 bg-slate-800/60 light:bg-slate-50 text-slate-100 light:text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Select Category
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-40 overflow-y-auto pr-1">
                {CATEGORIES.map((cat) => {
                  const isSelected = category === cat.name;
                  return (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => setCategory(cat.name)}
                      className={`flex items-center space-x-1.5 p-2 rounded-xl text-xs font-medium border transition-all ${
                        isSelected
                          ? 'border-indigo-500 bg-indigo-600/20 text-indigo-300 font-bold shadow-sm'
                          : 'border-slate-800 light:border-slate-200 bg-slate-800/40 light:bg-slate-100 text-slate-400 light:text-slate-600 hover:border-slate-700'
                      }`}
                    >
                      <span>{cat.emoji}</span>
                      <span className="truncate">{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Date & Payment Method */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Date
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-700 light:border-slate-300 bg-slate-800/60 light:bg-slate-50 text-slate-100 light:text-slate-900 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Payment Method
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-700 light:border-slate-300 bg-slate-800/60 light:bg-slate-50 text-slate-100 light:text-slate-900 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                {PAYMENT_METHODS.map((pm) => (
                  <option key={pm} value={pm}>{pm}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit Action Button */}
          <div className="pt-2">
            <button
              type="submit"
              className={`w-full py-3 rounded-2xl font-bold text-sm text-white shadow-xl transition-all hover:scale-[1.01] flex items-center justify-center space-x-2 ${
                type === 'income'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 shadow-emerald-500/25'
                  : 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-indigo-500/30'
              }`}
            >
              <Check className="w-5 h-5" />
              <span>{editingTransaction ? 'Update Entry' : `Save ${type === 'income' ? 'Income' : 'Expense'}`}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
