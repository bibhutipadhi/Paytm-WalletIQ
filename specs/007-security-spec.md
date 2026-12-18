# Security Specification: Paytm WalletIQ

## 1. Security & Privacy Guarantees
- **API Key Governance**: `GEMINI_API_KEY` is kept strictly server-side in Express routes (`server.ts`). Client code never touches API keys.
- **Data Masking**: Account numbers and balances are masked with toggleable privacy blur mode.
- **Secure Sandbox**: All user financial records are stored in browser LocalStorage with optional export/import encryption.
- **Input Sanitization**: All merchant notes and query inputs are sanitized against XSS.
