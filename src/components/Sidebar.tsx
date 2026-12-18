import React from 'react';
import {
  LayoutDashboard, ReceiptText, TrendingUp, Wallet,
  Calculator, MessageSquareText, Award, ShieldAlert, Settings,
  Sparkles, QrCode
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions & CSV', icon: ReceiptText },
    { id: 'forecast', label: 'Spending Forecast', icon: TrendingUp },
    { id: 'smart-balance', label: 'Smart Balance Planner', icon: Wallet },
    { id: 'scanner', label: 'Scan & Pay', icon: QrCode },
    { id: 'simulator', label: 'Financial Simulator', icon: Calculator },
    { id: 'copilot', label: 'Ask WalletIQ', icon: MessageSquareText, badge: 'AI' },
    { id: 'health', label: 'Financial Health', icon: ShieldAlert },
    { id: 'rewards', label: 'Rewards & Offers', icon: Award },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-full md:w-64 bg-slate-900 border-r border-slate-800 p-4 shrink-0 flex md:flex-col justify-between overflow-x-auto md:overflow-y-auto" role="navigation" aria-label="Main navigation">
      <div className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-1.5 w-full">
        <div className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase px-3 py-2 hidden md:block">
          Financial Hub
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition whitespace-nowrap ${
                isActive
                  ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/25 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-sky-500/20 text-sky-400'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="hidden md:block mt-8 p-3.5 rounded-xl bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700/60 text-xs">
        <div className="font-bold text-sky-400 mb-1 flex items-center space-x-1">
          <Sparkles className="w-4 h-4" />
          <span>Demo Mode</span>
        </div>
        <p className="text-slate-400 leading-relaxed text-[11px]">
          Simulated transaction history & Gemini AI powered forecasts. No real money required.
        </p>
      </div>
    </aside>
  );
};