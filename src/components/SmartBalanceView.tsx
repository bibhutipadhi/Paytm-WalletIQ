import React, { useState, useMemo, memo } from 'react';
import { useFormatCurrency } from '../utils/formatCurrency';
import { WalletAccount, SmartPot } from '../types';
import { Wallet, ShieldAlert, Plus, Sparkles, ArrowRight, AlertCircle } from 'lucide-react';

interface SmartBalanceViewProps {
  wallets: WalletAccount[];
  pots: SmartPot[];
  setPots: React.Dispatch<React.SetStateAction<SmartPot[]>>;
  privacyMode: boolean;
}

const NewPotModal = memo(({
  showNewPotModal,
  setShowNewPotModal,
  potName,
  setPotName,
  potTarget,
  setPotTarget,
  handleCreatePot
}: {
  showNewPotModal: boolean;
  setShowNewPotModal: (val: boolean) => void;
  potName: string;
  setPotName: (val: string) => void;
  potTarget: string;
  setPotTarget: (val: string) => void;
  handleCreatePot: (e: React.FormEvent) => void;
}) => {
  if (!showNewPotModal) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl">
        <h2 className="text-lg font-black text-white mb-4">Create Smart Savings Pot</h2>
        <form onSubmit={handleCreatePot} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Pot Name</label>
            <input
              type="text"
              required
              placeholder="e.g. New Laptop / Vacation"
              value={potName}
              onChange={(e) => setPotName(e.target.value)}
              className="w-full bg-slate-800 text-white text-xs rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-sky-500"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Target Amount (₹)</label>
            <input
              type="number"
              required
              placeholder="25000"
              value={potTarget}
              onChange={(e) => setPotTarget(e.target.value)}
              className="w-full bg-slate-800 text-white text-xs rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div className="flex justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={() => setShowNewPotModal(false)}
              className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold hover:bg-slate-700 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-sky-500 text-white rounded-xl text-xs font-bold hover:bg-sky-600 transition shadow"
            >
              Create Pot
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});

