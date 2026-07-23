import React from 'react';
import { 
  Wallet, 
  LayoutDashboard, 
  Receipt, 
  PieChart, 
  BarChart3, 
  Target, 
  Sliders, 
  Plus, 
  Sun, 
  Moon, 
  ShieldCheck 
} from 'lucide-react';
import { CURRENCIES } from '../mockData';

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  theme, 
  toggleTheme, 
  currency, 
  setCurrency, 
  onOpenQuickAdd,
  transactionCount
}) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transaction Ledger', icon: Receipt, badge: transactionCount },
    { id: 'budgets', label: 'Category Budgets', icon: PieChart },
    { id: 'analytics', label: 'Visual Analytics', icon: BarChart3 },
    { id: 'goals', label: 'Goals & Subscriptions', icon: Target },
    { id: 'settings', label: 'Data & Settings', icon: Sliders },
  ];

  return (
    <aside className="w-64 xl:w-72 shrink-0 hidden lg:flex flex-col justify-between h-screen sticky top-0 border-r border-slate-800/80 light:border-slate-200/80 bg-slate-950/90 light:bg-white/90 backdrop-blur-xl p-6 z-30 select-none">
      {/* Top Branding & Quick Add */}
      <div className="space-y-7">
        <div className="flex items-center space-x-3.5 px-1">
          <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 text-white shadow-xl shadow-indigo-500/25">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight gradient-text">WealthPulse</h1>
            <p className="text-xs font-medium text-slate-400 light:text-slate-500 leading-snug mt-0.5">
              Personal Financial Suite
            </p>
          </div>
        </div>

        {/* Quick Add CTA */}
        <button
          onClick={onOpenQuickAdd}
          className="w-full py-3.5 px-5 rounded-2xl font-bold text-sm bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-2.5"
        >
          <Plus className="w-5 h-5" />
          <span>New Transaction</span>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="space-y-2">
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 light:text-slate-500 px-3 mb-3">
            Main Navigation
          </span>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold transition-all group ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 font-bold'
                    : 'text-slate-400 light:text-slate-600 hover:text-slate-100 light:hover:text-slate-900 hover:bg-slate-800/60 light:hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-800 light:bg-slate-200 text-slate-400'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Desktop Utilities Footer */}
      <div className="space-y-4 pt-5 border-t border-slate-800/80 light:border-slate-200">
        {/* Currency Switcher */}
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-semibold text-slate-400 light:text-slate-500">Currency</span>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="text-xs font-bold py-1.5 px-3 rounded-xl border border-slate-700 light:border-slate-300 bg-slate-800 light:bg-slate-100 text-slate-200 light:text-slate-800 focus:outline-none cursor-pointer"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.symbol} {c.code}
              </option>
            ))}
          </select>
        </div>

        {/* Theme Toggle */}
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-semibold text-slate-400 light:text-slate-500">Appearance</span>
          <button
            onClick={toggleTheme}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-xl border border-slate-700 light:border-slate-300 bg-slate-800 light:bg-slate-100 text-slate-300 light:text-slate-700 hover:text-indigo-400 text-xs font-bold transition-colors"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span>Dark Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600" />
                <span>Light Mode</span>
              </>
            )}
          </button>
        </div>

        {/* Client Privacy Badge */}
        <div className="flex items-center space-x-2.5 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span className="text-xs font-semibold">100% Offline Secured</span>
        </div>
      </div>
    </aside>
  );
}
