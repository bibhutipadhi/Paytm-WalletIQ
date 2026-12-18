# Data Specification: Paytm WalletIQ

## 1. Entity Models

### WalletAccount
- `id`: string (UUID)
- `name`: string (e.g., "Paytm Wallet", "SBI UPI", "HDFC Savings")
- `type`: 'wallet' | 'upi' | 'bank' | 'credit_card'
- `accountNumberMasked`: string (e.g., "•••• 4829")
- `balance`: number
- `color`: string

### Transaction
- `id`: string (UUID)
- `accountId`: string
- `merchant`: string
- `amount`: number
- `type`: 'debit' | 'credit'
- `category`: string (Food, Utilities, Shopping, Travel, Entertainment, Transfer, Salary)
- `timestamp`: string (ISO)
- `paymentMode`: string
- `notes`: string
- `tags`: string[]

### Budget
- `id`: string
- `category`: string
- `limit`: number
- `spent`: number
- `month`: string (YYYY-MM)

### SmartPot
- `id`: string
- `name`: string
- `targetAmount`: number
- `currentAmount`: number
- `roundUpRule`: boolean
- `icon`: string

### Reward
- `id`: string
- `title`: string
- `merchant`: string
- `rewardType`: 'cashback' | 'scratch_card' | 'discount'
- `amount`: number
- `isClaimed`: boolean
- `expiryDate`: string
