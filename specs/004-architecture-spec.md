# Architecture Specification: Paytm WalletIQ

## 1. System Topology
- **Client**: React SPA hosted via Vite, communicating with Express backend via REST API endpoints and SSE/JSON.
- **Backend**: Node.js / Express server (`server.ts`) exposing secure API routes for Gemini AI proxying, automated data seed, and backup operations.
- **AI Gateway**: Utilizes `@google/genai` SDK on the server side (`GEMINI_API_KEY`) to generate transaction categorization, financial health scores, and conversational answers.

## 2. State Management
- React Context + LocalStorage persistence layer for offline-first responsiveness.
- Modular custom hooks (`useWallet`, `useTransactions`, `useAIAnalyzer`, `useBudgets`, `usePots`, `useRewards`).
