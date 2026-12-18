import React, { useState } from 'react';
import { Reward } from '../types';
import { initialRewards } from '../mockData';
import { Award, Sparkles, CheckCircle2, Gift } from 'lucide-react';

interface RewardsViewProps {
  privacyMode: boolean;
}

export const RewardsView: React.FC<RewardsViewProps> = ({ privacyMode }) => {
  const [rewards, setRewards] = useState<Reward[]>(initialRewards);
  const [scratchModal, setScratchModal] = useState<Reward | null>(null);
  const [scratched, setScratched] = useState(false);

  const handleClaim = (id: string) => {
    setRewards(rewards.map(r => r.id === id ? { ...r, isClaimed: true } : r));
    setScratchModal(null);
    setScratched(false);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center space-x-2 text-sky-400 text-xs font-medium mb-1">
          <Award className="w-4 h-4 text-amber-400" />
          <span>WIQ-005: Cashback, Rewards & Merchant Offer Optimizer</span>
        </div>
        <h1 className="text-xl font-black text-white">Rewards & Scratch Cards</h1>
        <p className="text-xs text-slate-400 mt-1">
          Unlock exclusive cashback scratch cards and personalized merchant discounts matched to your spending habits.
        </p>
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {rewards.map(reward => (
          <div key={reward.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-sm">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                <Gift className="w-5 h-5" />
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                reward.isClaimed ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-amber-950 text-amber-400 border border-amber-800'
              }`}>
                {reward.isClaimed ? 'Claimed' : 'Available'}
              </span>
            </div>

            <div>
              <h3 className="font-bold text-white text-sm">{reward.title}</h3>
              <p className="text-xs text-slate-400 mt-0.5">Merchant: {reward.merchant}</p>
              <p className="text-[10px] text-slate-500 mt-1">Expires: {reward.expiryDate}</p>
            </div>

            <div>
              {reward.isClaimed ? (
                <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Added to Paytm Wallet</span>
                </div>
              ) : (
                <button
                  onClick={() => setScratchModal(reward)}
                  className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xs rounded-xl shadow transition flex items-center justify-center space-x-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Scratch & Reveal</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Scratch Card Modal */}
      {scratchModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-8 shadow-2xl text-center space-y-6">
            <h2 className="text-lg font-black text-white">Scratch Card</h2>
            <p className="text-xs text-slate-400">Swipe across the card below to reveal your cashback!</p>

            <div 
              onClick={() => setScratched(true)}
              className={`h-40 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition select-none ${
                scratched 
                  ? 'bg-gradient-to-tr from-emerald-600 to-teal-600 text-white shadow-lg' 
                  : 'bg-gradient-to-tr from-slate-800 to-slate-700 text-slate-300 border-2 border-dashed border-slate-600 animate-pulse'
              }`}
            >
              {scratched ? (
                <>
                  <Sparkles className="w-8 h-8 text-amber-300 mb-2" />
                  <div className="text-2xl font-black">₹{scratchModal.amount}</div>
                  <div className="text-xs text-emerald-200 mt-1">Successfully Unlocked!</div>
                </>
              ) : (
                <>
                  <Gift className="w-8 h-8 text-amber-400 mb-2" />
                  <div className="font-bold text-sm">Click here to scratch</div>
                </>
              )}
            </div>

            {scratched && (
              <button
                onClick={() => handleClaim(scratchModal.id)}
                className="w-full py-3 bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm rounded-xl shadow-lg transition"
              >
                Claim to Paytm Wallet
              </button>
            )}

            <button
              onClick={() => { setScratchModal(null); setScratched(false); }}
              className="text-xs text-slate-500 hover:underline"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
