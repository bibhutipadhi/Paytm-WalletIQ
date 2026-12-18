import React, { useState } from 'react';
import { WalletAccount } from '../types';
import { Calculator, AlertTriangle, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';

interface SimulatorViewProps {
  wallets: WalletAccount[];
  privacyMode: boolean;
}

export const SimulatorView: React.FC<SimulatorViewProps> = ({ wallets, privacyMode }) => {
  const [purchaseAmount, setPurchaseAmount] = useState('1500');
  const [purchaseDescription, setPurchaseDescription] = useState('Wireless Noise-Cancelling Headphones');
  const [purchaseCategory, setPurchaseCategory] = useState('Shopping');
  const [simulatedResult, setSimulatedResult] = useState<any>(null);

  const currentBalance = wallets.reduce((acc, w) => acc + w.balance, 0);
  const predictedExpenses = 1450;

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(purchaseAmount) || 0;
    const balanceAfterPurchase = currentBalance - amount;
    const expectedRemainingBalance = balanceAfterPurchase - predictedExpenses;
    const isShortage = expectedRemainingBalance < 0;
    const shortageAmount = isShortage ? Math.abs(expectedRemainingBalance) : 0;

    setSimulatedResult({
      amount,
      balanceAfterPurchase,
      expectedRemainingBalance,
      isShortage,
      shortageAmount,
      recommendation: isShortage 
        ? `Warning: This purchase of ₹${amount} will cause a cash shortage of ₹${shortageAmount} by week's end due to upcoming bills. Consider delaying this purchase or using your Smart Pot savings.`
        : `Safe to Buy: Your post-purchase remaining balance (₹${balanceAfterPurchase}) is sufficient to cover all predicted upcoming expenses.`
    });
  };

  const formatCurrency = (val: number) => {
    if (privacyMode) return '₹ •••••';
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center space-x-2 text-sky-400 text-xs font-medium mb-1">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>WIQ-005: Financial Future Simulator (Signature Feature)</span>
        </div>
        <h1 className="text-xl font-black text-white">Can I Afford This Purchase?</h1>
        <p className="text-xs text-slate-400 mt-1">
          Simulate any purchase before making it to see its exact impact on your future wallet balance and upcoming expenses.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Simulator Form */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-white text-base flex items-center space-x-2">
            <Calculator className="w-5 h-5 text-sky-400" />
            <span>Enter Purchase Details</span>
          </h2>

          <form onSubmit={handleSimulate} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Purchase Description</label>
              <input
                type="text"
                required
                placeholder="e.g. Flight ticket to Goa / New Shoes"
                value={purchaseDescription}
                onChange={(e) => setPurchaseDescription(e.target.value)}
                className="w-full bg-slate-800 text-white text-xs rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Proposed Amount (₹)</label>
                <input
                  type="number"
                  required
                  placeholder="1500"
                  value={purchaseAmount}
                  onChange={(e) => setPurchaseAmount(e.target.value)}
                  className="w-full bg-slate-800 text-white text-xs rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Category</label>
                <select
                  value={purchaseCategory}
                  onChange={(e) => setPurchaseCategory(e.target.value)}
                  className="w-full bg-slate-800 text-white text-xs rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-sky-500"
                >
                  <option value="Shopping">Shopping</option>
                  <option value="Food & Dining">Food & Dining</option>
                  <option value="Travel">Travel</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Bills">Bills</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-sky-500/25 transition flex items-center justify-center space-x-2"
            >
              <span>Run AI Simulation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Simulation Results */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="font-bold text-white text-base mb-4">Simulation Impact Analysis</h2>
            
            {simulatedResult ? (
              <div className="space-y-4">
                <div className={`p-4 rounded-xl border flex items-start space-x-3 ${
                  simulatedResult.isShortage 
                    ? 'bg-rose-950/40 border-rose-800/60 text-rose-200' 
                    : 'bg-emerald-950/40 border-emerald-800/60 text-emerald-200'
                }`}>
                  {simulatedResult.isShortage ? (
                    <AlertTriangle className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h3 className="font-bold text-sm">
                      {simulatedResult.isShortage ? 'Cash Shortage Warning' : 'Purchase Approved'}
                    </h3>
                    <p className="text-xs mt-1 leading-relaxed">{simulatedResult.recommendation}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5">
                    <div className="text-xs text-slate-400">Balance After Purchase</div>
                    <div className="text-lg font-black text-white mt-1">{formatCurrency(simulatedResult.balanceAfterPurchase)}</div>
                  </div>
                  <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5">
                    <div className="text-xs text-slate-400">Expected Remaining Balance</div>
                    <div className={`text-lg font-black mt-1 ${simulatedResult.expectedRemainingBalance < 0 ? 'text-rose-400' : 'text-sky-400'}`}>
                      {formatCurrency(simulatedResult.expectedRemainingBalance)}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs">
                Enter your proposed purchase details on the left and click "Run AI Simulation".
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-[11px] text-slate-500">
            Note: Simulations are fully sandboxed and do not execute real financial transactions.
          </div>
        </div>

      </div>

    </div>
  );
};
