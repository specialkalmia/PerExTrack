# Technical Specification: WealthPulse Personal Financial Management Suite

- **Document Version:** 1.0.0
- **Status:** Production-Ready Specification
- **Target Application:** WealthPulse - Desktop & Mobile Personal Expense Tracking & Budgeting Platform

---

## 1. Executive Summary & Core Objectives

WealthPulse is a client-side, privacy-focused personal expense tracking, budgeting, and financial intelligence web application. Designed for individual users, freelancers, and household accounting, the system provides zero-latency offline persistence, high-density data visualization, customizable category budgeting, recurring transaction management, and financial goal tracking.

### 1.1 Primary Design Goals
- **Client-Side Privacy:** All user data is stored locally via the browser LocalStorage API. No external databases, third-party trackers, or server authentication are required.
- **Widescreen Desktop Ergonomics:** Persistent sidebar navigation, multi-column dashboard grid layouts (`max-w-[1600px]`), and high-density spreadsheet tables.
- **Frictionless Entry:** 1-tap quick logging modal with numeric entry, presets, and category options.
- **Real-Time Financial Intelligence:** Instant calculation of Safe-to-Spend Balance, daily spending allowances, budget utilization percentages, and cashflow charts.

---

## 2. Technical Stack & System Architecture

### 2.1 Core Frameworks & Libraries
- **Frontend Engine:** React 19 (Hooks, Context State, Functional Components)
- **Build System & Bundler:** Vite 8.x
- **CSS Architecture:** TailwindCSS v4 with custom utility variables, glassmorphism filters, relaxed line-height typography, and responsive layout grids
- **Data Visualization:** Recharts 2.x (Pie/Donut charts, Area spending trends, Dual-Bar cashflow comparisons)
- **Icons & Symbols:** Lucide React (`lucide-react`)
- **Particle Animations:** Canvas Confetti (`canvas-confetti`)
- **Persistence Engine:** Browser LocalStorage API with automatic JSON serialization, version checks, and schema fallback mechanisms

---

## 3. Data Models & TypeScript Interface Definitions

```typescript
export type TransactionType = 'income' | 'expense';

export type PaymentMethod = 
  | 'Credit Card' 
  | 'Debit Card' 
  | 'Cash' 
  | 'Bank Transfer' 
  | 'Apple/Google Pay' 
  | 'Crypto';

export type CategoryName = 
  | 'Food & Dining'
  | 'Housing & Rent'
  | 'Transport & Gas'
  | 'Bills & Utilities'
  | 'Shopping'
  | 'Fun & Movies'
  | 'Health & Gym'
  | 'Salary'
  | 'Freelance'
  | 'Investments'
  | 'Other';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: CategoryName;
  date: string; // ISO Format: YYYY-MM-DD
  paymentMethod: PaymentMethod;
  notes?: string;
  isRecurring?: boolean;
}

export interface CategoryBudget {
  category: CategoryName;
  limit: number;
}

export interface FinancialGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string; // YYYY-MM-DD
  category: string;
  color?: string;
}

export interface RecurringItem {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: CategoryName;
  frequency: 'Weekly' | 'Monthly' | 'Yearly';
  nextDueDate: string;
}

export interface CurrencyConfig {
  code: string;
  symbol: string;
  name: string;
}

export interface AppState {
  transactions: Transaction[];
  budgets: CategoryBudget[];
  goals: FinancialGoal[];
  recurring: RecurringItem[];
  currency: string;
  theme: 'dark' | 'light';
}
```

---

## 4. System Capabilities & Functional Requirements

### 4.1 Financial Metrics & Safe-to-Spend Engine
- **Total Inflow (Income):** Aggregated sum of all transactions where `type === 'income'` for the active date range.
- **Total Outflow (Expense):** Aggregated sum of all transactions where `type === 'expense'` for the active date range.
- **Safe-to-Spend Balance:** Calculated as `Total Income - Total Expense`.
- **Suggested Daily Allowance:** Derived using the formula:
  $$\text{Daily Allowance} = \frac{\text{Safe-to-Spend Balance}}{\max(1, \text{Days Remaining in Active Month})}$$
- **Budget Health Percentage:** Real-time calculation:
  $$\text{Budget Utilization \%} = \left( \frac{\text{Total Actual Expenses}}{\text{Total Allocated Category Limits}} \right) \times 100$$

