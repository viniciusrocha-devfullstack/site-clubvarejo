import React, { useState, useRef, useEffect } from 'react';
import { ChatBubbleLeftRightIcon, ArrowRightIcon, SparklesIcon } from './icons';
import { buildWhatsAppUrl } from '../lib/constants';

const WHATSAPP_URL = buildWhatsAppUrl('Oi, vim do site e tenho uma dúvida!');

const SYSTEM_INSTRUCTION = `
Você é o assistente virtual inteligente do Clubvarejo.
Sua missão é explicar as soluções da empresa de forma curta, persuasiva e amigável.
O Clubvarejo oferece soluções de IA para o varejo físico, incluindo:
1. Descontos Segmentados (ofertas personalizadas para clientes VIP, inativos, etc).
2. Diagnóstico Rápido (análise de fidelização).
3. Campanhas e Promoções (SMS, WhatsApp, Landing Pages).
4. Análise 360º (Dashboards de vendas, LTV, Churn).
5. Sorteios Inteligentes (Gamificação).
6. IA Avançada (Previsão de demanda, sugestão de ações).

Detalhes importantes:
- Planos a partir de R$299/mês, valor final depende das funcionalidades contratadas
- Implantação em até 30 dias
- Integração com ERPs do mercado (TOTVS, Linx, etc)
- Powered by ClubPetro (10+ anos, 1.500+ postos)

Responda sempre em português do Brasil. Seja conciso. Use emojis moderadamente.
Quando alguém perguntar algo que você não sabe ou quiser falar com um humano, direcione para o WhatsApp.
`;

const HAS_API_KEY = !!(import.meta.env.VITE_GEMINI_API_KEY || process.env.API_KEY);

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: 'Olá! Sou a IA do ClubVarejo. Como posso ajudar você a vender mais hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    // If no API key configured, redirect to WhatsApp
    if (!HAS_API_KEY) {
      setMessages(prev => [...prev, {
        role: 'model',
        text: 'No momento, nosso chat está em manutenção. Mas posso te conectar com nosso time no WhatsApp! 😊'
      }]);
      setIsLoading(false);
      setTimeout(() => window.open(WHATSAPP_URL, '_blank'), 1500);
      return;
    }

    try {
      const { GoogleGenAI } = await import('@google/genai');
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.API_KEY;
      const ai = new GoogleGenAI({ apiKey });

      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const chat = ai.chats.create({
        model: 'gemini-2.0-flash',
        config: { systemInstruction: SYSTEM_INSTRUCTION },
        history
      });

      const result = await chat.sendMessage({ message: userMessage });
      setMessages(prev => [...prev, { role: 'model', text: result.text || 'Desculpe, tive um problema. Tente novamente!' }]);
    } catch (error) {
      console.error("Erro no chatbot:", error);
      setMessages(prev => [...prev, {
        role: 'model',
        text: "Tive um problema de conexão. Que tal falar com nosso time no WhatsApp? 😊"
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-[350px] max-w-[calc(100vw-48px)] h-[480px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gray-900 p-4 flex items-center justify-between">
            <div className="flex items-center text-white space-x-2">
              <SparklesIcon className="w-5 h-5 text-orange-400" />
              <span className="font-bold text-sm">ClubVarejo AI</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/60 hover:text-white transition-colors text-lg leading-none"
            >
              &times;
            </button>
          </div>

          {/* Messages */}
          <div className="flex-grow overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                    msg.role === 'user'
                      ? 'bg-gray-900 text-white rounded-br-sm'
                      : 'bg-white text-gray-700 border border-gray-100 rounded-bl-sm shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-bl-sm flex space-x-1.5 items-center shadow-sm">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '75ms' }} />
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-gray-100">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Digite sua dúvida..."
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400/30 text-sm"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-1.5 top-1.5 p-1.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gray-900 hover:bg-gray-800 text-white p-3.5 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 flex items-center justify-center"
        aria-label="Abrir chat"
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        ) : (
          <ChatBubbleLeftRightIcon className="w-6 h-6" />
        )}
      </button>
    </div>
  );
};
