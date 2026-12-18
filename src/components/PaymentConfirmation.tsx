import React, { useState } from 'react';
import { QrCode, CheckCircle, Clock, User, AlertCircle } from 'lucide-react';
import { UPIData } from './QRScanner';

interface PaymentConfirmationProps {
  upiData: UPIData;
  onConfirm: (upiData: UPIData) => void;
  onCancel: () => void;
  walletBalance?: number;
}

export const PaymentConfirmation: React.FC<PaymentConfirmationProps> = ({
  upiData,
  onConfirm,
  onCancel,
  walletBalance = 5000
}) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConfirmPayment = async () => {
    setIsProcessing(true);
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Check sufficient balance
      const amount = upiData.amount ? parseFloat(upiData.amount) : 0;
      if (amount > (walletBalance || 0)) {
        // In real app, would show insufficient funds
        onConfirm(upiData);
        return;
      }

      onConfirm(upiData);
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const amount = upiData.amount ? parseFloat(upiData.amount) : 0;

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center space-x-3">
        <button
          onClick={onCancel}
          className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition"
          aria-label="Go back"
        >
          <span className="text-xl font-bold text-[#172B4D]">‹</span>
        </button>
        <h2 className="text-base font-bold text-[#172B4D] flex-1">Payment Confirmation</h2>
      </div>

      {/* Payment Details */}
      <main className="flex-1 p-5">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 mb-5">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-sky-500/10 flex items-center justify-center mx-auto mb-3">
              <User className="w-8 h-8 text-[#00BAF2]" />
            </div>
            <h3 className="text-lg font-bold text-[#172B4D] mb-1">{upiData.payeeName || upiData.payeeVPA}</h3>
            {upiData.merchantName && (
              <p className="text-sm text-[#657786]">{upiData.merchantName}</p>
            )}
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-xs text-[#657786]">UPI ID (VPA)</span>
              <span className="text-xs font-medium text-[#172B4D]">{upiData.payeeVPA}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs text-[#657786]">Transaction Purpose</span>
              <span className="text-xs font-medium text-[#172B4D]">{upiData.transactionPurpose || 'Payment'}</span>
            </div>

            {upiData.merchantCity && (
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#657786]">Location</span>
                <span className="text-xs font-medium text-[#172B4D]">{upiData.merchantCity}, {upiData.merchantState}</span>
              </div>
            )}

            {upiData.amount && (
              <div className="border-t border-slate-100 pt-3 flex justify-between items-center">
                <span className="text-xs text-[#657786]">Amount to Pay</span>
                <span className="text-xl font-black text-[#00BAF2]">₹{amount.toFixed(2)}</span>
              </div>
            )}
          </div>

          <div className="bg-slate-50 rounded-xl p-4 mb-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs text-[#657786]">Your Wallet Balance</span>
              <span className="text-xs font-medium text-[#172B4D]">₹{walletBalance?.toLocaleString()}</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2.5">
              <div
                className="bg-[#00BAF2] h-full rounded-full"
                style={{ width: `${Math.min(100, (walletBalance || 0) / 100 * 100)}%` }}
              ></div>
            </div>
            {amount > 0 && (
              <p className="text-xs text-slate-500 mt-1">
                {amount > (walletBalance || 0) ? 'Insufficient balance' : 'Sufficient balance available'}
              </p>
            )}
          </div>

          {/* Security Badge */}
          <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 flex items-center space-x-3 mb-6">
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <p className="text-xs font-bold text-emerald-700">Secure UPI Payment</p>
              <p className="text-xs text-emerald-600">Encrypted & Verified</p>
            </div>
          </div>
        </div>

        {/* Processing Status */}
        {isProcessing && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center space-x-3 mb-5">
            <Clock className="w-5 h-5 text-amber-600 animate-pulse" />
            <div>
              <p className="text-sm font-bold text-amber-800">Processing Payment...</p>
              <p className="text-xs text-amber-700">Please wait while we initiate the UPI transaction</p>
            </div>
          </div>
        )}
      </main>

      {/* Action Buttons */}
      <div className="bg-white p-5 border-t border-slate-200">
        <button
          onClick={onCancel}
          className="w-full py-2.5 bg-slate-100 text-[#172B4D] rounded-xl font-medium hover:bg-slate-200 transition mb-3"
          disabled={isProcessing}
        >
          Cancel
        </button>

        <button
          onClick={handleConfirmPayment}
          disabled={isProcessing}
          className="w-full py-2.5 bg-[#00BAF2] text-white rounded-xl font-bold text-base hover:bg-sky-500 transition flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? (
            <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
          ) : (
            <>
              <QrCode className="w-5 h-5" />
              <span>Confirm ₹{amount.toFixed(2)}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};