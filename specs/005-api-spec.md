# API Specification: Paytm WalletIQ

## 1. Endpoints

### POST `/api/ai/analyze`
- **Request**: `{ transactions: Transaction[], query?: string }`
- **Response**: `{ insights: string, healthScore: number, recommendations: string[], anomalyDetected: boolean }`

### POST `/api/ai/chat`
- **Request**: `{ messages: { role: 'user' | 'model', content: string }[], context: { wallets: WalletAccount[], recentTransactions: Transaction[] } }`
- **Response**: `{ reply: string }`

### POST `/api/ai/categorize`
- **Request**: `{ merchant: string, amount: number }`
- **Response**: `{ category: string, confidence: number }`
