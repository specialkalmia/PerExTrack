import React, { useRef } from 'react';
import { Database, Download, Upload, RotateCcw, FileSpreadsheet, ShieldCheck } from 'lucide-react';

export default function DataSettings({ 
  transactions, 
  budgets, 
  goals, 
  recurring, 
  currency, 
  onImportJSON, 
  onResetData, 
  onSeedSampleData 
}) {
  const fileInputRef = useRef(null);

  // 1. Export JSON Data Snapshot
  const handleExportJSON = () => {
    const dataSnapshot = {
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      currency,
      transactions,
      budgets,
      goals,
      recurring
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(dataSnapshot, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `wealthpulse-backup-${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // 2. Export CSV Spreadsheet
  const handleExportCSV = () => {
    if (transactions.length === 0) {
      alert('No transactions available to export.');
      return;
    }

    const headers = ['ID', 'Date', 'Type', 'Title', 'Amount', 'Category', 'Payment Method', 'Notes', 'Recurring'];
    const rows = transactions.map(t => [
      t.id,
      t.date,
      t.type,
      `"${(t.title || '').replace(/"/g, '""')}"`,
      t.amount,
      `"${t.category}"`,
      t.paymentMethod,
      `"${(t.notes || '').replace(/"/g, '""')}"`,
      t.isRecurring ? 'Yes' : 'No'
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `wealthpulse-transactions-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  // 3. File Input Import JSON Trigger
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target.result);
        if (json.transactions && Array.isArray(json.transactions)) {
          onImportJSON(json);
          alert('Data backup imported successfully!');
        } else {
          alert('Invalid JSON backup file structure.');
        }
      } catch (_err) {
        alert('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="glass-card p-6 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100 light:text-slate-900 flex items-center gap-2">
            <Database className="w-5 h-5 text-indigo-400" />
            <span>Data Privacy, Backup & System Control</span>
          </h2>
          <p className="text-xs text-slate-400 light:text-slate-500">
            Export backups, download CSV logs, restore JSON datasets, or reset your local store.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="flex items-center space-x-1 text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>100% Offline Client Privacy</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Export JSON Card */}
        <div className="p-5 rounded-2xl border border-slate-800 light:border-slate-200/80 bg-slate-900/40 light:bg-white/60 flex flex-col justify-between">
          <div>
            <div className="p-3 rounded-xl bg-indigo-600/10 text-indigo-400 w-fit mb-3">
              <Download className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-100 light:text-slate-900 mb-1">Export JSON Backup</h3>
            <p className="text-xs text-slate-400 light:text-slate-500 mb-4">
              Download a complete JSON snapshot containing transactions, budgets, and savings goals.
            </p>
          </div>
          <button
            onClick={handleExportJSON}
            className="w-full py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-md"
          >
            Download JSON
          </button>
        </div>

        {/* Export CSV Card */}
        <div className="p-5 rounded-2xl border border-slate-800 light:border-slate-200/80 bg-slate-900/40 light:bg-white/60 flex flex-col justify-between">
          <div>
            <div className="p-3 rounded-xl bg-emerald-600/10 text-emerald-400 w-fit mb-3">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-100 light:text-slate-900 mb-1">Export CSV Report</h3>
            <p className="text-xs text-slate-400 light:text-slate-500 mb-4">
              Download spreadsheet-ready `.csv` file of all recorded transactions for Excel/Sheets.
            </p>
          </div>
          <button
            onClick={handleExportCSV}
            className="w-full py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-md"
          >
            Download CSV
          </button>
        </div>

        {/* Restore JSON Card */}
        <div className="p-5 rounded-2xl border border-slate-800 light:border-slate-200/80 bg-slate-900/40 light:bg-white/60 flex flex-col justify-between">
          <div>
            <div className="p-3 rounded-xl bg-purple-600/10 text-purple-400 w-fit mb-3">
              <Upload className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-100 light:text-slate-900 mb-1">Restore JSON File</h3>
            <p className="text-xs text-slate-400 light:text-slate-500 mb-4">
              Import a previously exported JSON backup file to overwrite or restore system state.
            </p>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            accept=".json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-2 rounded-xl text-xs font-semibold bg-purple-600 text-white hover:bg-purple-700 transition-colors shadow-md"
          >
            Choose JSON File
          </button>
        </div>

        {/* Reset & Seed Card */}
        <div className="p-5 rounded-2xl border border-slate-800 light:border-slate-200/80 bg-slate-900/40 light:bg-white/60 flex flex-col justify-between">
          <div>
            <div className="p-3 rounded-xl bg-rose-600/10 text-rose-400 w-fit mb-3">
              <RotateCcw className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-100 light:text-slate-900 mb-1">Factory Reset / Sample Data</h3>
            <p className="text-xs text-slate-400 light:text-slate-500 mb-4">
              Reload sample demo data or clear all transactions to start fresh.
            </p>
          </div>
          <div className="space-y-2">
            <button
              onClick={onSeedSampleData}
              className="w-full py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
            >
              Load Demo Dataset
            </button>
            <button
              onClick={() => {
                if (confirm('Are you sure you want to clear all data? This cannot be undone unless backed up.')) {
                  onResetData();
                }
              }}
              className="w-full py-1.5 rounded-lg text-xs font-semibold bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 transition-colors"
            >
              Clear All Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
