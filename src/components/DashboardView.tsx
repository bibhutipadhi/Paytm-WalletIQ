import React, { useState, useEffect, useMemo, useCallback, memo } from 'react';
import { useFormatCurrency } from '../utils/formatCurrency';
import { WalletAccount, Transaction, Budget, SmartPot } from '../types';
import {
  QrCode, Send, Building2, Wallet, Smartphone, History,
  Grid, Zap, Lightbulb, Tv, ShieldCheck, Droplet, Wifi, Flame,
  ArrowUpRight, ArrowDownLeft, Sparkles, AlertTriangle, ChevronRight, Search, TrendingUp
} from 'lucide-react';
import { WalletCardSkeleton, TransactionItemSkeleton } from './SkeletonLoader';

interface DashboardViewProps {
  wallets: WalletAccount[];
  transactions: Transaction[];
  budgets: Budget[];
  pots: SmartPot[];
  privacyMode: boolean;
  setActiveTab: (tab: string) => void;
  onScanQr?: () => void;
}

// Memoized components for performance
const PaymentShortcut = memo(({ item, setActiveTab, onScanQr }: { item: any; setActiveTab: (tab: string) => void; onScanQr?: () => void }) => {
  const Icon = item.icon;
  const handleClick = () => {
    if (item.id === 'scanner' && onScanQr) {
      onScanQr();
    } else {
      setActiveTab(item.tab);
    }
  };
  return (
    <button
      onClick={handleClick}
      className="flex flex-col items-center group transition transform active:scale-95"
    >
      <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl ${item.color} flex items-center justify-center shadow-md mb-1.5 group-hover:scale-105 transition`}>
        <Icon className="w-6 h-6" />
      </div>
      <span className="text-[11px] sm:text-xs font-semibold text-[#172B4D] text-center leading-tight">
        {item.label}
      </span>
    </button>
  );
});

const BillServiceItem = memo(({ bill, setActiveTab }: { bill: any; setActiveTab: (tab: string) => void }) => {
  const Icon = bill.icon;
  return (
    <button
      onClick={() => setActiveTab('simulator')}
      className="flex flex-col items-center group transition"
    >
      <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-1.5 group-hover:bg-sky-50 transition">
        <Icon className={`w-5 h-5 ${bill.color}`} />
      </div>
      <span className="text-[10px] sm:text-xs font-medium text-[#172B4D] text-center leading-tight">
        {bill.label}
      </span>
    </button>
  );
});

const TransactionItem = memo(({ tx, formatCurrency, setActiveTab }: { tx: Transaction; formatCurrency: (val: number) => string; setActiveTab: (tab: string) => void }) => {
  return (
    <div
      key={tx.id}
      className="py-3 flex items-center justify-between hover:bg-slate-50/80 transition rounded-xl px-2"
      onClick={() => setActiveTab('transactions')}
    >
      <div className="flex items-center space-x-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.type === 'credit' ? 'bg-emerald-50 text-emerald-600' : 'bg-sky-50 text-[#00BAF2]'}`}>
          {tx.type === 'credit' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
        </div>
        <div>
          <div className="font-bold text-[#172B4D] text-xs sm:text-sm">{tx.merchant}</div>
          <div className="text-[11px] text-[#657786]">{tx.category} • {new Date(tx.timestamp).toLocaleDateString()}</div>
        </div>
      </div>
      <div className={`font-black text-xs sm:text-sm ${tx.type === 'credit' ? 'text-emerald-600' : 'text-[#172B4D]'}`}>
        {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
      </div>
    </div>
  );
});

export const DashboardView: React.FC<DashboardViewProps> = ({
  wallets,
  transactions,
  budgets,
  pots,
  privacyMode,
  setActiveTab,
  onScanQr
}) => {
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);
  const [loadingAnalysis, setLoadingAnalysis] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const formatCurrency = useFormatCurrency(privacyMode);

  // Memoized calculations
  const totalBalance = useMemo(() => wallets.reduce((acc, w) => acc + w.balance, 0), [wallets]);
  const walletBalance = useMemo(() => wallets.find(w => w.type === 'wallet')?.balance || 2450, [wallets]);

  // Fetch AI analysis with optimized dependency
  useEffect(() => {
    let isCancelled = false;

    const fetchAnalysis = async () => {
      setLoadingAnalysis(true);
      try {
        const res = await fetch('/api/v1/ai/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ transactions, balance: totalBalance })
        });
        const data = await res.json();
        if (!isCancelled) {
          setAiAnalysis(data);
        }
      } catch {
        // Silent fail - use default data
      } finally {
        if (!isCancelled) {
          setLoadingAnalysis(false);
        }
      }
    };

    fetchAnalysis();

    return () => {
      isCancelled = true;
    };
  }, [transactions, totalBalance]);

  // Memoized arrays
  const paymentShortcuts = useMemo(() => [
    { id: 'scanner', label: 'Scan & Pay', icon: QrCode, tab: 'scanner', color: 'bg-sky-500 text-white' },
    { label: 'To Mobile', icon: Smartphone, tab: 'copilot', color: 'bg-blue-600 text-white' },
    { label: 'To Bank', icon: Building2, tab: 'smart-balance', color: 'bg-indigo-600 text-white' },
    { label: 'Check Balance', icon: Wallet, tab: 'smart-balance', color: 'bg-teal-600 text-white' },
    { label: 'UPI Money', icon: Send, tab: 'transactions', color: 'bg-cyan-600 text-white' },
    { label: 'Wallet', icon: Wallet, tab: 'smart-balance', color: 'bg-blue-500 text-white' },
    { label: 'History', icon: History, tab: 'transactions', color: 'bg-slate-700 text-white' },
    { label: 'All Services', icon: Grid, tab: 'rewards', color: 'bg-amber-600 text-white' },
  ], []);

  const billServices = useMemo(() => [
    { label: 'Mobile Recharge', icon: Smartphone, color: 'text-sky-500' },
    { label: 'Electricity', icon: Lightbulb, color: 'text-amber-500' },
    { label: 'DTH Cable', icon: Tv, color: 'text-blue-500' },
    { label: 'FASTag', icon: Zap, color: 'text-indigo-500' },
    { label: 'Water Bill', icon: Droplet, color: 'text-cyan-500' },
    { label: 'Broadband', icon: Wifi, color: 'text-emerald-500' },
    { label: 'Piped Gas', icon: Flame, color: 'text-orange-500' },
    { label: 'View All', icon: Grid, color: 'text-slate-600' },
  ], []);

  // Filtered transactions for recent display
  const recentTransactions = useMemo(() => transactions.slice(0, 4), [transactions]);

  return (
    <div className="space-y-4 pb-20 md:pb-6 max-w-4xl mx-auto">

      {/* Search Bar (Paytm Style) */}
      <div className="bg-white rounded-2xl p-3 shadow-sm border border-slate-200 flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1">
          <Search className="w-5 h-5 text-slate-400 ml-1" />
          <input
            type="text"
            placeholder="Search for services, payments & more"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs sm:text-sm text-[#172B4D] placeholder-slate-400 focus:outline-none bg-transparent font-medium"
            aria-label="Search services and transactions"
          />
        </div>
        <button
          onClick={onScanQr}
          className="p-2 bg-sky-50 hover:bg-sky-100 text-[#00BAF2] rounded-xl transition flex items-center space-x-1.5 px-3"
          aria-label="Quick scan payment"
        >
          <QrCode className="w-4 h-4" />
          <span className="text-xs font-bold hidden sm:inline">Scan</span>
        </button>
      </div>

      {/* Wallet Balance Card - with loading state */}
      {loadingAnalysis ? (
        <WalletCardSkeleton />
      ) : (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-[#00BAF2] font-black text-xl shadow-inner">
              ₹
            </div>
            <div>
              <div className="text-xs text-[#657786] font-semibold uppercase tracking-wider">Paytm Wallet Balance</div>
              <div className="text-2xl font-black text-[#172B4D] mt-0.5">{formatCurrency(walletBalance)}</div>
            </div>
          </div>
          <div className="flex space-x-2.5 w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('smart-balance')}
              className="flex-1 sm:flex-none px-4 py-2.5 bg-[#00BAF2] hover:bg-sky-500 text-white rounded-xl text-xs font-bold shadow-md shadow-sky-500/20 transition"
            >
              Add Money
            </button>
            <button
              onClick={() => setActiveTab('transactions')}
              className="flex-1 sm:flex-none px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-[#172B4D] rounded-xl text-xs font-bold transition"
            >
              Transactions
            </button>
          </div>
        </div>
      )}

      {/* Quick Balance Summary (mobile-friendly) */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-200 text-center">
          <div className="text-xs text-[#657786]">Total Net Worth</div>
          <div className="text-lg font-black text-[#172B4D]">{formatCurrency(totalBalance)}</div>
        </div>
        <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-200 text-center">
          <div className="text-xs text-[#657786]">This Week</div>
          <div className="text-lg font-bold text-sky-600">-₹1,450</div>
        </div>
        <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-200 text-center">
          <div className="text-xs text-[#657786]">Savings</div>
          <div className="text-lg font-black text-emerald-600">{formatCurrency(11350)}</div>
        </div>
      </div>

      {/* Payment Shortcuts Grid */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#657786] mb-4">Quick Payments & Transfers</h2>
        <div className="grid grid-cols-4 gap-4">
          {paymentShortcuts.map((item, idx) => (
            <PaymentShortcut
              key={`${item.label}-${idx}`}
              item={item}
              setActiveTab={setActiveTab}
              onScanQr={onScanQr}
            />
          ))}
        </div>
      </div>

      {/* Recharge & Bill Payments Card - responsive grid */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#657786]">Recharge & Pay Bills</h2>
          <button onClick={() => setActiveTab('transactions')} className="text-xs font-bold text-[#00BAF2] hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {billServices.map((bill, idx) => (
            <BillServiceItem
              key={`${bill.label}-${idx}`}
              bill={bill}
              setActiveTab={setActiveTab}
            />
          ))}
        </div>
      </div>

      {/* Promotional Banners - now responsive */}
      <div className="overflow-x-auto flex space-x-4 pb-2 scrollbar-none">
        <div className="min-w-[280px] sm:min-w-[320px] bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl p-5 shadow-md shrink-0 cursor-pointer" onClick={() => setActiveTab('forecast')}>
          <div className="flex items-center space-x-2 text-xs font-bold text-sky-200 mb-1">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>AI Smart Prediction</span>
          </div>
          <div className="text-base font-extrabold">Next 7 Days Projected Spend: ₹1,450</div>
          <p className="text-xs text-sky-100 mt-1">Click to view uncertainty bands & spending breakdown.</p>
        </div>

        <div className="min-w-[280px] sm:min-w-[320px] bg-gradient-to-r from-teal-600 to-emerald-700 text-white rounded-2xl p-5 shadow-md shrink-0 cursor-pointer" onClick={() => setActiveTab('smart-balance')}>
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-200 mb-1">
            <span>🎯 Round-Up Savings Pot</span>
          </div>
          <div className="text-base font-extrabold">Goa Trip 2027: ₹6,850 Saved</div>
          <p className="text-xs text-emerald-100 mt-1">Spare change automatically deposited from UPI spends.</p>
        </div>
      </div>

      {/* WalletIQ AI Money Assistant Section */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#00BAF2]" />
            <h2 className="font-extrabold text-[#172B4D] text-sm sm:text-base">Your AI Money Assistant</h2>
          </div>
          <button onClick={() => setActiveTab('copilot')} className="text-xs font-bold text-[#00BAF2] hover:underline flex items-center">
            <span>Ask Copilot</span>
            <ChevronRight className="w-4 h-4 ml-0.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-[#F5F7FA] border border-slate-200/80 rounded-xl p-4 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition" onClick={() => setActiveTab('health')}>
            <div>
              <div className="text-[11px] text-[#657786] font-semibold">Financial Health Score</div>
              <div className="text-xl font-black text-[#172B4D] mt-0.5">82 <span className="text-xs font-normal text-[#657786]">/ 100</span></div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-[#F5F7FA] border border-slate-200/80 rounded-xl p-4 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition" onClick={() => setActiveTab('simulator')}>
            <div>
              <div className="text-[11px] text-[#657786] font-semibold">Purchase Simulator</div>
              <div className="text-sm font-bold text-[#172B4D] mt-0.5">Can I afford this?</div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#00BAF2] flex items-center justify-center font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
        </div>

        {!loadingAnalysis && aiAnalysis?.anomalyDetected && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start space-x-3 text-amber-900">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-xs">Spending Anomaly Detected</div>
              <div className="text-[11px] text-amber-800 mt-0.5">{aiAnalysis.anomalyReason}</div>
            </div>
          </div>
        )}
      </div>

      {/* Recent Transactions Section */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="font-extrabold text-[#172B4D] text-sm sm:text-base">Recent Transactions</h2>
          <button onClick={() => setActiveTab('transactions')} className="text-xs font-bold text-[#00BAF2] hover:underline">View All</button>
        </div>

        <div className="divide-y divide-slate-100">
          {recentTransactions.map(tx => (
            <TransactionItem
              key={tx.id}
              tx={tx}
              formatCurrency={formatCurrency}
              setActiveTab={setActiveTab}
            />
          ))}
        </div>
      </div>

      {/* Budget Intelligence Section */}
      {budgets.length > 0 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#657786] mb-4">Budget Tracker</h2>
          <div className="grid grid-cols-2 gap-3">
            {budgets.map(budget => {
              const usagePercent = Math.round((budget.spent / budget.limit) * 100);
              const isWarning = usagePercent >= 80;
              const statusClass = isWarning ? 'text-rose-600' : 'text-sky-600';
              const statusBg = isWarning ? 'bg-rose-50' : 'bg-sky-50';

              return (
                <div key={budget.id} className="bg-slate-50 rounded-xl p-3 border border-slate-200">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs text-slate-500">{budget.category}</span>
                    <span className={`text-xs font-bold ${statusClass}`}>
                      {usagePercent}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`h-full rounded-full transition-all`}
                      style={{
                        width: `${usagePercent}%`,
                        backgroundImage: `linear-gradient(to right, #f43f5e, #f87171)`
                      }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>Limit: {formatCurrency(budget.limit)}</span>
                    <span>Spent: {formatCurrency(budget.spent)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}