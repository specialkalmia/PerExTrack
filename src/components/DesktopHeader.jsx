import React from 'react';
import { Wallet, Plus, Sun, Moon, Menu } from 'lucide-react';
import { CURRENCIES } from '../mockData';

export default function DesktopHeader({ 
  activeTab, 
  setActiveTab, 
  theme, 
  toggleTheme, 
  currency, 
  setCurrency, 
  onOpenQuickAdd 
}) {
  return (
    <header className="lg:hidden sticky top-0 z-30 backdrop-blur-xl border-b border-slate-800 light:border-slate-200 bg-slate-950/90 light:bg-white/90">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-indigo-500 to-pink-500 text-white">
            <Wallet className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-lg gradient-text">WealthPulse</span>
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="text-xs font-bold py-1.5 px-2 rounded-xl border border-slate-700 bg-slate-800 text-white"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>{c.symbol} {c.code}</option>
            ))}
          </select>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-slate-700 bg-slate-800 text-amber-400"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenQuickAdd}
            className="p-2 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center space-x-1"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Navigation Pills on Mobile */}
      <div className="flex space-x-1 overflow-x-auto px-4 py-2 border-t border-slate-800 light:border-slate-200 no-scrollbar">
        {[
          { id: 'dashboard', label: 'Dashboard' },
          { id: 'transactions', label: 'Ledger' },
          { id: 'budgets', label: 'Budgets' },
          { id: 'analytics', label: 'Analytics' },
          { id: 'goals', label: 'Goals' },
          { id: 'settings', label: 'Settings' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === item.id ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
}
