import React, { useState } from 'react';
import { PieChart, AlertCircle, Edit2, Check, DollarSign } from 'lucide-react';
import { CATEGORIES, CURRENCIES } from '../mockData';

export default function BudgetOverview({ 
  budgets, 
  transactions, 
  onUpdateBudget, 
  currencyCode 
}) {
  const currencySymbol = CURRENCIES.find(c => c.code === currencyCode)?.symbol || '$';
  const [editingCategory, setEditingCategory] = useState(null);
  const [tempLimit, setTempLimit] = useState('');

  // Calculate actual spending per category
  const categorySpending = {};
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      categorySpending[t.category] = (categorySpending[t.category] || 0) + Number(t.amount);
    });

  const handleStartEdit = (budget) => {
    setEditingCategory(budget.category);
    setTempLimit(budget.limit.toString());
  };

  const handleSaveEdit = (category) => {
    const limitNum = parseFloat(tempLimit);
    if (!isNaN(limitNum) && limitNum >= 0) {
      onUpdateBudget(category, limitNum);
    }
    setEditingCategory(null);
  };

  return (
    <div className="glass-card p-6 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100 light:text-slate-900 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-indigo-400" />
            <span>Category Budget Planner & Monitoring</span>
          </h2>
          <p className="text-xs text-slate-400 light:text-slate-500">
            Set monthly spending limits and monitor budget utilization thresholds.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {budgets.map((b) => {
          const actualSpent = categorySpending[b.category] || 0;
          const percentage = b.limit > 0 ? Math.min(100, Math.round((actualSpent / b.limit) * 100)) : 0;
          const isOverBudget = actualSpent > b.limit;
          const isNearLimit = actualSpent >= b.limit * 0.8 && !isOverBudget;

          const categoryObj = CATEGORIES.find(c => c.name === b.category);
          const color = categoryObj ? categoryObj.color : '#6366f1';

          let progressBg = 'bg-emerald-500';
          if (isOverBudget) progressBg = 'bg-rose-500';
          else if (isNearLimit) progressBg = 'bg-amber-500';

          return (
            <div
              key={b.category}
              className="p-4 rounded-xl border border-slate-800 light:border-slate-200/80 bg-slate-900/40 light:bg-white/60 relative overflow-hidden group hover:border-slate-700 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-sm font-bold text-slate-100 light:text-slate-900">{b.category}</span>
                </div>

                {editingCategory === b.category ? (
                  <div className="flex items-center space-x-1">
                    <input
                      type="number"
                      value={tempLimit}
                      onChange={(e) => setTempLimit(e.target.value)}
                      className="w-20 px-2 py-0.5 text-xs font-bold rounded border border-indigo-500 bg-slate-800 text-white focus:outline-none"
                    />
                    <button
                      onClick={() => handleSaveEdit(b.category)}
                      className="p-1 text-emerald-400 hover:text-emerald-300"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleStartEdit(b)}
                    className="flex items-center space-x-1 text-xs text-slate-400 hover:text-indigo-400 transition-colors opacity-70 group-hover:opacity-100"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Set Limit</span>
                  </button>
                )}
              </div>

              {/* Numbers Row */}
              <div className="flex items-baseline justify-between mb-2">
                <div>
                  <span className="text-xs text-slate-400 light:text-slate-500">Spent: </span>
                  <span className={`text-sm font-extrabold ${isOverBudget ? 'text-rose-400' : 'text-slate-200 light:text-slate-800'}`}>
                    {currencySymbol}{actualSpent.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 light:text-slate-500">Limit: </span>
                  <span className="text-sm font-bold text-slate-300 light:text-slate-700">
                    {currencySymbol}{b.limit.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-slate-800 light:bg-slate-200 overflow-hidden mb-2">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${progressBg}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>

              {/* Percentage & Status */}
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{percentage}% Used</span>
                {isOverBudget && (
                  <span className="flex items-center space-x-1 text-rose-400 font-medium">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>+${(actualSpent - b.limit).toFixed(0)} over</span>
                  </span>
                )}
                {isNearLimit && (
                  <span className="text-amber-400 font-medium">Near limit</span>
                )}
                {!isOverBudget && !isNearLimit && (
                  <span className="text-emerald-400 font-medium">${(b.limit - actualSpent).toFixed(0)} left</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
