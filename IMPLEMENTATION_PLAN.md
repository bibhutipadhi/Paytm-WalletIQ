# WalletIQ Advanced Functionality Implementation Plan

## Overview

This document outlines the implementation plan for transforming the current Paytm WalletIQ demo into a complete, interactive, beginner-friendly AI-powered personal finance platform.

## Current State Analysis

### Existing Components
- ✅ DashboardView - Main dashboard with demo data
- ✅ BottomNav - Mobile navigation
- ✅ Navbar - Top navigation with language selector
- ✅ Sidebar - Desktop navigation
- ✅ TransactionsView - Transaction management (add, search, filter)
- ✅ SmartBalanceView - Balance planner and Smart Pots
- ✅ SimulatorView - Purchase simulator
- ✅ AskWalletIQView - AI assistant
- ✅ HealthScoreView - Financial health metrics
- ✅ ForecastView - Spending predictions
- ✅ RewardsView - Rewards display
- ✅ SettingsView - Settings management

### Current Data Structure (`src/types.ts`)
```typescript
WalletAccount, Transaction, Budget, SmartPot, Reward, PredictionDay
```

### Current Mock Data (`src/mockData.ts`)
- Hardcoded demo values (wallet balances, transactions, budgets)
- No user persistence
- No onboarding state

### API Layer (`server.ts`)
- `/api/v1/health` - Health check
- `/api/v1/ai/chat` - AI chat endpoint
- `/api/v1/ai/analyze` - AI analysis endpoint
- `/api/v1/budgets` - Budget updates

## Phase 1: Zero-State Initialization System

### 1.1 User Data Model
Create new types in `src/types.ts`:
```typescript
interface User {
  id: string;
  displayName: string;
  email?: string;
  currency: string;
  language: string;
  monthlyIncome?: number;
  monthlyBudget?: number;
  onboardingCompleted: boolean;
  createdAt: string;
  preferences: UserPreferences;
}

interface UserPreferences {
  showTutorial: boolean;
  theme: 'light' | 'dark';
  privacyMode: boolean;
}

interface OnboardingProgress {
  step: number;
  completedSteps: number[];
  skippedSteps: number[];
}

interface RecurringExpense {
  id: string;
  category: string;
  amount: number;
  frequency: 'monthly' | 'weekly' | 'annual';
  nextDueDate: string;
  description: string;
}

interface Subscription {
  id: string;
  name: string;
  amount: number;
  renewalDate: string;
  category: string;
}

interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  createdAt: string;
  roundUpEnabled: boolean;
}
```

### 1.2 State Management
Update `src/App.tsx` to use localStorage for user data:
- User profile persistence
- Transaction, budget, pot, subscription storage
- Onboarding progress tracking

### 1.3 Zero-State Dashboard
Modify `DashboardView.tsx` to:
- Show ₹0 values when no transactions exist
- Display "Not enough data yet" for AI predictions
- Show helpful empty state with CTAs:
  - Add Transaction
  - Import Transactions
  - Start Guided Setup

## Phase 2: New User Onboarding System

### 2.1 Onboarding Component (`src/components/OnboardingWizard.tsx`)

**Step 1: Welcome**
- Title: "Welcome to WalletIQ"
- Description of AI-powered financial companion
- CTA: "Get Started"

**Step 2: Basic Setup**
- Display name input
- Currency selector (default INR)
- Monthly income (optional)
- Monthly budget (optional)
- Language selector (English/Hindi/Hinglish)
- Financial goals (multi-select)

**Step 3: Financial Data Options**
- Option A: Add transactions manually (redirect to TransactionsView)
- Option B: Import CSV (show template download)
- Option C: Start empty (proceed to dashboard)

**Step 4: Financial Goals**
- Save money every month
- Control spending
- Track daily expenses
- Plan purchases
- Build emergency fund

**Step 5: Complete Setup**
- Personalized completion message
- CTA: "Open My Dashboard"
- Link to "Help & Tutorials"

### 2.2 Onboarding Integration
- Check `user.onboardingCompleted` on app load
- Show wizard for new users
- Allow skip (save progress in localStorage)
- Show progress indicator

## Phase 3: Help & Tutorials Centre

### 3.1 Tutorial Component (`src/components/TutorialCentre.tsx`)

**8 Interactive Tutorials:**
1. Understanding Your Dashboard
2. Adding Transactions
3. Importing Transactions (CSV)
4. Understanding AI Insights
5. Using Ask WalletIQ
6. Financial Future Simulator
7. Managing Budgets
8. Privacy and Security

