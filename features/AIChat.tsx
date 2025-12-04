import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User as UserIcon, Loader2, Paperclip, Mic } from 'lucide-react';
import { Button, Card, Input } from '../components/UI';
import { sendMessageToGemini } from '../services/geminiService';
import { AppMode, Transaction } from '../types';
import { MOCK_TRANSACTIONS } from '../constants';

interface AIChatProps {
  mode: AppMode;
}

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export const AIChat: React.FC<AIChatProps> = ({ mode }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: `Hello! I'm Pulim AI. I can help you analyze your ${mode === AppMode.PERSONAL ? 'personal spending' : 'business finances'}, forecast trends, or answer tax questions.`,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    // Prepare context for Gemini
    const context = `
      Mode: ${mode}
      Recent Transactions: ${JSON.stringify(MOCK_TRANSACTIONS.slice(0, 3))}
    `;

    // Convert history for API
    const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
    }));

    const responseText = await sendMessageToGemini(userMsg.text, context, history);

    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);
  };

  const suggestions = [
    "Reduce my spending this month",
    "Analyze my profit margins",
    "Calculate payroll taxes",
    "Why did my balance drop?"
  ];

  return (
    <Card className="h-[calc(100vh-140px)] flex flex-col p-0 overflow-hidden border border-white/20 shadow-2xl">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/30">
          <Bot size={20} />
        </div>
        <div>
          <h3 className="font-bold">Pulim Assistant</h3>
          <p className="text-xs text-green-500 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Online
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50 dark:bg-gray-900/50">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${
              msg.role === 'user' 
                ? 'bg-primary text-white rounded-br-none' 
                : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-none border border-gray-100 dark:border-gray-700'
            }`}>
              <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
              <span className="text-[10px] opacity-70 mt-2 block text-right">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl rounded-bl-none border border-gray-100 dark:border-gray-700 flex items-center gap-2">
              <Loader2 className="animate-spin text-primary" size={16} />
              <span className="text-sm text-gray-500">Analyzing finances...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
        {messages.length < 3 && (
          <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide">
            {suggestions.map((s, i) => (
              <button 
                key={i} 
                onClick={() => setInputValue(s)}
                className="whitespace-nowrap px-3 py-1.5 bg-gray-100 dark:bg-gray-700 rounded-full text-xs hover:bg-primary hover:text-white transition-colors border border-transparent hover:border-primary/20"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2">
          <button className="p-2 text-gray-400 hover:text-primary transition-colors">
            <Paperclip size={20} />
          </button>
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about your budget, taxes, or forecast..."
              className="w-full bg-gray-100 dark:bg-gray-900 border-0 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all"
            />
          </div>
          <Button 
            onClick={handleSend} 
            disabled={!inputValue.trim() || isLoading}
            className={`p-3 rounded-xl ${inputValue.trim() ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed'}`}
          >
            <Send size={20} className="text-white" />
          </Button>
        </div>
      </div>
    </Card>
  );
};
