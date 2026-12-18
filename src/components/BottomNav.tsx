import React from 'react';
import { Home, Wallet, QrCode, ReceiptText, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onScanQr?: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab, onScanQr }) => {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'smart-balance', label: 'Balance', icon: Wallet },
    { id: 'scanner', label: 'Scan', icon: QrCode, isAction: true },
    { id: 'transactions', label: 'History', icon: ReceiptText },
    { id: 'settings', label: 'Profile', icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 shadow-lg px-2 py-1.5 flex justify-around items-center" role="navigation" aria-label="Bottom navigation">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        const isAction = item.isAction;

        if (isAction) {
          return (
            <button
              key={item.id}
              onClick={onScanQr}
              className="flex flex-col items-center -mt-5 group"
              aria-label="Scan & Pay"
            >
              <div className="w-14 h-14 rounded-full bg-[#00BAF2] text-white flex items-center justify-center shadow-lg shadow-sky-500/40 border-4 border-white transition transform active:scale-95">
                <Icon className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold text-[#172B4D] mt-1">Scan & Pay</span>
            </button>
          );
        }

        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center py-1 px-3 transition rounded-xl ${
              isActive
                ? 'text-[#00BAF2] bg-sky-50'
                : 'text-[#657786] hover:text-[#172B4D] hover:bg-slate-50'
            }`}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.75]'}`} />
            <span className={`text-[10px] mt-1 ${isActive ? 'font-bold text-[#00BAF2]' : 'font-medium'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};