const SmartPotCard = memo(({
  pot,
  formatCurrency,
  onDeposit
}: {
  pot: SmartPot;
  formatCurrency: (val: number) => string;
  onDeposit: () => void;
}) => {
  const progress = useMemo(() => Math.min(100, Math.round((pot.currentAmount / pot.targetAmount) * 100)), [pot]);

  return (
    <div key={pot.id} className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-5 space-y-4">
      <div className="flex justify-between items-start">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{pot.icon}</span>
          <div>
            <h3 className="font-bold text-white text-sm">{pot.name}</h3>
            <span className="text-[10px] text-sky-400 bg-sky-950 px-2 py-0.5 rounded border border-sky-800">
              {pot.roundUpRule ? 'Round-Up Active (₹10)' : 'Manual Deposit'}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-slate-400">Saved: <strong className="text-white">{formatCurrency(pot.currentAmount)}</strong></span>
          <span className="text-slate-400">Target: {formatCurrency(pot.targetAmount)}</span>
        </div>
        <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
          <div className="bg-gradient-to-r from-sky-400 to-blue-500 h-full rounded-full transition-all" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="pt-2 flex justify-between items-center text-xs">
        <span className="text-slate-400">{progress}% completed</span>
        <button
          onClick={onDeposit}
          className="text-sky-400 hover:underline font-semibold flex items-center space-x-1"
        >
          <span>Deposit ₹100</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
});

export const SmartBalanceView: React.FC<SmartBalanceViewProps> = ({
  wallets,
  pots,
  setPots,
  privacyMode
}) => {
  const [expectedIncome, setExpectedIncome] = useState(0);
  const [emergencyBuffer] = useState(2000);
  const [showNewPotModal, setShowNewPotModal] = useState(false);
  const [potName, setPotName] = useState('');
  const [potTarget, setPotTarget] = useState('');

  const formatCurrency = useFormatCurrency(privacyMode);

  // Memoized calculations
  const { currentBalance, predictedExpensesNext7Days } = useMemo(() => ({
    currentBalance: wallets.reduce((acc, w) => acc + w.balance, 0),
    predictedExpensesNext7Days: 1450,
  }), [wallets]);

  const { expectedRemainingBalance, recommendedAvailableBalance } = useMemo(() => {
    const remaining = currentBalance + expectedIncome - predictedExpensesNext7Days;
    return {
      expectedRemainingBalance: remaining,
      recommendedAvailableBalance: predictedExpensesNext7Days + emergencyBuffer,
    };
  }, [currentBalance, expectedIncome, predictedExpensesNext7Days, emergencyBuffer]);

  const handleCreatePot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!potName || !potTarget) return;

    const newPot: SmartPot = {
      id: `pot-${Date.now()}`,
      name: potName,
      targetAmount: parseFloat(potTarget),
      currentAmount: 0,
      roundUpRule: true,
      icon: '🎯'
    };

    setPots(prev => [...prev, newPot]);
    setPotName('');
    setPotTarget('');
    setShowNewPotModal(false);
  };

  const handleDeposit = (potId: string) => {
    setPots(prev => prev.map(pot =>
      pot.id === potId
        ? { ...pot, currentAmount: Math.min(pot.targetAmount, pot.currentAmount + 100) }
        : pot
    ));
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center space-x-2 text-sky-400 text-xs font-medium mb-1">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>WIQ-002: Smart Balance Planner & Emergency Buffer</span>
        </div>
        <h1 className="text-xl font-black text-white">Smart Balance & Safety Calculations</h1>
        <p className="text-xs text-slate-400 mt-1">
          Know precisely how much balance you need for upcoming obligations without unexpected shortages.
        </p>
      </div>

      {/* Main Calculation Card */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-6">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4">
            <div className="text-xs text-slate-400">Current Balance</div>
            <div className="text-xl font-black text-white mt-1">{formatCurrency(currentBalance)}</div>
            <div className="text-[10px] text-emerald-400 mt-1">Across all linked wallets & accounts</div>
          </div>

          <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4">
            <div className="text-xs text-slate-400">Predicted Expenses (7 Days)</div>
            <div className="text-xl font-black text-amber-400 mt-1">-{formatCurrency(predictedExpensesNext7Days)}</div>
            <div className="text-[10px] text-slate-400 mt-1">Based on historical patterns</div>
          </div>

          <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4">
            <div className="text-xs text-slate-400">Expected Income</div>
            <div className="mt-1 flex items-center space-x-2">
              <span className="text-emerald-400 font-bold">+</span>
              <input
                type="number"
                value={expectedIncome}
                onChange={(e) => setExpectedIncome(parseFloat(e.target.value) || 0)}
                className="w-28 bg-slate-700 text-white text-sm rounded-lg px-2 py-1 border border-slate-600 focus:outline-none focus:border-sky-500 font-bold"
                aria-label="Expected income this week"
              />
            </div>
            <div className="text-[10px] text-slate-400 mt-1">Expected this week</div>
          </div>

          <div className="bg-sky-950/60 border border-sky-800/60 rounded-xl p-4">
            <div className="text-xs text-sky-300">Expected Remaining Balance</div>
            <div className={`text-xl font-black mt-1 ${expectedRemainingBalance < 0 ? 'text-rose-400' : 'text-sky-400'}`}>
              {formatCurrency(expectedRemainingBalance)}
            </div>
            <div className="text-[10px] text-sky-200 mt-1">After 7-day projected spends</div>
          </div>
        </div>

        {/* Recommended Available Balance Indicator */}
        <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="font-bold text-white text-sm sm:text-base flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 text-emerald-400" />
              <span>Recommended Available Safety Balance</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Includes predicted expenses (₹{predictedExpensesNext7Days}) + Emergency safety buffer (₹{emergencyBuffer}).
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-emerald-400">{formatCurrency(recommendedAvailableBalance)}</div>
            <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-800">
              Optimal Level
            </span>
          </div>
        </div>

        {expectedRemainingBalance < 0 && (
          <div className="bg-rose-950/40 border border-rose-800/60 rounded-xl p-4 flex items-start space-x-3 text-rose-200">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <div>
              <div className="font-bold text-xs">Safety Alert</div>
              <p className="text-[11px] text-rose-300 mt-0.5">
                Your expected remaining balance (₹{formatCurrency(expectedRemainingBalance)}) is negative.
                Consider delaying purchases or using Smart Pot savings.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Smart Savings Pots */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="font-bold text-white text-base">Smart Savings Pots & Round-Up Rules</h2>
            <p className="text-xs text-slate-400">Micro-savings deposited automatically on every UPI and Wallet transaction.</p>
          </div>
          <button
            onClick={() => setShowNewPotModal(true)}
            className="px-3.5 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-bold text-xs flex items-center space-x-2 transition shadow"
            aria-label="Create new savings pot"
          >
            <Plus className="w-4 h-4" />
            <span>Create Pot</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pots.map(pot => (
            <SmartPotCard
              key={pot.id}
              pot={pot}
              formatCurrency={formatCurrency}
              onDeposit={() => handleDeposit(pot.id)}
            />
          ))}
        </div>
      </div>

      {/* New Pot Modal */}
      <NewPotModal
        showNewPotModal={showNewPotModal}
        setShowNewPotModal={setShowNewPotModal}
        potName={potName}
        setPotName={setPotName}
        potTarget={potTarget}
        setPotTarget={setPotTarget}
        handleCreatePot={handleCreatePot}
      />

    </div>
  );
};