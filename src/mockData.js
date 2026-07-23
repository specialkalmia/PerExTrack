export const CATEGORIES = [
  { name: 'Food & Dining', emoji: '🍔', color: '#ec4899', icon: 'Utensils' },
  { name: 'Housing & Rent', emoji: '🏠', color: '#6366f1', icon: 'Home' },
  { name: 'Transport & Gas', emoji: '🚗', color: '#3b82f6', icon: 'Car' },
  { name: 'Bills & Utilities', emoji: '⚡', color: '#eab308', icon: 'Zap' },
  { name: 'Shopping', emoji: '🛍️', color: '#f43f5e', icon: 'ShoppingBag' },
  { name: 'Fun & Movies', emoji: '🎬', color: '#a855f7', icon: 'Tv' },
  { name: 'Health & Gym', emoji: '🏋️', color: '#10b981', icon: 'HeartPulse' },
  { name: 'Salary', emoji: '💰', color: '#22c55e', icon: 'Briefcase' },
  { name: 'Freelance', emoji: '💻', color: '#8b5cf6', icon: 'Laptop' },
  { name: 'Investments', emoji: '📈', color: '#14b8a6', icon: 'TrendingUp' },
  { name: 'Other', emoji: '📦', color: '#64748b', icon: 'MoreHorizontal' },
];

export const PAYMENT_METHODS = [
  'Credit Card',
  'Debit Card',
  'Cash',
  'Bank Transfer',
  'Apple/Google Pay'
];

export const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
];

export const PRESET_AMOUNTS = [
  { label: '☕ $5 Coffee', amount: 5, category: 'Food & Dining', title: 'Morning Coffee' },
  { label: '🥗 $15 Lunch', amount: 15, category: 'Food & Dining', title: 'Lunch Meal' },
  { label: '⛽ $40 Fuel', amount: 40, category: 'Transport & Gas', title: 'Gas Refill' },
  { label: '🛒 $80 Groceries', amount: 80, category: 'Food & Dining', title: 'Weekly Groceries' },
];

export const INITIAL_TRANSACTIONS = [
  {
    id: 'tx-1',
    title: 'Monthly Salary Deposit',
    amount: 4800.00,
    type: 'income',
    category: 'Salary',
    date: '2026-07-01',
    paymentMethod: 'Bank Transfer',
    notes: 'Direct deposit salary'
  },
  {
    id: 'tx-2',
    title: 'Apartment Rent',
    amount: 1450.00,
    type: 'expense',
    category: 'Housing & Rent',
    date: '2026-07-02',
    paymentMethod: 'Bank Transfer',
    notes: 'July rent payment'
  },
  {
    id: 'tx-3',
    title: 'Supermarket Groceries',
    amount: 135.20,
    type: 'expense',
    category: 'Food & Dining',
    date: '2026-07-05',
    paymentMethod: 'Credit Card',
    notes: 'Weekly fresh food'
  },
  {
    id: 'tx-4',
    title: 'Freelance Design Project',
    amount: 950.00,
    type: 'income',
    category: 'Freelance',
    date: '2026-07-10',
    paymentMethod: 'Bank Transfer',
    notes: 'Website design milestone'
  },
  {
    id: 'tx-5',
    title: 'Electric & Fiber Internet',
    amount: 145.00,
    type: 'expense',
    category: 'Bills & Utilities',
    date: '2026-07-12',
    paymentMethod: 'Credit Card',
    notes: 'Monthly home utilities'
  },
  {
    id: 'tx-6',
    title: 'Car Fuel Tank',
    amount: 52.00,
    type: 'expense',
    category: 'Transport & Gas',
    date: '2026-07-15',
    paymentMethod: 'Debit Card',
    notes: 'Full tank refill'
  },
  {
    id: 'tx-7',
    title: 'Weekend Movie & Snacks',
    amount: 38.50,
    type: 'expense',
    category: 'Fun & Movies',
    date: '2026-07-19',
    paymentMethod: 'Apple/Google Pay',
    notes: 'Cinema tickets'
  }
];

export const INITIAL_BUDGETS = [
  { category: 'Food & Dining', limit: 500 },
  { category: 'Housing & Rent', limit: 1500 },
  { category: 'Transport & Gas', limit: 250 },
  { category: 'Bills & Utilities', limit: 200 },
  { category: 'Shopping', limit: 300 },
  { category: 'Fun & Movies', limit: 150 },
];

export const INITIAL_GOALS = [
  {
    id: 'goal-1',
    title: 'Emergency Cushion Fund',
    targetAmount: 5000,
    currentAmount: 3800,
    targetDate: '2026-12-31',
    category: 'Savings',
    color: '#10b981'
  },
  {
    id: 'goal-2',
    title: 'Beach Trip Vacation',
    targetAmount: 2000,
    currentAmount: 1450,
    targetDate: '2026-11-15',
    category: 'Travel',
    color: '#ec4899'
  }
];

export const INITIAL_RECURRING = [
  {
    id: 'rec-1',
    title: 'Netflix & Spotify Premium',
    amount: 24.99,
    type: 'expense',
    category: 'Fun & Movies',
    frequency: 'Monthly',
    nextDueDate: '2026-08-01'
  },
  {
    id: 'rec-2',
    title: 'Gym Membership',
    amount: 45.00,
    type: 'expense',
    category: 'Health & Gym',
    frequency: 'Monthly',
    nextDueDate: '2026-08-05'
  }
];
