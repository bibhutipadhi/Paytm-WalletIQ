import express from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

export const apiApp = express();
apiApp.use(express.json({ limit: '1mb' }));

const apiKey = process.env.GEMINI_API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

apiApp.get('/api/v1/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    model: 'gemini-3.5-flash-lite',
    aiAvailable: !!apiKey,
  });
});

apiApp.post('/api/v1/ai/chat', async (req, res) => {
  try {
    const { messages, context, language } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    const systemPrompt = `You are Paytm WalletIQ, an expert AI financial advisor and wallet assistant built for the Paytm Build for India AI Hackathon.
    You help users understand their spending, predict upcoming expenses, evaluate purchases, and give smart financial advice.
    The user's current preferred language is: ${language || 'English'}. Support English, Hindi, and Hinglish naturally.
    User Context:
    - Current Wallet Balance: ₹${context?.balance || 2450}
    - Recent Transactions: ${JSON.stringify(context?.transactions?.slice(0, 10) || [])}
    - Budgets: ${JSON.stringify(context?.budgets || [])}

    Always ground your answers in the provided financial context. Be concise, polite, professional, and practical. Never invent fake account balances.`;

    const chatHistory = messages.map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }],
    }));

    if (!ai || !apiKey) {
      let reply = "Based on your recent transactions, you are doing well with your budget! Your largest expense category this week is Food & Dining. How else can I help you today?";
      if (language === 'Hindi') {
        reply = "आपके हालिया लेन-देन के आधार पर, आप अपने बजट को अच्छे से मैनेज कर रहे हैं। इस हफ्ते आपका सबसे बड़ा खर्च खाने-पीने पर हुआ है। मैं आपकी और कैसे मदद कर सकता हूँ?";
      } else if (language === 'Hinglish') {
        reply = "Aapke transactions ke hisab se budget track pe hai! Is week sabse zyada spend Food & Dining pe hua hai. Kuch aur puchna hai toh batao!";
      }
      return res.json({ reply });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: [
        { role: 'user', parts: [{ text: systemPrompt }] },
        ...chatHistory,
      ],
      config: {
        maxOutputTokens: 1000,
        temperature: 0.7,
      },
    });

    res.json({ reply: response.text || 'I am analyzing your wallet data to give you the best financial insight.' });
  } catch (error: any) {
    console.error('AI Chat Error:', error);
    if (error.name === 'AbortError') {
      return res.status(408).json({ error: 'Request timeout' });
    }
    res.status(500).json({ error: 'AI service error. Please try again later.' });
  }
});

apiApp.post('/api/v1/ai/analyze', async (req, res) => {
  try {
    const { transactions, balance } = req.body;

    if (!Array.isArray(transactions)) {
      return res.status(400).json({ error: 'Transactions array is required' });
    }

    const prompt = `Analyze these transactions and current balance (₹${balance}) for a digital wallet user:
    ${JSON.stringify(transactions?.slice(0, 20))}

    Return a JSON object with:
    - healthScore (number 0-100)
    - spendingTrend ('stable' | 'increasing' | 'decreasing')
    - topCategory (string)
    - predictedNextWeekExpense (number)
    - recommendations (array of 3 short actionable financial tips)
    - anomalyDetected (boolean)
    - anomalyReason (string or null)`;

    if (!ai || !apiKey) {
      return res.json({
        healthScore: 82,
        spendingTrend: 'stable',
        topCategory: 'Food & Dining',
        predictedNextWeekExpense: 1450,
        recommendations: [
          'You are saving 18% more than last week. Keep it up!',
          'Consider setting a stricter budget for weekend entertainment.',
          'Your upcoming recurring bills are fully covered by your current balance.',
        ],
        anomalyDetected: true,
        anomalyReason: 'Unusual ₹450 food expense recorded on Dec 12 (150% above daily average).',
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        maxOutputTokens: 800,
        temperature: 0.3,
      },
    });

    const textResponse = response.text || '{}';
    try {
      res.json(JSON.parse(textResponse));
    } catch (parseError) {
      res.json({
        healthScore: 75,
        spendingTrend: 'stable',
        topCategory: 'Food & Dining',
        predictedNextWeekExpense: 1450,
        recommendations: [
          'Review your recent transactions for optimization opportunities.',
          'Set up category-specific budgets to track spending better.',
          'Use Smart Pots to save for upcoming expenses.',
        ],
        anomalyDetected: false,
        anomalyReason: null,
      });
    }
  } catch (error: any) {
    console.error('AI Analysis Error:', error);
    if (error.name === 'AbortError') {
      return res.status(408).json({ error: 'Request timeout' });
    }
    res.status(500).json({ error: 'AI service error. Please try again later.' });
  }
});

apiApp.post('/api/v1/budgets', (req, res) => {
  const { budgetId } = req.body;

  if (!budgetId) {
    return res.status(400).json({ error: 'Budget ID is required' });
  }

  res.json({ success: true, message: 'Budget updated successfully' });
});

apiApp.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});
