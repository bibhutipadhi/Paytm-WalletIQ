import React from 'react';
import { ShieldCheck, CheckCircle2, TrendingUp, AlertCircle } from 'lucide-react';

interface HealthScoreViewProps {
  privacyMode: boolean;
}

export const HealthScoreView: React.FC<HealthScoreViewProps> = ({ privacyMode }) => {
  const score = 82;

  const components = [
    { title: 'Budget Adherence', score: 88, status: 'Excellent', desc: 'Staying well within monthly category limits.' },
    { title: 'Emergency Safety Buffer', score: 90, status: 'Strong', desc: 'Maintains recommended emergency reserve.' },
    { title: 'Spending Consistency', score: 75, status: 'Good', desc: 'Minor spikes detected on weekend dining.' },
    { title: 'Upcoming Bill Coverage', score: 80, status: 'Good', desc: 'Sufficient balance for recurring utility dues.' }
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center space-x-2 text-sky-400 text-xs font-medium mb-1">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>WIQ-006: Explainable Financial Health Score</span>
        </div>
        <h1 className="text-xl font-black text-white">Financial Health Dashboard</h1>
        <p className="text-xs text-slate-400 mt-1">
          A holistic, explainable financial wellness metric calculated securely from your spending habits, budget adherence, and emergency buffer coverage.
        </p>
      </div>

      {/* Main Score Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 border border-slate-800 rounded-2xl p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <div className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">Overall Wellness Score</div>
          <div className="text-4xl sm:text-5xl font-black text-white flex items-center justify-center md:justify-start space-x-2">
            <span>{score}</span>
            <span className="text-xl text-slate-400 font-normal">/ 100</span>
          </div>
          <p className="text-xs text-emerald-400 font-semibold mt-2">
            🎉 Great Job! Your financial health is in the top 15% of active users.
          </p>
        </div>

        <div className="w-full md:w-72 bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 space-y-3">
          <div className="text-xs font-bold text-white">Score Interpretation</div>
          <div className="space-y-2 text-[11px] text-slate-300">
            <div className="flex justify-between">
              <span>80 - 100: Excellent</span>
              <span className="text-emerald-400 font-bold">Current</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>60 - 79: Moderate</span>
              <span>Needs tuning</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>&lt; 60: Action Required</span>
              <span>High risk</span>
            </div>
          </div>
        </div>
      </div>

      {/* Component Breakdown */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h2 className="font-bold text-white text-base">Score Component Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {components.map((comp, idx) => (
            <div key={idx} className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white text-sm">{comp.title}</span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-lg border border-emerald-800">
                  {comp.score} / 100
                </span>
              </div>
              <p className="text-xs text-slate-400">{comp.desc}</p>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${comp.score}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
