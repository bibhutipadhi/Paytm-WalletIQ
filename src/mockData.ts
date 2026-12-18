import { WalletAccount, Transaction, Budget, SmartPot, Reward, PredictionDay } from './types';

export const initialWallets: WalletAccount[] = [
  {
    id: 'w-1',
    name: 'Paytm Wallet',
    type: 'wallet',
    accountNumberMasked: '•••• 8921',
    balance: 2450.00,
    color: 'bg-sky-500'
  },
  {
    id: 'w-2',
    name: 'Paytm UPI (Axis)',
    type: 'upi',
    accountNumberMasked: '•••• @paytm',
    balance: 8120.50,
    color: 'bg-blue-600'
  },
  {
    id: 'w-3',
    name: 'HDFC Savings Bank',
    type: 'bank',
    accountNumberMasked: '•••• 4310',
    balance: 34500.00,
    color: 'bg-indigo-600'
  },
  {
    id: 'w-4',
    name: 'SBI Credit Card',
    type: 'credit_card',
    accountNumberMasked: '•••• 9012',
    balance: -4200.00,
    color: 'bg-amber-600'
  }
];

export const initialTransactions: Transaction[] = [
  {
    id: 'tx-1',
    accountId: 'w-1',
    merchant: 'Swiggy Instamart',
    amount: 340.00,
    type: 'debit',
    category: 'Groceries',
    timestamp: '2026-12-16T19:30:00Z',
    paymentMode: 'Paytm Wallet'
  },
  {
    id: 'tx-2',
    accountId: 'w-2',
    merchant: 'Uber Rides',
    amount: 285.00,
    type: 'debit',
    category: 'Transport',
    timestamp: '2026-12-16T09:15:00Z',
    paymentMode: 'UPI'
  },
  {
    id: 'tx-3',
    accountId: 'w-2',
    merchant: 'PVR Cinemas',
    amount: 850.00,
    type: 'debit',
    category: 'Entertainment',
    timestamp: '2026-12-15T21:00:00Z',
    paymentMode: 'UPI'
  },
  {
    id: 'tx-4',
    accountId: 'w-3',
    merchant: 'Salary Credit - TechCorp',
    amount: 45000.00,
    type: 'credit',
    category: 'Salary',
    timestamp: '2026-12-01T10:00:00Z',
    paymentMode: 'Bank Transfer'
  },
  {
    id: 'tx-5',
    accountId: 'w-1',
    merchant: 'Zomato',
    amount: 450.00,
    type: 'debit',
    category: 'Food & Dining',
    timestamp: '2026-12-12T14:20:00Z',
    paymentMode: 'Paytm Wallet',
    isAnomaly: true,
    notes: 'Unusual 150% above your average food spend'
  },
  {
    id: 'tx-6',
    accountId: 'w-2',
    merchant: 'Electricity Bill - BESCOM',
    amount: 1420.00,
    type: 'debit',
    category: 'Bills & Utilities',
    timestamp: '2026-12-10T11:00:00Z',
    paymentMode: 'Paytm UPI'
  },
  {
    id: 'tx-7',
    accountId: 'w-2',
    merchant: 'Amazon India',
    amount: 1999.00,
    type: 'debit',
    category: 'Shopping',
    timestamp: '2026-12-08T16:45:00Z',
    paymentMode: 'UPI'
  },
  {
    id: 'tx-8',
    accountId: 'w-1',
    merchant: 'Metro Recharge',
    amount: 500.00,
    type: 'debit',
    category: 'Transport',
    timestamp: '2026-12-05T08:30:00Z',
    paymentMode: 'Paytm Wallet'
  }
];

export const initialBudgets: Budget[] = [
  { id: 'b-1', category: 'Food & Dining', limit: 6000, spent: 4250, month: '2026-12' },
  { id: 'b-2', category: 'Transport', limit: 3000, spent: 1850, month: '2026-12' },
  { id: 'b-3', category: 'Shopping', limit: 5000, spent: 3999, month: '2026-12' },
  { id: 'b-4', category: 'Bills & Utilities', limit: 4000, spent: 1420, month: '2026-12' },
  { id: 'b-5', category: 'Entertainment', limit: 2500, spent: 1650, month: '2026-12' }
];

export const initialSmartPots: SmartPot[] = [
  { id: 'p-1', name: 'Goa Trip 2027', targetAmount: 15000, currentAmount: 6850, roundUpRule: true, icon: '✈️' },
  { id: 'p-2', name: 'New Smartphone', targetAmount: 40000, currentAmount: 24500, roundUpRule: true, icon: '📱' },
  { id: 'p-3', name: 'Emergency Safety Buffer', targetAmount: 20000, currentAmount: 18000, roundUpRule: false, icon: '🛡️' }
];

export const initialRewards: Reward[] = [
  { id: 'r-1', title: 'Scratch Card - ₹50 Cashback', merchant: 'Zomato', rewardType: 'scratch_card', amount: 50, isClaimed: false, expiryDate: '2026-12-25' },
  { id: 'r-2', title: 'Flat ₹100 Off on Flight Booking', merchant: 'Paytm Travel', rewardType: 'discount', amount: 100, isClaimed: false, expiryDate: '2026-12-31' },
  { id: 'r-3', title: 'Cashback ₹25 Received', merchant: 'BESCOM Bill', rewardType: 'cashback', amount: 25, isClaimed: true, expiryDate: '2026-12-10' }
];

export const forecastData: PredictionDay[] = [
  { day: 'Thu', date: 'Dec 17', predictedExpense: 320, lowerBound: 200, upperBound: 450 },
  { day: 'Fri', date: 'Dec 18', predictedExpense: 850, lowerBound: 600, upperBound: 1200 },
  { day: 'Sat', date: 'Dec 19', predictedExpense: 1400, lowerBound: 1000, upperBound: 1850 },
  { day: 'Sun', date: 'Dec 20', predictedExpense: 950, lowerBound: 700, upperBound: 1300 },
  { day: 'Mon', date: 'Dec 21', predictedExpense: 410, lowerBound: 300, upperBound: 600 },
  { day: 'Tue', date: 'Dec 22', predictedExpense: 380, lowerBound: 250, upperBound: 550 },
  { day: 'Wed', date: 'Dec 23', predictedExpense: 450, lowerBound: 320, upperBound: 680 }
];
