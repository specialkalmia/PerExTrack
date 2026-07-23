import React, { useState } from 'react';
import { Repeat, Plus, CheckCircle, Trash2, Calendar, ArrowUpRight, ArrowDownLeft, X } from 'lucide-react';
import { CATEGORIES, CURRENCIES } from '../mockData';

export default function RecurringManager({ 
  recurringItems, 
  onAddRecurring, 
  onLogRecurringNow, 
  onDeleteRecurring, 
  currencyCode 
}) {
  const currencySymbol = CURRENCIES.find(c => c.code === currencyCode)?.symbol || '$';
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [form, setForm] = useState({
    title: '',
    amount: '',
    type: 'expense',
    category: 'Utilities',
    frequency: 'Monthly',
    nextDueDate: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount) return;

    onAddRecurring({
      id: `rec-${Date.now()}`,
      title: form.title.trim(),
      amount: parseFloat(form.amount),
      type: form.type,
      category: form.category,
      frequency: form.frequency,
      nextDueDate: form.nextDueDate
    });

    setIsModalOpen(false);
    setForm({
      title: '',
      amount: '',
      type: 'expense',
      category: 'Utilities',
      frequency: 'Monthly',
      nextDueDate: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <div className="glass-card p-6 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100 light:text-slate-900 flex items-center gap-2">
            <Repeat className="w-5 h-5 text-purple-400" />
            <span>Recurring Transactions & Subscriptions</span>
          </h2>
          <p className="text-xs text-slate-400 light:text-slate-500">
            Manage scheduled bills, salary deposits, and streaming subscriptions.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/20 hover:scale-[1.02] transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Subscription / Bill</span>
        </button>
      </div>

      {recurringItems.length === 0 ? (
        <div className="py-12 text-center text-slate-500">
          No recurring items configured. Add your bills or subscriptions above!
        </div>
      ) : (
        <div className="space-y-3">
          {recurringItems.map((item) => {
            const isIncome = item.type === 'income';

            return (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 rounded-xl border border-slate-800 light:border-slate-200/80 bg-slate-900/50 light:bg-white/60 hover:bg-slate-800/60 transition-all group"
              >
                <div className="flex items-center space-x-3.5">
                  <div className={`p-2.5 rounded-xl text-white ${isIncome ? 'bg-emerald-600' : 'bg-purple-600'}`}>
                    {isIncome ? <ArrowUpRight className="w-5 h-5" /> : <Repeat className="w-5 h-5" />}
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-100 light:text-slate-900">{item.title}</h4>
                    <div className="flex items-center space-x-2 text-xs text-slate-400 light:text-slate-500 mt-0.5">
                      <span className="px-2 py-0.5 rounded bg-slate-800 light:bg-slate-200 text-[11px] font-medium">
                        {item.category}
                      </span>
                      <span>•</span>
                      <span>{item.frequency}</span>
                      <span>•</span>
                      <span>Next due: {item.nextDueDate}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span className={`text-base font-extrabold ${isIncome ? 'text-emerald-400' : 'text-purple-400'}`}>
                    {isIncome ? '+' : '-'}{currencySymbol}{item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>

                  <button
                    onClick={() => onLogRecurringNow(item)}
                    className="flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/30 transition-all"
                    title="Post into active ledger now"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Log Entry Now</span>
                  </button>

                  <button
                    onClick={() => onDeleteRecurring(item.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="glass-card w-full max-w-md p-6 bg-slate-900 light:bg-white border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white light:text-slate-900">Add Recurring Subscription</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Service / Bill Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Netflix, Rent, Internet"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm"
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Amount ({currencySymbol})</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="29.99"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.name} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Frequency</label>
                  <select
                    value={form.frequency}
                    onChange={(e) => setForm({ ...form, frequency: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm"
                  >
                    <option value="Weekly">Weekly</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Yearly">Yearly</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Next Due Date</label>
                <input
                  type="date"
                  value={form.nextDueDate}
                  onChange={(e) => setForm({ ...form, nextDueDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm"
                />
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-purple-600 text-white"
                >
                  Save Subscription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
