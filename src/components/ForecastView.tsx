import React from 'react';
import { forecastData } from '../mockData';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { TrendingUp, Sparkles, AlertCircle, Calendar } from 'lucide-react';

interface ForecastViewProps {
  privacyMode: boolean;
}

export const ForecastView: React.FC<ForecastViewProps> = ({ privacyMode }) => {
  const formatCurrency = (val: number) => {
    if (privacyMode) return '₹ •••••';
    return `₹${val}`;
  };

  const totalPredictedWeek = forecastData.reduce((acc, d) => acc + d.predictedExpense, 0);

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-sky-400 text-xs font-medium mb-1">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>WIQ-001: Predictive Wallet Brain Active</span>
          </div>
          <h1 className="text-xl font-black text-white">7-Day Spending Forecast</h1>
          <p className="text-xs text-slate-400 mt-1">
            AI-modeled expenses based on day-of-week historical patterns, upcoming bills, and recurring subscriptions.
          </p>
        </div>
        <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-4 text-right">
          <div className="text-xs text-slate-400">Total Projected (7 Days)</div>
          <div className="text-xl font-black text-white">{formatCurrency(totalPredictedWeek)}</div>
        </div>
      </div>

      {/* Recharts Area Chart */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-sky-400" />
            <h2 className="font-bold text-white text-sm sm:text-base">Daily Spending Trend & Uncertainty Band</h2>
          </div>
          <div className="text-xs text-slate-400 flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>Dec 17 - Dec 23</span>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }} key="forecast-chart">
              <defs>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00baf2" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#00baf2" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                formatter={(value: any) => [`₹${value}`, 'Predicted Expense']}
              />
              <Area type="monotone" dataKey="upperBound" stroke="transparent" fill="#1e293b" fillOpacity={0.5} name="Upper Bound" />
              <Area type="monotone" dataKey="predictedExpense" stroke="#00baf2" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" name="Predicted Expense" />
              <Area type="monotone" dataKey="lowerBound" stroke="transparent" fill="#0f172a" fillOpacity={1} name="Lower Bound" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Forecast Assumptions & Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <h3 className="font-bold text-white text-sm sm:text-base flex items-center space-x-2">
            <span>Forecast Assumptions & Factors</span>
          </h3>
          <ul className="space-y-3 text-xs text-slate-300">
            <li className="flex items-start space-x-2">
              <span className="text-sky-400 font-bold">•</span>
              <span>Weekend spending spike modeled for Saturday (Dec 19) based on past entertainment and dining habits.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-sky-400 font-bold">•</span>
              <span>Recurring subscriptions (Netflix, Spotify) factored in for Dec 20.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-sky-400 font-bold">•</span>
              <span>Confidence interval (±15%) derived from historical daily variance.</span>
            </li>
          </ul>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <h3 className="font-bold text-white text-sm sm:text-base flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-amber-400" />
            <span>AI Risk Assessment</span>
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Your spending rate is stable. However, Saturday's projected expenses (₹1,400) represent your peak spending day. Ensure your Paytm Wallet balance remains above ₹2,000 to cover upcoming auto-debits smoothly.
          </p>
          <div className="pt-2">
            <span className="text-[10px] bg-sky-500/20 text-sky-400 px-2.5 py-1 rounded-lg border border-sky-500/30 font-semibold">
              Model Version: Scikit-Forecast v1.2 (Gemini Enriched)
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};
