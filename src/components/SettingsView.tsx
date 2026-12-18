import React, { useState } from 'react';
import { Settings, Shield, Bell, Globe, Save } from 'lucide-react';

interface SettingsViewProps {
  language: string;
  setLanguage: (lang: string) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ language, setLanguage }) => {
  const [saved, setSaved] = useState(false);
  const [buffer, setBuffer] = useState('2000');
  const [alerts, setAlerts] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center space-x-2 text-sky-400 text-xs font-medium mb-1">
          <Settings className="w-4 h-4 text-slate-400" />
          <span>Platform Settings & Preferences</span>
        </div>
        <h1 className="text-xl font-black text-white">WalletIQ Configuration</h1>
        <p className="text-xs text-slate-400 mt-1">
          Customize emergency safety buffers, notification alerts, and language preferences.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
        <form onSubmit={handleSave} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-2 flex items-center space-x-2">
                <Globe className="w-4 h-4 text-sky-400" />
                <span>Preferred Language</span>
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-slate-800 text-white text-xs rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-sky-500"
              >
                <option value="English">English</option>
                <option value="Hindi">हिन्दी (Hindi)</option>
                <option value="Hinglish">Hinglish</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-2 flex items-center space-x-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>Emergency Safety Buffer (₹)</span>
              </label>
              <input
                type="number"
                value={buffer}
                onChange={(e) => setBuffer(e.target.value)}
                className="w-full bg-slate-800 text-white text-xs rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-800/60 border border-slate-700/60 rounded-xl">
            <div className="flex items-center space-x-3">
              <Bell className="w-5 h-5 text-amber-400" />
              <div>
                <div className="font-bold text-white text-xs sm:text-sm">Spending Anomaly & Budget Alerts</div>
                <div className="text-[11px] text-slate-400">Receive instant AI notifications when spending exceeds historical averages.</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={alerts}
              onChange={(e) => setAlerts(e.target.checked)}
              className="w-4 h-4 accent-sky-500 rounded cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            {saved ? (
              <span className="text-xs text-emerald-400 font-bold flex items-center space-x-1">
                <span>Settings saved successfully!</span>
              </span>
            ) : (
              <span className="text-xs text-slate-500">Changes apply instantly</span>
            )}
            <button
              type="submit"
              className="px-5 py-2.5 bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs rounded-xl shadow transition flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>

        </form>
      </div>

    </div>
  );
};
