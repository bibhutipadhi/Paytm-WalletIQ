import React, { useState } from 'react';
import { WalletAccount, Transaction, Budget } from '../types';
import { Send, Sparkles, Mic, Bot, User } from 'lucide-react';

interface AskWalletIQViewProps {
  wallets: WalletAccount[];
  transactions: Transaction[];
  budgets: Budget[];
  language: string;
}

export const AskWalletIQView: React.FC<AskWalletIQViewProps> = ({ wallets, transactions, budgets, language }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; content: string }[]>([
    {
      role: 'model',
      content: language === 'Hindi' 
        ? "नमस्ते! मैं Paytm WalletIQ Copilot हूँ। आप मुझसे अपने खर्चों, बजट या किसी भी वित्तीय सवाल के बारे में पूछ सकते हैं।"
        : language === 'Hinglish'
        ? "Hey! Main WalletIQ Copilot hu. Aap mujhse apne spends, budget ya kisi bhi financial sawal ke baare me puch sakte ho!"
        : "Hello! I am Paytm WalletIQ Copilot. Ask me anything about your wallet spend, upcoming forecast, or budget advice."
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const samplePrompts = [
    "How much did I spend on food this week?",
    "Can I afford a ₹1,500 headphone purchase today?",
    "Why did my expenses increase this month?",
    "How can I save more money?"
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim()) return;

    const userMsg = { role: 'user' as const, content: query };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputMessage('');
    setLoading(true);

    try {
      const totalBalance = wallets.reduce((acc, w) => acc + w.balance, 0);
      const res = await fetch('/api/v1/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages,
          context: { balance: totalBalance, transactions, budgets },
          language
        })
      });
      const data = await res.json();
      setMessages([...updatedMessages, { role: 'model', content: data.reply }]);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setMessages([...updatedMessages, { role: 'model', content: "Sorry, I encountered an error connecting to Gemini AI. Please try again." }]);
      setLoading(false);
    }
  };

  const handleVoiceInputSimulation = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      const simulatedVoiceQuery = "How much did I spend on food this week?";
      handleSendMessage(simulatedVoiceQuery);
    }, 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-sky-400 text-xs font-medium mb-1">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>WIQ-004: Conversational AI Financial Copilot</span>
          </div>
          <h1 className="text-xl font-black text-white">Ask WalletIQ</h1>
          <p className="text-xs text-slate-400 mt-1">
            Supports English, Hindi, and Hinglish. Backed by Google Gemini grounded in your wallet transactions.
          </p>
        </div>
        <button
          onClick={handleVoiceInputSimulation}
          className={`p-3 rounded-2xl border transition flex items-center space-x-2 ${
            isListening 
              ? 'bg-rose-500/20 text-rose-400 border-rose-500/50 animate-pulse' 
              : 'bg-slate-800 hover:bg-slate-700 text-sky-400 border-slate-700'
          }`}
          title="Click to speak (Voice AI)"
        >
          <Mic className="w-5 h-5" />
          <span className="text-xs font-bold hidden sm:inline">{isListening ? 'Listening...' : 'Voice Q&A'}</span>
        </button>
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-2">
        {samplePrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            className="text-xs bg-slate-900 hover:bg-slate-800 text-slate-300 px-3.5 py-2 rounded-xl border border-slate-800 transition"
          >
            💬 {prompt}
          </button>
        ))}
      </div>

      {/* Chat Conversation Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm min-h-[400px] flex flex-col justify-between">
        <div className="space-y-4 overflow-y-auto max-h-[500px] pr-2">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex items-start space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-sky-500 text-white font-bold text-xs' : 'bg-blue-600 text-white'}`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-sky-600 text-white rounded-tr-none' 
                  : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-slate-800 text-slate-400 rounded-2xl p-4 text-xs animate-pulse">
                WalletIQ is analyzing your wallet data...
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center space-x-3">
          <input
            type="text"
            placeholder="Ask anything about your wallet or expenses..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1 bg-slate-800 text-white text-xs sm:text-sm rounded-xl px-4 py-3 border border-slate-700 focus:outline-none focus:border-sky-500"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={loading || !inputMessage.trim()}
            className="px-5 py-3 bg-sky-500 hover:bg-sky-600 disabled:opacity-50 text-white rounded-xl font-bold text-xs flex items-center space-x-2 transition shadow"
          >
            <span>Send</span>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
};