**Tutorial Features:**
- Step-by-step cards with progress indicator
- Next/Previous navigation
- Screenshots/interface previews
- Mark as completed / Restart / Skip
- Contextual help icons

### 3.2 Navigation Integration
Add to Sidebar menu:
```javascript
{ id: 'help', label: 'Help & Tutorials', icon: HelpCircle }
```

## Phase 4: Enhanced Financial Features

### 4.1 Monthly Budget Manager
- Create/edit/delete category budgets
- Progress bars with 80% warning threshold
- Remaining budget calculation
- Budget history tracking

### 4.2 Savings Goal Tracker
- Create goals with target amount/date
- Track progress percentage
- Manual deposits
- Round-up rule integration

### 4.3 Recurring Expense Manager
- Add rent, subscriptions, bills
- Frequency selection (monthly/weekly/annual)
- Next due date display
- Total recurring expenses summary

### 4.4 Subscription Tracker
- Add/remove subscriptions
- Auto-renewal dates
- Total monthly subscription costs
- Renewal reminders

### 4.5 Smart Financial Calendar
- Transaction timeline view
- Upcoming bills markers
- Budget review dates
- Savings milestones

### 4.6 Advanced Spending Analytics
- Daily/weekly/monthly charts
- Category breakdown
- Income vs expenses
- Month-over-month comparison
- Empty states when no data

### 4.7 Smart Notifications
- Budget threshold alerts
- High spending warnings
- Bill reminders
- Savings milestones
- Monthly summaries

### 4.8 Export Financial Reports
- CSV export for transactions
- Category-wise spending reports
- Monthly expense summaries
- Budget utilization reports

## Phase 5: Enhanced Ask WalletIQ

### 5.1 Multi-language Support
- English queries
- Hindi queries
- Hinglish queries

### 5.2 Real Data Integration
- Use actual transaction data
- Use actual balances
- Show when data is insufficient
- Explain estimates clearly

### 5.3 Example Questions UI
- Pre-built question cards
- Voice input option
- Query history

## Phase 6: Dashboard Personalization

### 6.1 Widget Customization
- Choose visible widgets
- Reorder sections
- Compact vs expanded view

### 6.2 Theme Toggle
- Light/Dark mode toggle
- System preference detection
- Persistent theme choice

### 6.3 View Preferences
- Monthly vs weekly view
- Default landing page
- Language preference

## Phase 7: Mobile UX Improvements

### 7.1 Bottom Navigation Updates
- Add Help icon
- Improve active state indication

### 7.2 Touch Targets
- Minimum 44px touch targets
- Adequate spacing

### 7.3 Mobile Forms
- Single-column form layout
- Sticky action buttons

## Phase 8: Backend & Data Persistence

### 8.1 Local Storage Strategy
Key-value storage:
- `walletiq_user` - User profile
- `walletiq_transactions` - Transaction array
- `walletiq_budgets` - Budget array
- `walletiq_pots` - Smart pots
- `walletiq_subscriptions` - Subscriptions
- `walletiq_recurring` - Recurring expenses
- `walletiq_goals` - Savings goals
- `walletiq_onboarding` - Onboarding progress

### 8.2 Data Validation
- Currency-safe calculations (use toFixed(2) or decimal.js)
- Date format consistency (ISO 8601)
- Duplicate transaction prevention
- Input sanitization

### 8.3 Server API Updates
- POST `/api/v1/user` - Create user profile
- GET `/api/v1/user/:id` - Get user data
- PUT `/api/v1/user/:id` - Update user data
- DELETE `/api/v1/user/:id` - Delete user (optional)

## Phase 9: Navigation Structure

Current mapping (update as needed):
1. Home (dashboard)
2. Transactions & CSV
3. Budgets (new)
4. Savings Goals (new)
5. AI Insights
6. Financial Simulator
7. Calendar (new)
8. Subscriptions (new)
9. Reports (new)
10. Ask WalletIQ
11. Help & Tutorials (new)
12. Settings

## Implementation Tasks

### Task 1: Data Models & Storage
- [ ] Update `src/types.ts` with new interfaces
- [ ] Create `src/utils/storage.ts` for localStorage helpers
- [ ] Create `src/utils/formatters.ts` for currency/date formatting

### Task 2: Zero-State Implementation
- [ ] Create `src/components/EmptyState.tsx`
- [ ] Update `DashboardView.tsx` with zero-state logic
- [ ] Update financial calculations to handle empty data

### Task 3: Onboarding System
- [ ] Create `src/components/OnboardingWizard.tsx`
- [ ] Create `src/components/OnboardingStep*.tsx` for each step
- [ ] Integrate with App.tsx state management
- [ ] Update Sidebar with onboarding status

