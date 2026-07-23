import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Legend, 
  AreaChart, 
  Area 
} from 'recharts';
import { CATEGORIES, CURRENCIES } from '../mockData';
import { TrendingUp, PieChart as PieIcon, BarChart3, Activity } from 'lucide-react';

export default function AnalyticsCharts({ transactions, currencyCode }) {
  const currencySymbol = CURRENCIES.find(c => c.code === currencyCode)?.symbol || '$';

  // 1. Prepare Category Pie Chart Data
  const categoryTotals = {};
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Number(t.amount);
    });

  const pieData = Object.keys(categoryTotals).map(catName => {
    const catObj = CATEGORIES.find(c => c.name === catName);
    return {
      name: catName,
      value: categoryTotals[catName],
      color: catObj ? catObj.color : '#8884d8'
    };
  }).sort((a, b) => b.value - a.value);

  // 2. Prepare Cash Flow Data (Income vs Expense)
  // Group transactions by date
  const dateMap = {};
  transactions.forEach(t => {
    const d = t.date;
    if (!dateMap[d]) dateMap[d] = { date: d, income: 0, expense: 0 };
    if (t.type === 'income') dateMap[d].income += Number(t.amount);
    else dateMap[d].expense += Number(t.amount);
  });

  const barData = Object.values(dateMap).sort((a, b) => new Date(a.date) - new Date(b.date));

  // 3. Prepare Cumulative Spending Trend Data
  let cumulative = 0;
  const trendData = barData.map(item => {
    cumulative += item.expense;
    return {
      date: item.date,
      dailyExpense: item.expense,
      cumulativeExpense: cumulative
    };
  });

  return (
    <div className="space-y-6 mb-6">
      {/* Upper Charts Row: Category Pie & Bar Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart: Expense Distribution */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-100 light:text-slate-900 flex items-center gap-2">
                <PieIcon className="w-5 h-5 text-indigo-400" />
                <span>Expense Category Distribution</span>
              </h3>
              <p className="text-xs text-slate-400 light:text-slate-500">
                Visual ratio of expenditures across categories
              </p>
            </div>
          </div>

          {pieData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-slate-500 text-sm">
              No expense data recorded to chart.
            </div>
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val) => [`${currencySymbol}${val.toFixed(2)}`, 'Spent']}
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.5rem', color: '#fff' }}
                  />
                  <Legend
                    layout="horizontal"
                    verticalAlign="bottom"
                    align="center"
                    formatter={(value) => <span className="text-xs text-slate-300 light:text-slate-700 font-medium">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Bar Chart: Cashflow Inflow vs Outflow */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-100 light:text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-400" />
                <span>Income vs Outflow Cashflow</span>
              </h3>
              <p className="text-xs text-slate-400 light:text-slate-500">
                Daily comparison of money earned vs spent
              </p>
            </div>
          </div>

          {barData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-slate-500 text-sm">
              No transactions recorded to chart.
            </div>
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                  <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} />
                  <Tooltip
                    formatter={(val) => `${currencySymbol}${val.toFixed(2)}`}
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.5rem', color: '#fff' }}
                  />
                  <Legend />
                  <Bar dataKey="income" name="Income Inflow" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expense" name="Expense Outflow" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Lower Area Chart: Spending Trajectory */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-100 light:text-slate-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-400" />
              <span>Cumulative Expense Spending Trajectory</span>
            </h3>
            <p className="text-xs text-slate-400 light:text-slate-500">
              Total accumulated expenses over time horizon
            </p>
          </div>
        </div>

        {trendData.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-slate-500 text-sm">
            No transactions recorded.
          </div>
        ) : (
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCumulative" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(val) => [`${currencySymbol}${val.toFixed(2)}`, 'Cumulative Total']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.5rem', color: '#fff' }}
                />
                <Area type="monotone" dataKey="cumulativeExpense" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorCumulative)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
