# Verification Specification & Traceability Matrix: Paytm WalletIQ

## 1. Traceability Matrix

| Requirement ID | Feature Spec | Implementation Task | Verification Test Case |
| -------------- | ------------ | ------------------- | ---------------------- |
| REQ-ZERO-01    | F-06: Zero-State Init | TSK-01 | TC-Z1: New user shows ₹0 dashboard with empty state CTAs |
| REQ-ZERO-02    | F-06: Zero-State Init | TSK-01 | TC-Z2: Existing user data preserved after app updates |
| REQ-ZERO-03    | F-06: Zero-State Init | TSK-01 | TC-Z3: AI predictions show "Not enough data" when no transactions |
| REQ-ONB-01     | F-07: Onboarding | TSK-02 | TC-O1: First-time user sees welcome wizard on app load |
| REQ-ONB-02     | F-07: Onboarding | TSK-02 | TC-O2: User can skip onboarding and complete later |
| REQ-ONB-03     | F-07: Onboarding | TSK-02 | TC-O3: Step 1-5 complete with valid data entered |
| REQ-ONB-04     | F-07: Onboarding | TSK-02 | TC-O4: Language selection persists across sessions |
| REQ-HELP-01    | F-08: Help Centre | TSK-03 | TC-H1: Help section accessible from dashboard navigation |
| REQ-HELP-02    | F-08: Help Centre | TSK-03 | TC-H2: All 8 tutorials load and display correctly |
| REQ-HELP-03    | F-08: Help Centre | TSK-03 | TC-H3: Tutorial progress tracking works |
| REQ-WAL-01     | F-01         | TSK-04, TSK-05      | TC-01: Verify Net Worth calculation across wallets & banks |
| REQ-WAL-02     | F-01         | TSK-05              | TC-02: Test transaction search and category filter |
| REQ-TXN-01     | F-09: Transactions | TSK-06 | TC-T1: Add manual transaction successfully saves |
| REQ-TXN-02     | F-09: Transactions | TSK-06 | TC-T2: CSV import validates and adds transactions |
| REQ-TXN-03     | F-09: Transactions | TSK-06 | TC-T3: Duplicate detection prevents double-imports |
| REQ-BUD-01     | F-03, F-10: Budget Manager | TSK-07 | TC-06: Verify budget warning color change at 80% limit |
| REQ-BUD-02     | F-10: Budget Manager | TSK-07 | TC-07: Verify budget creation/deletion works |
| REQ-GOL-01     | F-11: Savings Goals | TSK-08 | TC-G1: Create savings goal with target amount/date |
| REQ-GOL-02     | F-11: Savings Goals | TSK-08 | TC-G2: Progress percentage calculates correctly |
| REQ-REC-01     | F-12: Recurring | TSK-09 | TC-R1: Add recurring expense and verify next due date |
| REQ-SUB-01     | F-13: Subscriptions | TSK-10 | TC-S1: Subscription total displays correctly |
| REQ-CAL-01     | F-14: Calendar | TSK-11 | TC-C1: Financial calendar shows transactions/bills |
| REQ-ANA-01     | F-15: Analytics | TSK-12 | TC-A1: Spending charts display actual transaction data |
| REQ-AI-01      | F-02         | TSK-01, TSK-05      | TC-03: Verify Gemini auto-categorization of raw merchants |
| REQ-AI-02      | F-02         | TSK-01, TSK-05      | TC-04: Test AI Spending Health Score computation |
| REQ-AI-03      | F-04         | TSK-01, TSK-06      | TC-05: Test Copilot chat query on weekly expenses |
| REQ-AI-04      | F-16: Enhanced AI | TSK-13 | TC-AI1: AI responds in Hindi/Hinglish correctly |
| REQ-AI-05      | F-16: Enhanced AI | TSK-13 | TC-AI2: AI shows insufficient data message when needed |
| REQ-RPT-01     | F-17: Reports | TSK-14 | TC-RP1: Export transactions to CSV successfully |
| REQ-THM-01     | F-18: Personalization | TSK-15 | TC-TH1: Light/dark theme toggle persists |
| REQ-MOB-01     | F-19: Mobile UX | TSK-16 | TC-M1: All features accessible on mobile viewport |
| REQ-SEC-01     | Security     | TSK-10              | TC-09: Verify API key isolation in Express backend |

## 2. Test Execution Protocol
- Run `npm run build` and `npm run lint` to verify zero TypeScript or build errors.
- Verify all localStorage keys persist data correctly.
- Manual browser verification of all UI interactive flows.
- Test on mobile (320px) and desktop (1440px+) viewports.
- Verify zero-state for new user profile.
- Verify existing user data not affected by updates.

## 3. Completion Criteria
All test cases above must pass before marking the project as complete.
