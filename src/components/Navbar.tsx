import React from 'react';
import { Bell, Search, Eye, EyeOff, Sparkles, User, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  privacyMode: boolean;
  setPrivacyMode: (val: boolean) => void;
  language: string;
  setLanguage: (lang: string) => void;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ privacyMode, setPrivacyMode, language, setLanguage, setActiveTab }) => {
  return (
    <header className="bg-[#00BAF2] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left: Brand & Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <div className="h-10 w-10 rounded-xl bg-white text-[#00BAF2] flex items-center justify-center font-black text-xl shadow-md">
            ₹
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg tracking-tight text-white">Paytm WalletIQ</span>
              <span className="text-[10px] font-bold bg-white/20 text-white px-2 py-0.5 rounded-full border border-white/30 hidden sm:inline">AI Hackathon</span>
            </div>
            <p className="text-[11px] text-sky-100 hidden sm:block font-medium">Your Money. Predicted. Protected. Ready.</p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-2.5 sm:space-x-4">
          
          {/* Language Selector */}
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Select Language"
            className="bg-sky-600/60 text-white text-xs rounded-lg px-2.5 py-1.5 border border-sky-400/40 focus:outline-none font-semibold cursor-pointer"
          >
            <option value="English" className="text-slate-900">English</option>
            <option value="Hindi" className="text-slate-900">हिन्दी</option>
            <option value="Hinglish" className="text-slate-900">Hinglish</option>
          </select>

          {/* Privacy Blur Toggle */}
          <button
            onClick={() => setPrivacyMode(!privacyMode)}
            className="p-2 rounded-xl bg-sky-600/60 hover:bg-sky-600 text-white transition"
            title={privacyMode ? "Show balances" : "Blur balances (Privacy)"}
          >
            {privacyMode ? <EyeOff className="w-4 h-4 text-amber-300" /> : <Eye className="w-4 h-4 text-white" />}
          </button>

          {/* Notifications */}
          <button 
            onClick={() => setActiveTab('rewards')}
            className="p-2 rounded-xl bg-sky-600/60 hover:bg-sky-600 text-white transition relative"
            title="Rewards & Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-amber-400 rounded-full"></span>
          </button>

          {/* Profile Avatar */}
          <button
            onClick={() => setActiveTab('settings')}
            className="h-9 w-9 rounded-full bg-white text-[#00BAF2] font-black text-xs flex items-center justify-center shadow hover:opacity-90 transition"
            title="Profile & Settings"
          >
            <User className="w-4 h-4" />
          </button>

        </div>

      </div>
    </header>
  );
};