### Task 4: Tutorial Centre
- [ ] Create `src/components/TutorialCentre.tsx`
- [ ] Create tutorial content components
- [ ] Add to navigation

### Task 5: Budget Manager
- [ ] Create `src/components/BudgetManager.tsx`
- [ ] Add budget CRUD functionality
- [ ] Add 80% warning system
- [ ] Add to navigation

### Task 6: Savings Goals
- [ ] Create `src/components/SavingsGoals.tsx`
- [ ] Add goal creation/editing
- [ ] Add progress tracking

### Task 7: Recurring Expenses
- [ ] Create `src/components/RecurringExpenses.tsx`
- [ ] Add expense management
- [ ] Add next due date calculations

### Task 8: Subscriptions
- [ ] Create `src/components/Subscriptions.tsx`
- [ ] Add subscription management
- [ ] Add totals calculation

### Task 9: Financial Calendar
- [ ] Create `src/components/FinancialCalendar.tsx`
- [ ] Integrate with transactions/budgets
- [ ] Add event markers

### Task 10: Analytics & Charts
- [ ] Create `src/components/SpendingAnalytics.tsx`
- [ ] Add Recharts visualization
- [ ] Add category breakdown

### Task 11: Enhanced AI Assistant
- [ ] Update `AskWalletIQView.tsx` for multi-language
- [ ] Add example questions
- [ ] Integrate with real data

### Task 12: Reports & Export
- [ ] Create `src/components/Reports.tsx`
- [ ] Add CSV export functionality
- [ ] Add chart export option

## Verification Test Cases

| Requirement ID | Test Case | Expected Result |
|----------------|-----------|-----------------|
| REQ-ZERO-01 | New user opens app | Shows zero-state with CTAs |
| REQ-ZERO-02 | Existing user data preserved | All data loads correctly |
| REQ-ONB-01 | User completes onboarding | Profile saved to localStorage |
| REQ-ONB-02 | User skips onboarding | Can access app, prompts later |
| REQ-HELP-01 | Help section accessible | All 8 tutorials available |
| REQ-BUD-01 | Budget warning at 80% | Shows rose color warning |
| REQ-SAV-01 | Savings goal creation | Goal saved and tracked |
| REQ-REC-01 | Recurring expenses | Next due date calculated |
| REQ-SUB-01 | Subscription totals | Sum of all subscriptions |
| REQ-CAL-01 | Calendar shows events | Transactions/bills visible |
| REQ-EXP-01 | CSV export works | Valid CSV file generated |
| REQ-AI-01 | AI uses real data | Shows actual transaction insights |
| REQ-MOB-01 | Mobile responsive | All features accessible |
| REQ-THM-01 | Theme toggle works | Light/Dark mode persists |

## Final Acceptance Criteria Checklist

- [ ] New users see clean zero-value dashboard
- [ ] Existing user data preserved after changes
- [ ] Onboarding system complete and functional
- [ ] Help/tutorials center fully implemented
- [ ] Transactions can be added and imported
- [ ] Budgets and savings goals fully functional
- [ ] Recurring expenses tracked correctly
- [ ] Subscriptions managed with renewal dates
- [ ] Financial calendar displays events
- [ ] Analytics show meaningful data (or empty states)
- [ ] Ask WalletIQ responds to real queries
- [ ] Reports can be exported to CSV
- [ ] Mobile and desktop layouts work
- [ ] Light/dark themes toggle properly
- [ ] All languages supported
- [ ] All existing features remain intact
- [ ] No fake financial figures displayed
- [ ] Performance optimized (Lighthouse 90+)

## Estimated Development Time

| Phase | Estimated Hours |
|-------|-----------------|
| Phase 1: Zero-State | 8-10 hrs |
| Phase 2: Onboarding | 12-15 hrs |
| Phase 3: Tutorials | 8-10 hrs |
| Phase 4: Financial Features | 20-25 hrs |
| Phase 5: Enhanced AI | 6-8 hrs |
| Phase 6: Personalization | 4-6 hrs |
| Phase 7: Mobile UX | 6-8 hrs |
| Phase 8: Backend | 8-10 hrs |
| Phase 9: Navigation | 4-6 hrs |
| **Total** | **86-116 hrs** |

## Notes

1. All implementations must preserve existing Paytm-inspired visual design
2. No inline styles (except for legitimate dynamic calculations)
3. Tailwind CSS v4 with semantic color system
4. WCAG 2.1 AA compliance throughout
5. Mobile-first responsive design
6. TypeScript strict typing