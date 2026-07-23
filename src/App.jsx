import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import DesktopHeader from './components/DesktopHeader';
import HomeDashboard from './components/HomeDashboard';
import TransactionList from './components/TransactionList';
import BudgetOverview from './components/BudgetOverview';
import AnalyticsCharts from './components/AnalyticsCharts';
import GoalsTracker from './components/GoalsTracker';
import RecurringManager from './components/RecurringManager';
import DataSettings from './components/DataSettings';
import QuickAddModal from './components/QuickAddModal';

import { 
  INITIAL_TRANSACTIONS, 
  INITIAL_BUDGETS, 
  INITIAL_GOALS, 
  INITIAL_RECURRING 
} from './mockData';

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('wealthpulse_txs');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem('wealthpulse_budgets');
    return saved ? JSON.parse(saved) : INITIAL_BUDGETS;
  });

  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('wealthpulse_goals');
    return saved ? JSON.parse(saved) : INITIAL_GOALS;
  });

  const [recurring, setRecurring] = useState(() => {
    const saved = localStorage.getItem('wealthpulse_recurring');
    return saved ? JSON.parse(saved) : INITIAL_RECURRING;
  });

  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem('wealthpulse_currency') || 'USD';
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('wealthpulse_theme') || 'dark';
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem('wealthpulse_txs', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('wealthpulse_budgets', JSON.stringify(budgets));
  }, [budgets]);

  useEffect(() => {
    localStorage.setItem('wealthpulse_goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('wealthpulse_recurring', JSON.stringify(recurring));
  }, [recurring]);

  useEffect(() => {
    localStorage.setItem('wealthpulse_currency', currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem('wealthpulse_theme', theme);
    document.body.className = theme;
  }, [theme]);

  // Actions
  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSaveTransaction = (tx) => {
    setTransactions(prev => {
      const exists = prev.some(t => t.id === tx.id);
      if (exists) {
        return prev.map(t => t.id === tx.id ? tx : t);
      } else {
        return [tx, ...prev];
      }
    });
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const handleOpenEdit = (tx) => {
    setEditingTransaction(tx);
    setIsQuickAddOpen(true);
  };

  const handleUpdateBudget = (category, limit) => {
    setBudgets(prev => prev.map(b => b.category === category ? { ...b, limit } : b));
  };

  const handleAddGoal = (newGoal) => {
    setGoals(prev => [newGoal, ...prev]);
  };

  const handleAddDeposit = (goalId, amount) => {
    setGoals(prev => prev.map(g => g.id === goalId ? { ...g, currentAmount: g.currentAmount + amount } : g));
  };

  const handleDeleteGoal = (goalId) => {
    setGoals(prev => prev.filter(g => g.id !== goalId));
  };

  const handleAddRecurring = (item) => {
    setRecurring(prev => [item, ...prev]);
  };

  const handleLogRecurringNow = (item) => {
    const newTx = {
      id: `tx-${Date.now()}`,
      title: item.title,
      amount: item.amount,
      type: item.type,
      category: item.category,
      date: new Date().toISOString().split('T')[0],
      paymentMethod: 'Bank Transfer',
      notes: `Auto-logged from ${item.frequency} bill`,
      isRecurring: true
    };
    setTransactions(prev => [newTx, ...prev]);
    alert(`Logged "${item.title}" into active ledger!`);
  };

  const handleDeleteRecurring = (id) => {
    setRecurring(prev => prev.filter(r => r.id !== id));
  };

  const handleImportJSON = (data) => {
    if (data.transactions) setTransactions(data.transactions);
    if (data.budgets) setBudgets(data.budgets);
    if (data.goals) setGoals(data.goals);
    if (data.recurring) setRecurring(data.recurring);
  };

  const handleResetData = () => {
    setTransactions([]);
    setBudgets([]);
    setGoals([]);
    setRecurring([]);
  };

  const handleSeedSampleData = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setBudgets(INITIAL_BUDGETS);
    setGoals(INITIAL_GOALS);
    setRecurring(INITIAL_RECURRING);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-950 light:bg-slate-50 transition-colors">
      {/* Desktop Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        toggleTheme={toggleTheme}
        currency={currency}
        setCurrency={setCurrency}
        onOpenQuickAdd={() => { setEditingTransaction(null); setIsQuickAddOpen(true); }}
        transactionCount={transactions.length}
      />

      {/* Mobile / Tablet Header */}
      <DesktopHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        toggleTheme={toggleTheme}
        currency={currency}
        setCurrency={setCurrency}
        onOpenQuickAdd={() => { setEditingTransaction(null); setIsQuickAddOpen(true); }}
      />

      {/* Main Desktop Workspace Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-[1600px] w-full mx-auto">
        {activeTab === 'dashboard' && (
          <HomeDashboard
            transactions={transactions}
            budgets={budgets}
            goals={goals}
            recurring={recurring}
            currencyCode={currency}
            onOpenQuickAdd={() => { setEditingTransaction(null); setIsQuickAddOpen(true); }}
            onNavigateTab={setActiveTab}
            onEditTransaction={handleOpenEdit}
            onDeleteTransaction={handleDeleteTransaction}
            onUpdateBudget={handleUpdateBudget}
            onAddGoal={handleAddGoal}
            onAddDeposit={handleAddDeposit}
            onDeleteGoal={handleDeleteGoal}
          />
        )}

        {activeTab === 'transactions' && (
          <TransactionList
            transactions={transactions}
            onEdit={handleOpenEdit}
            onDelete={handleDeleteTransaction}
            currencyCode={currency}
            onOpenAddModal={() => { setEditingTransaction(null); setIsQuickAddOpen(true); }}
          />
        )}

        {activeTab === 'budgets' && (
          <div className="space-y-6">
            <BudgetOverview
              budgets={budgets}
              transactions={transactions}
              onUpdateBudget={handleUpdateBudget}
              currencyCode={currency}
            />
          </div>
        )}

        {activeTab === 'analytics' && (
          <AnalyticsCharts
            transactions={transactions}
            currencyCode={currency}
          />
        )}

        {activeTab === 'goals' && (
          <div className="space-y-6">
            <GoalsTracker
              goals={goals}
              onAddGoal={handleAddGoal}
              onAddDeposit={handleAddDeposit}
              onDeleteGoal={handleDeleteGoal}
              currencyCode={currency}
            />
            <RecurringManager
              recurringItems={recurring}
              onAddRecurring={handleAddRecurring}
              onLogRecurringNow={handleLogRecurringNow}
              onDeleteRecurring={handleDeleteRecurring}
              currencyCode={currency}
            />
          </div>
        )}

        {activeTab === 'settings' && (
          <DataSettings
            transactions={transactions}
            budgets={budgets}
            goals={goals}
            recurring={recurring}
            currency={currency}
            onImportJSON={handleImportJSON}
            onResetData={handleResetData}
            onSeedSampleData={handleSeedSampleData}
          />
        )}
      </main>

      {/* Modal */}
      <QuickAddModal
        isOpen={isQuickAddOpen}
        onClose={() => { setIsQuickAddOpen(false); setEditingTransaction(null); }}
        onSave={handleSaveTransaction}
        editingTransaction={editingTransaction}
        currencyCode={currency}
      />
    </div>
  );
}
