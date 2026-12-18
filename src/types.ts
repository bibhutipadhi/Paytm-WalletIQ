export interface WalletAccount {
  id: string;
  name: string;
  type: 'wallet' | 'upi' | 'bank' | 'credit_card';
  accountNumberMasked: string;
  balance: number;
  color: string;
}

export interface Transaction {
  id: string;
  accountId: string;
  merchant: string;
  amount: number;
  type: 'debit' | 'credit';
  category: string;
  timestamp: string;
  paymentMode: string;
  notes?: string;
  isAnomaly?: boolean;
}

export interface Budget {
  id: string;
  category: string;
  limit: number;
  spent: number;
  month: string;
}

export interface SmartPot {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  roundUpRule: boolean;
  icon: string;
}

export interface Reward {
  id: string;
  title: string;
  merchant: string;
  rewardType: 'cashback' | 'scratch_card' | 'discount';
  amount: number;
  isClaimed: boolean;
  expiryDate: string;
}

export interface PredictionDay {
  day: string;
  date: string;
  predictedExpense: number;
  lowerBound: number;
  upperBound: number;
}

export interface User {
  id: string;
  displayName: string;
  currency: string;
  language: string;
  onboardingCompleted: boolean;
  createdAt: string;
  preferences: {
    showTutorial: boolean;
    theme: string;
    privacyMode: boolean;
  };
}

export interface Subscription {
  id: string;
  name: string;
  amount: number;
  billingCycle: 'monthly' | 'quarterly' | 'yearly';
  nextBillingDate: string;
  category: string;
  isActive: boolean;
}

export interface RecurringExpense {
  id: string;
  name: string;
  amount: number;
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  category: string;
  nextDueDate: string;
  isActive: boolean;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  icon: string;
}
