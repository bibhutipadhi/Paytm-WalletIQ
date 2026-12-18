import React, { useState } from 'react';
import { useFormatCurrency } from '../utils/formatCurrency';
import { Transaction } from '../types';
import { Search, Plus, Upload, ArrowUpRight, ArrowDownLeft, Filter, Trash2 } from 'lucide-react';

interface TransactionsViewProps {
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  privacyMode: boolean;
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({ transactions, setTransactions, privacyMode }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCsvModal, setShowCsvModal] = useState(false);
  
  // New transaction form
  const [merchant, setMerchant] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'debit' | 'credit'>('debit');
  const [category, setCategory] = useState('Food & Dining');
  const [paymentMode, setPaymentMode] = useState('Paytm Wallet');

  const categories = ['All', 'Food & Dining', 'Transport', 'Shopping', 'Bills & Utilities', 'Entertainment', 'Salary', 'Groceries', 'Other'];

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.merchant.toLowerCase().includes(searchTerm.toLowerCase()) || t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!merchant || !amount) return;

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      accountId: 'w-1',
      merchant,
      amount: parseFloat(amount),
      type,
      category,
      timestamp: new Date().toISOString(),
      paymentMode
    };

    setTransactions([newTx, ...transactions]);
    setMerchant('');
    setAmount('');
    setShowAddModal(false);
  };

  const handleDelete = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const handleCsvUploadMock = () => {
    const csvTx: Transaction[] = [
      { id: `tx-${Date.now()}-1`, accountId: 'w-2', merchant: 'Zepto Quick Delivery', amount: 320, type: 'debit', category: 'Groceries', timestamp: new Date().toISOString(), paymentMode: 'UPI' },
      { id: `tx-${Date.now()}-2`, accountId: 'w-3', merchant: 'Café Coffee Day', amount: 240, type: 'debit', category: 'Food & Dining', timestamp: new Date().toISOString(), paymentMode: 'Credit Card' }
    ];
    setTransactions([...csvTx, ...transactions]);
    setShowCsvModal(false);
  };

  const formatCurrency = useFormatCurrency(privacyMode);

  return (
    <div className="space-y-6">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
        <div>
          <h1 className="text-xl font-black text-white">Transaction Intelligence</h1>
          <p className="text-xs text-slate-400">Manage, filter, and import your wallet and bank payment history.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowCsvModal(true)}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-sky-400 border border-slate-700 rounded-xl font-bold text-xs flex items-center space-x-2 transition"
          >
            <Upload className="w-4 h-4" />
            <span>Import CSV</span>
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-bold text-xs flex items-center space-x-2 shadow-lg shadow-sky-500/25 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Add Transaction</span>
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-sm">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          <input
            type="text"
            placeholder="Search merchant or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 text-white text-xs rounded-xl pl-9 pr-4 py-3 border border-slate-700 focus:outline-none focus:border-sky-500"
          />
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === cat
                  ? 'bg-sky-500 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Transaction List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-800 font-bold text-white text-sm">
          Transactions ({filteredTransactions.length})
        </div>
        <div className="divide-y divide-slate-800">
          {filteredTransactions.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm">No transactions match your search filter.</div>
          ) : (
            filteredTransactions.map(tx => (
              <div key={tx.id} className="p-4 hover:bg-slate-800/40 transition flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.type === 'credit' ? 'bg-emerald-950 text-emerald-400' : 'bg-slate-800 text-sky-400'}`}>
                    {tx.type === 'credit' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm flex items-center space-x-2">
                      <span>{tx.merchant}</span>
                      {tx.isAnomaly && (
                        <span className="text-[10px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded border border-amber-500/30">Anomaly</span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {tx.category} • {new Date(tx.timestamp).toLocaleDateString()} at {new Date(tx.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ({tx.paymentMode})
                    </div>
                    {tx.notes && <div className="text-[11px] text-amber-300 mt-1 italic">{tx.notes}</div>}
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className={`font-black text-sm sm:text-base ${tx.type === 'credit' ? 'text-emerald-400' : 'text-white'}`}>
                    {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </div>
                  <button
                    onClick={() => handleDelete(tx.id)}
                    className="p-2 text-slate-500 hover:text-rose-400 transition"
                    title="Delete transaction"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <h2 className="text-lg font-black text-white mb-4">Add Manual Transaction</h2>
            <form onSubmit={handleAddTransaction} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Merchant / Description</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Starbucks Coffee"
                  value={merchant}
                  onChange={(e) => setMerchant(e.target.value)}
                  className="w-full bg-slate-800 text-white text-xs rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-sky-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Amount (₹)</label>
                  <input
                    type="number"
                    required
                    placeholder="350"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-slate-800 text-white text-xs rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full bg-slate-800 text-white text-xs rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-sky-500"
                  >
                    <option value="debit">Debit (Expense)</option>
                    <option value="credit">Credit (Income)</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-800 text-white text-xs rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-sky-500"
                  >
                    {categories.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Payment Mode</label>
                  <select
                    value={paymentMode}
                    onChange={(e) => setPaymentMode(e.target.value)}
                    className="w-full bg-slate-800 text-white text-xs rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-sky-500"
                  >
                    <option value="Paytm Wallet">Paytm Wallet</option>
                    <option value="Paytm UPI">Paytm UPI</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Credit Card">Credit Card</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold hover:bg-slate-700 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-sky-500 text-white rounded-xl text-xs font-bold hover:bg-sky-600 transition shadow"
                >
                  Save Transaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CSV Import Modal */}
      {showCsvModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h2 className="text-lg font-black text-white">Import CSV Statement</h2>
            <p className="text-xs text-slate-400">
              Upload your bank or Paytm statement CSV format: <code className="text-sky-400">date,description,amount,type,category</code>
            </p>
            <div className="border-2 border-dashed border-slate-700 rounded-2xl p-6 text-center bg-slate-800/40">
              <Upload className="w-8 h-8 text-sky-400 mx-auto mb-2" />
              <p className="text-xs text-slate-300 font-semibold">Drag & drop your statement CSV here</p>
              <p className="text-[10px] text-slate-500 mt-1">or simulate instant import</p>
            </div>
            <div className="flex justify-end space-x-3 pt-2">
              <button
                onClick={() => setShowCsvModal(false)}
                className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold hover:bg-slate-700 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleCsvUploadMock}
                className="px-4 py-2 bg-sky-500 text-white rounded-xl text-xs font-bold hover:bg-sky-600 transition shadow"
              >
                Import Sample CSV
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
