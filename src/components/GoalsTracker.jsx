import React, { useState } from 'react';
import { Target, Plus, Check, Trophy, Sparkles, X, DollarSign } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CURRENCIES } from '../mockData';

export default function GoalsTracker({ 
  goals, 
  onAddGoal, 
  onAddDeposit, 
  onDeleteGoal, 
  currencyCode 
}) {
  const currencySymbol = CURRENCIES.find(c => c.code === currencyCode)?.symbol || '$';
  const [isNewGoalModalOpen, setIsNewGoalModalOpen] = useState(false);
  const [depositGoalId, setDepositGoalId] = useState(null);
  const [depositAmount, setDepositAmount] = useState('');

  const [newGoal, setNewGoal] = useState({
    title: '',
    targetAmount: '',
    currentAmount: '',
    targetDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    category: 'Savings',
    color: '#6366f1'
  });

  const handleCreateGoal = (e) => {
    e.preventDefault();
    if (!newGoal.title || !newGoal.targetAmount) return;

    onAddGoal({
      id: `goal-${Date.now()}`,
      title: newGoal.title.trim(),
      targetAmount: parseFloat(newGoal.targetAmount),
      currentAmount: parseFloat(newGoal.currentAmount || 0),
      targetDate: newGoal.targetDate,
      category: newGoal.category,
      color: newGoal.color
    });

    setIsNewGoalModalOpen(false);
    setNewGoal({
      title: '',
      targetAmount: '',
      currentAmount: '',
      targetDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      category: 'Savings',
      color: '#6366f1'
    });
  };

  const handleDepositSubmit = (e) => {
    e.preventDefault();
    const val = parseFloat(depositAmount);
    if (isNaN(val) || val <= 0) return;

    const targetGoal = goals.find(g => g.id === depositGoalId);
    const newTotal = (targetGoal?.currentAmount || 0) + val;

    onAddDeposit(depositGoalId, val);

    // Trigger confetti celebration if target reached!
    if (targetGoal && newTotal >= targetGoal.targetAmount) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    setDepositGoalId(null);
    setDepositAmount('');
  };

  return (
    <div className="glass-card p-6 mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100 light:text-slate-900 flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-400" />
            <span>Financial Savings Goals & Milestones</span>
          </h2>
          <p className="text-xs text-slate-400 light:text-slate-500">
            Track and fund your long-term savings objectives.
          </p>
        </div>

        <button
          onClick={() => setIsNewGoalModalOpen(true)}
          className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20 hover:scale-[1.02] transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Goal</span>
        </button>
      </div>

      {/* Goals Grid */}
      {goals.length === 0 ? (
        <div className="py-12 text-center text-slate-500">
          No financial goals defined yet. Create your first goal above!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {goals.map((g) => {
            const percentage = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100));
            const isCompleted = g.currentAmount >= g.targetAmount;

            return (
              <div
                key={g.id}
                className="p-5 rounded-2xl border border-slate-800 light:border-slate-200/80 bg-slate-900/40 light:bg-white/60 relative overflow-hidden group hover:border-slate-700 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 light:bg-slate-200 text-slate-300 light:text-slate-700">
                      {g.category}
                    </span>
                    {isCompleted ? (
                      <span className="flex items-center space-x-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                        <Trophy className="w-3.5 h-3.5" />
                        <span>Completed!</span>
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">Target: {g.targetDate}</span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-100 light:text-slate-900 mb-1">{g.title}</h3>

                  <div className="flex items-baseline justify-between mb-2">
                    <span className="text-2xl font-extrabold text-indigo-400">
                      {currencySymbol}{g.currentAmount.toLocaleString()}
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      of {currencySymbol}{g.targetAmount.toLocaleString()}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-2.5 rounded-full bg-slate-800 light:bg-slate-200 overflow-hidden mb-3">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${isCompleted ? 'bg-emerald-500' : 'bg-gradient-to-r from-indigo-500 to-purple-500'}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                    <span>{percentage}% Saved</span>
                    <span>{currencySymbol}{(g.targetAmount - g.currentAmount > 0 ? g.targetAmount - g.currentAmount : 0).toLocaleString()} remaining</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2 pt-3 border-t border-slate-800 light:border-slate-200">
                  <button
                    onClick={() => setDepositGoalId(g.id)}
                    className="flex-1 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 transition-all text-center"
                  >
                    + Add Deposit
                  </button>
                  <button
                    onClick={() => onDeleteGoal(g.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* New Goal Modal */}
      {isNewGoalModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="glass-card w-full max-w-md p-6 bg-slate-900 light:bg-white border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white light:text-slate-900">Create Financial Goal</h3>
              <button onClick={() => setIsNewGoalModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateGoal} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Goal Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Emergency Fund, New Laptop"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Target Amount ({currencySymbol})</label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="5000"
                    value={newGoal.targetAmount}
                    onChange={(e) => setNewGoal({ ...newGoal, targetAmount: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Current Saved</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={newGoal.currentAmount}
                    onChange={(e) => setNewGoal({ ...newGoal, currentAmount: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Target Date</label>
                <input
                  type="date"
                  value={newGoal.targetDate}
                  onChange={(e) => setNewGoal({ ...newGoal, targetDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm"
                />
              </div>
              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsNewGoalModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white"
                >
                  Save Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Deposit Modal */}
      {depositGoalId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="glass-card w-full max-w-xs p-6 bg-slate-900 border border-slate-700">
            <h3 className="text-base font-bold text-white mb-3">Add Deposit to Goal</h3>
            <form onSubmit={handleDepositSubmit} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Deposit Amount ({currencySymbol})</label>
                <input
                  type="number"
                  required
                  step="0.01"
                  min="0.01"
                  autoFocus
                  placeholder="250.00"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white font-bold"
                />
              </div>
              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDepositGoalId(null)}
                  className="px-3 py-1.5 text-xs text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white"
                >
                  Confirm Deposit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