### 4.2 Transaction Ledger Management
- **CRUD Operations:** Modal-based creation, inline quick editing, and immediate record deletion with state synchronization.
- **Multi-Criteria Search & Filtering:**
  - Real-time substring search across title, notes, and category fields.
  - Filter by transaction type (`All`, `Income`, `Expense`).
  - Filter by category taxonomy.
  - Filter by date horizon (`All Time`, `This Month`, `Last 30 Days`, `This Year`).
- **High-Density Spreadsheet View:** Sortable desktop data table with category tags, date strings, payment methods, and amount formatting.

### 4.3 Category Budget Ceiling & Alert Thresholds
- Customizable ceiling limits for each category.
- Visual status progress meters with automated threshold indicators:
  - **Normal (< 75%):** Emerald status.
  - **Warning (75% - 99%):** Amber threshold.
  - **Over-Budget (>= 100%):** Rose alert banner showing excess amount.

### 4.4 Data Visualizations & Charting Component
- **Expense Category Distribution:** Interactive Pie/Donut chart displaying relative category expenditures.
- **Income vs Outflow Cashflow:** Dual Bar chart comparing daily or monthly cash inflows against outflows.
- **Cumulative Spending Trajectory:** Area chart showing cumulative expenditure growth over time.

### 4.5 Financial Goals & Milestone Tracking
- Goal definition featuring target amounts, saved balances, and target completion dates.
- Interactive deposit modal to increment goal funds.
- Particle confetti animation triggered automatically upon reaching 100% completion.

### 4.6 Subscriptions & Recurring Bills Automation
- List of recurring obligations with frequency definitions (Weekly, Monthly, Yearly).
- One-click action to log due items directly into the active transaction ledger.

### 4.7 Privacy, Backup & Data Export Capabilities
- **JSON Snapshot Export:** Full serialization of state for external backup.
- **JSON Import:** File parser with validation to restore state.
- **CSV Exporter:** Spreadsheet-compatible `.csv` generator containing formatted transaction records.
- **Factory Reset & Demo Dataset Seeder:** One-click loading of demonstration data and full system reset.

---

## 5. UI Architecture & Widescreen Desktop Layout

### 5.1 Navigation Structure
- **Persistent Desktop Sidebar:** Fixed left panel (`w-64` / `w-72`) containing branding, primary navigation links with active state highlights, Quick Add button, currency selector, and appearance controls.
- **Mobile Fallback Header:** Responsive top navigation bar and scrollable navigation pills for viewports under 1024px width.

### 5.2 Viewport Navigation Views
1. **Dashboard:** KPI summary cards, budget utilization meter, cashflow charts, and recent activity feed.
2. **Transaction Ledger:** Desktop spreadsheet table with multi-column filters and pagination controls.
3. **Category Budgets:** Category budget cards with progress meters and inline limit editing.
4. **Visual Analytics:** Expanded Recharts visualizations.
5. **Goals & Subscriptions:** Savings progress jars and recurring subscription items.
6. **Data & Settings:** Data backup, CSV export, JSON import, and reset utilities.

### 5.3 Typography & Spacing Standards
- **Font Family:** Inter (`font-sans`)
- **Line Height:** Relaxed (`leading-relaxed` / `1.6`)
- **Card Padding:** `p-6` to `p-8` for adequate whitespace spacing
- **Table Cell Padding:** `py-4 px-4` for desktop readability

---

## 6. Build, Verification & Deployment Specification

### 6.1 Development & Production Commands
```bash
# Install node dependencies
npm install

# Start local Vite development server
npm run dev

# Run Oxlint static analysis
npm run lint

# Build production bundle
npm run build
```

### 6.2 Target Deployment Platforms

#### A. Vercel / Netlify Static Web Hosting
- Build Command: `npm run build`
- Build Output Directory: `dist`
- Node Engine: `>= 18.x`

#### B. Containerized Production Build (Dockerfile)
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine AS runner
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

---

## 7. Quality Assurance & Verification Matrix

- [x] Application compiles cleanly with zero static lint errors (`npm run lint`).
- [x] Production build bundle (`npm run build`) generates optimized static assets in `dist/`.
- [x] LocalStorage persistence verified across browser refreshes.
- [x] Multi-currency symbol updates reflect across all KPI cards, tables, and modal forms.
- [x] Responsive layout scales from mobile devices up to 1600px+ widescreen desktop displays.
