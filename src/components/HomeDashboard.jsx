import React from 'react';
import { 
  Plus, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Zap, 
  ChevronRight,
  PieChart as PieIcon,
  Activity
} from 'lucide-react';
import { CATEGORIES, CURRENCIES } from '../mockData';
import AnalyticsCharts from './AnalyticsCharts';
import TransactionList from './TransactionList';

export default function HomeDashboard({ 
  transactions, 
  budgets, 
  currencyCode, 
  onOpenQuickAdd, 
  onNavigateTab,
  onEditTransaction,
  onDeleteTransaction
}) {
  const currencySymbol = CURRENCIES.find(c => c.code === currencyCode)?.symbol || '$';

  // Compute month summary
  const now = new Date();
  const currentMonthTx = transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  const totalIncome = currentMonthTx
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const totalExpense = currentMonthTx
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const safeToSpend = totalIncome - totalExpense;
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const daysLeft = daysInMonth - now.getDate() + 1;
  const dailyAllowance = safeToSpend > 0 ? (safeToSpend / Math.max(1, daysLeft)).toFixed(2) : '0.00';

  const totalBudgetLimit = budgets.reduce((acc, b) => acc + Number(b.limit), 0);
  const budgetUsagePercent = totalBudgetLimit > 0 ? Math.round((totalExpense / totalBudgetLimit) * 100) : 0;

  // Category spending
  const categorySpending = {};
  currentMonthTx.filter(t => t.type === 'expense').forEach(t => {
    categorySpending[t.category] = (categorySpending[t.category] || 0) + Number(t.amount);
  });

  return (
    <div className="space-y-8 mb-10 max-w-[1600px] mx-auto">
      {/* Desktop Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-2">
        <div className="space-y-1">
          <h1 className="text-2xl xl:text-3xl font-black tracking-tight text-slate-100 light:text-slate-900 leading-snug">
            Executive Financial Dashboard
          </h1>
          <p className="text-xs xl:text-sm text-slate-400 light:text-slate-500 leading-relaxed max-w-3xl">
            Real-time tracking of total liquidity, category budgets, cashflow trajectory, and transaction logs.
          </p>
        </div>

        <div className="flex items-center space-x-3.5 shrink-0">
          <button
            onClick={() => onNavigateTab('analytics')}
            className="hidden sm:flex items-center space-x-2 px-4.5 py-3 rounded-2xl font-bold text-xs bg-slate-800/80 light:bg-slate-100 hover:bg-slate-700 text-slate-200 light:text-slate-800 border border-slate-700/80 light:border-slate-300 transition-all shadow-sm"
          >
            <Activity className="w-4 h-4 text-indigo-400" />
            <span>Full Analytics</span>
          </button>

          <button
            onClick={onOpenQuickAdd}
            className="flex items-center justify-center space-x-2.5 px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-xl shadow-indigo-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Plus className="w-5 h-5" />
            <span>Quick Log Transaction</span>
          </button>
        </div>
      </div>

      {/* Top Desktop Row: 4 Widescreen Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* Card 1: Safe to Spend */}
        <div className="glass-card p-7 bg-gradient-to-br from-indigo-900/60 via-purple-900/40 to-slate-900/80 border-indigo-500/30 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">Safe-to-Spend Balance</span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-bold">
              {daysLeft} days left
            </span>
          </div>
          <div className="text-3xl xl:text-4xl font-black text-white tracking-tight mb-3">
            {currencySymbol}{safeToSpend.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
          <p className="text-xs text-indigo-200/80 leading-relaxed">
            Suggested: <strong className="text-white">{currencySymbol}{dailyAllowance} / day</strong> to stay within target limit.
          </p>
        </div>

        {/* Card 2: Total Inflow */}
        <div className="glass-card p-7 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Monthly Inflow (Income)</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <ArrowUpRight className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="text-3xl xl:text-4xl font-black text-emerald-400 tracking-tight mb-3">
            +{currencySymbol}{totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">Total recorded deposits this month</p>
        </div>

        {/* Card 3: Total Outflow */}
        <div className="glass-card p-7 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Monthly Outflow (Expenses)</span>
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400">
              <ArrowDownLeft className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="text-3xl xl:text-4xl font-black text-rose-400 tracking-tight mb-3">
            -{currencySymbol}{totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">Total paid expenditures this month</p>
        </div>

        {/* Card 4: Budget Utilization */}
        <div className="glass-card p-7 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Budget Utilization</span>
            <div className={`p-2 rounded-xl ${budgetUsagePercent > 100 ? 'bg-rose-500/20 text-rose-400' : 'bg-indigo-500/20 text-indigo-400'}`}>
              <Zap className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="text-3xl xl:text-4xl font-black text-slate-100 light:text-slate-900 tracking-tight mb-3">
            {budgetUsagePercent}%
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-800 light:bg-slate-200 overflow-hidden mt-1">
            <div
              className={`h-full rounded-full transition-all ${budgetUsagePercent > 100 ? 'bg-rose-500' : budgetUsagePercent > 80 ? 'bg-amber-500' : 'bg-emerald-500'}`}
              style={{ width: `${Math.min(100, budgetUsagePercent)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Middle Widescreen Row: Desktop Charts & Category Breakdown */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left 2 Columns: Cashflow & Spending Visual Charts */}
        <div className="xl:col-span-2 space-y-8">
          <AnalyticsCharts transactions={transactions} currencyCode={currencyCode} />
        </div>

        {/* Right 1 Column: Category Budget Status Widget */}
        <div className="space-y-8">
          <div className="glass-card p-7">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-bold text-slate-100 light:text-slate-900 flex items-center gap-2">
                <PieIcon className="w-4.5 h-4.5 text-indigo-400" />
                <span>Active Category Budgets</span>
              </h3>
              <button
                onClick={() => onNavigateTab('budgets')}
                className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                <span>Manage</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 max-h-[460px] overflow-y-auto pr-2">
              {budgets.map((b) => {
                const spent = categorySpending[b.category] || 0;
                const pct = b.limit > 0 ? Math.min(100, Math.round((spent / b.limit) * 100)) : 0;
                const catObj = CATEGORIES.find(c => c.name === b.category);

                return (
                  <div key={b.category} className="p-4 rounded-2xl bg-slate-900/60 light:bg-slate-100/60 border border-slate-800 light:border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <span className="text-base">{catObj?.emoji || '📦'}</span>
                        <span className="text-xs font-bold text-slate-200 light:text-slate-800">{b.category}</span>
                      </div>
                      <span className="text-xs font-bold text-slate-300 light:text-slate-700">
                        {currencySymbol}{spent.toFixed(0)} / {currencySymbol}{b.limit}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 light:bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: pct > 100 ? '#f43f5e' : pct > 80 ? '#f59e0b' : catObj?.color || '#6366f1'
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Transaction Ledger Table */}
      <TransactionList
        transactions={transactions}
        onEdit={onEditTransaction}
        onDelete={onDeleteTransaction}
        currencyCode={currencyCode}
        onOpenAddModal={onOpenQuickAdd}
      />
    </div>
  );
}
