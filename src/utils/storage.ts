// Storage utility for WalletIQ - localStorage helpers
import {
  User,
  Transaction,
  Budget,
  SmartPot,
  Subscription,
  RecurringExpense,
  SavingsGoal
} from '../types';

// Storage keys
const STORAGE_KEYS = {
  USER: 'walletiq_user',
  TRANSACTIONS: 'walletiq_transactions',
  BUDGETS: 'walletiq_budgets',
  POTS: 'walletiq_pots',
  SUBSCRIPTIONS: 'walletiq_subscriptions',
  RECURRING: 'walletiq_recurring',
  GOALS: 'walletiq_goals',
  ONBOARDING: 'walletiq_onboarding'
} as const;

// Default empty user state
export const createDefaultUser = (): User => ({
  id: 'user-' + Date.now(),
  displayName: '',
  currency: 'INR',
  language: 'English',
  onboardingCompleted: false,
  createdAt: new Date().toISOString(),
  preferences: {
    showTutorial: true,
    theme: 'light',
    privacyMode: false
  }
});

// Default data
export const getDefaultTransactions = (): Transaction[] => [];
export const getDefaultBudgets = (): Budget[] => [];
export const getDefaultPots = (): SmartPot[] => [];
export const getDefaultSubscriptions = (): Subscription[] => [];
export const getDefaultRecurring = (): RecurringExpense[] => [];
export const getDefaultGoals = (): SavingsGoal[] => [];

// Storage helpers
export const storage = {
  // User
  getUser: (): User | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  setUser: (user: User): void => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },

  // Transactions
  getTransactions: (): Transaction[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      return data ? JSON.parse(data) : getDefaultTransactions();
    } catch {
      return getDefaultTransactions();
    }
  },

  setTransactions: (transactions: Transaction[]): void => {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  },

  addTransaction: (tx: Transaction): void => {
    const existing = storage.getTransactions();
    storage.setTransactions([tx, ...existing]);
  },

  deleteTransaction: (id: string): void => {
    storage.setTransactions(storage.getTransactions().filter(t => t.id !== id));
  },

  // Budgets
  getBudgets: (): Budget[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.BUDGETS);
      return data ? JSON.parse(data) : getDefaultBudgets();
    } catch {
      return getDefaultBudgets();
    }
  },

  setBudgets: (budgets: Budget[]): void => {
    localStorage.setItem(STORAGE_KEYS.BUDGETS, JSON.stringify(budgets));
  },

  // Smart Pots
  getPots: (): SmartPot[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.POTS);
      return data ? JSON.parse(data) : getDefaultPots();
    } catch {
      return getDefaultPots();
    }
  },

  setPots: (pots: SmartPot[]): void => {
    localStorage.setItem(STORAGE_KEYS.POTS, JSON.stringify(pots));
  },

  // Subscriptions
  getSubscriptions: (): Subscription[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SUBSCRIPTIONS);
      return data ? JSON.parse(data) : getDefaultSubscriptions();
    } catch {
      return getDefaultSubscriptions();
    }
  },

  setSubscriptions: (subscriptions: Subscription[]): void => {
    localStorage.setItem(STORAGE_KEYS.SUBSCRIPTIONS, JSON.stringify(subscriptions));
  },

  // Recurring Expenses
  getRecurring: (): RecurringExpense[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.RECURRING);
      return data ? JSON.parse(data) : getDefaultRecurring();
    } catch {
      return getDefaultRecurring();
    }
  },

  setRecurring: (recurring: RecurringExpense[]): void => {
    localStorage.setItem(STORAGE_KEYS.RECURRING, JSON.stringify(recurring));
  },

  // Savings Goals
  getGoals: (): SavingsGoal[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.GOALS);
      return data ? JSON.parse(data) : getDefaultGoals();
    } catch {
      return getDefaultGoals();
    }
  },

  setGoals: (goals: SavingsGoal[]): void => {
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
  },

  // Onboarding
  getOnboarding: (): { step: number; completedSteps: number[]; skippedSteps: number[] } | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ONBOARDING);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  setOnboarding: (progress: { step: number; completedSteps: number[]; skippedSteps: number[] }): void => {
    localStorage.setItem(STORAGE_KEYS.ONBOARDING, JSON.stringify(progress));
  },

  completeOnboarding: (): void => {
    const user = storage.getUser();
    if (user) {
      user.onboardingCompleted = true;
      storage.setUser(user);
    }
    storage.setOnboarding({ step: 1, completedSteps: [], skippedSteps: [] });
  },

  // Clear all user data (for testing/reset)
  clearAll: (): void => {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
  }
};