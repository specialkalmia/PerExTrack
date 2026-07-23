import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  PieChart as PieIcon, 
  PiggyBank, 
  AlertTriangle 
} from 'lucide-react';
import { CURRENCIES } from '../mockData';

export default function KPICards({ transactions, budgets, currencyCode }) {
  const currencySymbol = CURRENCIES.find(c => c.code === currencyCode)?.symbol || '$';

  // Calculate totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const netSavings = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? Math.max(0, ((netSavings / totalIncome) * 100)).toFixed(1) : 0;

  // Calculate total budget vs total actual expenses
  const totalBudget = budgets.reduce((acc, b) => acc + Number(b.limit), 0);
  const budgetUsageRate = totalBudget > 0 ? ((totalExpense / totalBudget) * 100).toFixed(1) : 0;

  const cards = [
    {
      title: 'Total Inflow (Income)',
      amount: `${currencySymbol}${totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: TrendingUp,
      color: 'from-emerald-500 to-teal-600',
      badge: '+ Income',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      subtext: `${transactions.filter(t => t.type === 'income').length} total deposits`
    },
    {
      title: 'Total Outflow (Expenses)',
      amount: `${currencySymbol}${totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: TrendingDown,
      color: 'from-rose-500 to-pink-600',
      badge: '- Outflow',
      badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      subtext: `${transactions.filter(t => t.type === 'expense').length} paid expenses`
    },
    {
      title: 'Net Savings',
      amount: `${currencySymbol}${netSavings.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: PiggyBank,
      color: netSavings >= 0 ? 'from-indigo-500 to-purple-600' : 'from-amber-500 to-rose-600',
      badge: `${savingsRate}% Saved`,
      badgeColor: netSavings >= 0 ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      subtext: netSavings >= 0 ? 'Positive Cash Flow' : 'Deficit Spending Alert'
    },
    {
      title: 'Budget Health Utilization',
      amount: `${budgetUsageRate}%`,
      icon: budgetUsageRate > 100 ? AlertTriangle : PieIcon,
      color: budgetUsageRate > 100 ? 'from-rose-600 to-red-700' : budgetUsageRate > 80 ? 'from-amber-500 to-orange-600' : 'from-cyan-500 to-blue-600',
      badge: budgetUsageRate > 100 ? 'Over Budget' : budgetUsageRate > 80 ? 'Near Ceiling' : 'Healthy',
      badgeColor: budgetUsageRate > 100 ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : budgetUsageRate > 80 ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
      subtext: `Target limit: ${currencySymbol}${totalBudget.toLocaleString()}`
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div key={idx} className="glass-card p-5 relative overflow-hidden group">
            {/* Background Glow Accent */}
            <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-gradient-to-br ${card.color} opacity-10 group-hover:opacity-20 transition-all blur-xl`} />

            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 light:text-slate-500">
                {card.title}
              </span>
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium border ${card.badgeColor}`}>
                {card.badge}
              </span>
            </div>

            <div className="flex items-baseline space-x-2 mb-2">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-100 light:text-slate-900">
                {card.amount}
              </h3>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-700/40 light:border-slate-200/60 text-xs text-slate-400 light:text-slate-500">
              <span>{card.subtext}</span>
              <div className={`p-1.5 rounded-lg bg-gradient-to-br ${card.color} text-white shadow-sm`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
