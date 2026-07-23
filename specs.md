# Technical Specification: Git-Style Financial Management Suite (WealthPulse)

- **Document Version:** 2.0.0
- **Design Inspiration:** Git SCM (git-scm.com)
- **Target Application:** Personal Expense Tracking & Budgeting Web Application

---

## 1. Design System & Aesthetic Specifications (Git SCM Aesthetic)

### 1.1 Color Palette
- **Background Base:** `#f5f4eb` (Warm retro paper off-white)
- **Card & Container Background:** `#ffffff` / `#ebe9dd`
- **Card Border:** `#d8d6c7` / `#cfcdbd`
- **Primary Brand Accent:** `#f05133` (Git Crimson Orange)
- **Secondary Accent:** `#2b2b2b` (Warm Charcoal Slate)
- **Inflow / Success Accent:** `#2e7d32` (Terminal Emerald Green)
- **Outflow / Alert Accent:** `#c62828` (Crimson Red)

### 1.2 Typography & Elements
- **Body Font:** Inter / System UI sans-serif
- **Monospace Font:** Consolas, Monaco, "Courier New", monospace (for amounts, transaction IDs, dates, and commands)
- **Styling:** Clean subtle drop shadows, terminal-inspired card modules, git status badges (`--clean`, `--budget-ok`), and retro borders.

---

## 2. Technical Stack & Architecture

- **Frontend Engine:** React 19 + Vite 8
- **Styling Architecture:** Custom CSS3 Design System with Git SCM variables & TailwindCSS v4
- **Charts Engine:** Recharts (Area, Bar, and Donut visualizations styled in Git warm palette)
- **Icons & Symbols:** Lucide React icons
- **Persistence:** 100% Offline Client-side LocalStorage API with JSON backup & CSV report exporter

---

## 3. Component Architecture & Structure

1. **Header Navigation:** Dark warm bar with crimson-orange bottom border, currency selector, theme toggle, and section links.
2. **Left Navigation Sidebar:** Git documentation style sidebar with grouped section links and version badge.
3. **Hero Dashboard Banner:** Git SCM home hero layout featuring Safe-to-Spend metrics and terminal quick add shortcut.
4. **Transaction Ledger:** Monospace transaction table with git-hash style IDs, category tags, and inline controls.
5. **Budget Planner:** Visual progress bars with terminal status badges.
6. **Data & Backup:** Git-style repository backup and CSV export.

---

## 4. Build & Deployment Guide

```bash
# Install dependencies
npm install

# Start local server
npm run dev

# Build production bundle
npm run build
```
