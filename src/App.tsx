import React, { useState, memo } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { DashboardView } from './components/DashboardView';
import { TransactionsView } from './components/TransactionsView';
import { ForecastView } from './components/ForecastView';
import { SmartBalanceView } from './components/SmartBalanceView';
import { SimulatorView } from './components/SimulatorView';
import { AskWalletIQView } from './components/AskWalletIQView';
import { HealthScoreView } from './components/HealthScoreView';
import { RewardsView } from './components/RewardsView';
import { SettingsView } from './components/SettingsView';
import { QRScanner, UPIData } from './components/QRScanner';
import { PaymentConfirmation } from './components/PaymentConfirmation';
import { initialWallets, initialTransactions, initialBudgets, initialSmartPots } from './mockData';
import { WalletAccount, Transaction, Budget, SmartPot } from './types';

// Error Boundary Component
interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 max-w-md w-full">
            <h2 className="text-xl font-black text-[#172B4D] mb-2">Something went wrong</h2>
            <p className="text-[#657786] text-sm mb-4">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-[#00BAF2] text-white rounded-xl font-bold text-sm hover:bg-sky-500 transition"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// Memoized view components for performance
const MemoizedDashboard = memo(DashboardView);
const MemoizedTransactions = memo(TransactionsView);
const MemoizedForecast = memo(ForecastView);
const MemoizedSmartBalance = memo(SmartBalanceView);
const MemoizedSimulator = memo(SimulatorView);
const MemoizedAskWalletIQ = memo(AskWalletIQView);
const MemoizedHealthScore = memo(HealthScoreView);
const MemoizedRewards = memo(RewardsView);
const MemoizedSettings = memo(SettingsView);

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [wallets, setWallets] = useState<WalletAccount[]>(initialWallets);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [budgets, setBudgets] = useState<Budget[]>(initialBudgets);
  const [pots, setPots] = useState<SmartPot[]>(initialSmartPots);
  const [privacyMode, setPrivacyMode] = useState(false);
  const [language, setLanguage] = useState('English');

  // Scanner mode state
  const [showScanner, setShowScanner] = useState(false);
  const [scannedUpiData, setScannedUpiData] = useState<UPIData | null>(null);
  const [showPaymentConfirmation, setShowPaymentConfirmation] = useState(false);

  const handleScanResult = (upiData: UPIData | null) => {
    if (upiData) {
      setScannedUpiData(upiData);
      setShowScanner(false);
      setShowPaymentConfirmation(true);
    }
  };

  const handleConfirmPayment = () => {
    setShowPaymentConfirmation(false);
    setScannedUpiData(null);
    setActiveTab('dashboard');
  };

  const handleCancelPayment = () => {
    setShowPaymentConfirmation(false);
    setScannedUpiData(null);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#F5F7FA] text-[#172B4D] flex flex-col font-sans selection:bg-[#00BAF2] selection:text-white">

        {/* Top Navbar */}
        <Navbar
          privacyMode={privacyMode}
          setPrivacyMode={setPrivacyMode}
          language={language}
          setLanguage={setLanguage}
          setActiveTab={setActiveTab}
        />

        {/* Main Body Layout */}
        <div className="flex-1 flex flex-col md:flex-row max-w-[1500px] w-full mx-auto">

          {/* Sidebar Navigation (Desktop) */}
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

          {/* QR Scanner Modal */}
        {showScanner && (
          <QRScanner
            onScanResult={handleScanResult}
            onCancel={() => setShowScanner(false)}
          />
        )}

        {/* Payment Confirmation Modal */}
        {showPaymentConfirmation && scannedUpiData && (
          <PaymentConfirmation
            upiData={scannedUpiData}
            onConfirm={handleConfirmPayment}
            onCancel={handleCancelPayment}
            walletBalance={wallets.reduce((sum, w) => sum + w.balance, 0)}
          />
        )}

        {/* Dynamic Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto mb-16 md:mb-0" id="main-content" tabIndex={-1}>
          {activeTab === 'dashboard' && (
            <MemoizedDashboard
              wallets={wallets}
              transactions={transactions}
              budgets={budgets}
              pots={pots}
              privacyMode={privacyMode}
              setActiveTab={setActiveTab}
              onScanQr={() => setShowScanner(true)}
            />
          )}

          {activeTab === 'transactions' && (
            <MemoizedTransactions
              transactions={transactions}
              setTransactions={setTransactions}
              privacyMode={privacyMode}
            />
          )}

          {activeTab === 'forecast' && (
            <MemoizedForecast privacyMode={privacyMode} />
          )}

          {activeTab === 'smart-balance' && (
            <MemoizedSmartBalance
              wallets={wallets}
              pots={pots}
              setPots={setPots}
              privacyMode={privacyMode}
            />
          )}

          {activeTab === 'simulator' && (
            <MemoizedSimulator wallets={wallets} privacyMode={privacyMode} />
          )}

          {activeTab === 'copilot' && (
            <MemoizedAskWalletIQ
              wallets={wallets}
              transactions={transactions}
              budgets={budgets}
              language={language}
            />
          )}

          {activeTab === 'health' && (
            <MemoizedHealthScore privacyMode={privacyMode} />
          )}

          {activeTab === 'rewards' && (
            <MemoizedRewards privacyMode={privacyMode} />
          )}

          {activeTab === 'settings' && (
            <MemoizedSettings language={language} setLanguage={setLanguage} />
          )}
        </main>

        </div>

        {/* Fixed Bottom Navigation (Mobile) */}
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} onScanQr={() => setShowScanner(true)} />

      </div>
    </ErrorBoundary>
  );
}