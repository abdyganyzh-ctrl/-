import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { MessageSquare, X, Send, Bot, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

const LOCAL_TRANSLATIONS = {
  ky: {
    assistantName: "Ордо Барбер Ассистент",
    tagline: "Сиздин жеке чач жасалгалоо кеңешчиңиз",
    placeholder: "Кабар жазыңыз...",
    welcome: "Салам! Мен Ордо Барбер ассистентимин. Кызматтар, мастерлер, баалар же жазылуу боюнча суроолоруңуз болсо, тартынбай сураңыз. Ошондой эле мен сизге туура стиль тандоодо жардам бере алам!",
    send: "Жөнөтүү",
    typing: "Жооп даярдалууда...",
    errorTitle: "Байланыш катасы",
    errorDesc: "Кечиресиз, сурооңузду иштеп чыгууда көйгөй жаралды. Сураныч, бир аздан кийин кайра аракет кылып көрүңүз.",
    keyError: "GEMINI_API_KEY табылган жок. Орнотуулардагы Сырлар панелинен ачкычты кошсоңуз, чатбот иштей баштайт."
  },
  ru: {
    assistantName: "Ордо Барбер Ассистент",
    tagline: "Ваш личный консультант по стилю",
    placeholder: "Напишите сообщение...",
    welcome: "Привет! Я умный ассистент Ордо Барбер. Спросите меня о наших стрижках, мастерах (Александр, Дмитрий, Артем), стоимости услуг, графике работы или о том, как записаться. Буду рад помочь!",
    send: "Отправить",
    typing: "Ассистент отвечает...",
    errorTitle: "Ошибка связи",
    errorDesc: "Извините, возникла проблема при обработке вашего запроса. Пожалуйста, попробуйте позже.",
    keyError: "Ключ GEMINI_API_KEY не задан. Пожалуйста, добавьте его в панели Настройки > Секреты, чтобы запустить чатбота."
  },
  en: {
    assistantName: "Ordo Barber Assistant",
    tagline: "Your personal grooming consultant",
    placeholder: "Type a message...",
    welcome: "Hello! I am the Ordo Barber assistant. Ask me anything about our premium haircuts, barbers (Alexander, Dmitry, Artem), working hours, pricing, or the booking process. I'm here to help!",
    send: "Send",
    typing: "Assistant is typing...",
    errorTitle: "Communication Error",
    errorDesc: "Sorry, there was an issue processing your request. Please try again in a moment.",
    keyError: "GEMINI_API_KEY is missing. Please add your key in the Settings > Secrets panel to activate the chatbot."
  }
};

export default function ChatBot() {
  const { language } = useApp();
  const t = LOCAL_TRANSLATIONS[language];
  
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with a welcome message once language is resolved
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: t.welcome,
        timestamp: new Date()
      }
    ]);
  }, [language]);

  // Scroll to bottom whenever messages list updates
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    setErrorMsg(null);

    // Add user message to UI
    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      text: userText,
      timestamp: new Date()
    };
    
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      // Map previous messages to the format expected by the API
      // Exclude the initial welcome message to optimize prompt token usage, but keep the core history
      const historyToSend = updatedMessages
        .filter(m => m.id !== 'welcome')
        .slice(-8) // Send last 8 messages as history for context
        .map(m => ({
          role: m.role,
          text: m.text
        }));

      // Pop off the very last user message because we pass it separately in req.body.message
      const lastMessage = historyToSend.pop();

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userText,
          history: historyToSend
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch response');
      }

      setMessages(prev => [
        ...prev,
        {
          id: `msg_${Date.now()}`,
          role: 'model',
          text: data.text,
          timestamp: new Date()
        }
      ]);
    } catch (err: any) {
      console.error('ChatBot Error:', err);
      let errorText = t.errorDesc;
      if (err.message && err.message.includes('GEMINI_API_KEY')) {
        errorText = t.keyError;
      }
      setErrorMsg(errorText);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {/* Chat window */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="mb-4 flex h-[500px] w-80 flex-col border border-[#DDD8E6] bg-white shadow-2xl md:w-96"
            id="chatbot-window"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#DDD8E6] bg-[#181124] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-none bg-[#7C3AED] text-white">
                  <Bot className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold tracking-wide flex items-center gap-1.5">
                    {t.assistantName}
                    <Sparkles className="h-3 w-3 text-[#7C3AED] fill-[#7C3AED]" />
                  </h4>
                  <p className="text-[10px] text-[#A8A2B2]">{t.tagline}</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-none p-1 text-[#A8A2B2] hover:bg-white/10 hover:text-white transition-all"
                id="close-chatbot"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages area */}
            <div className="flex-1 overflow-y-auto bg-[#FAF9FC] p-4 space-y-4" id="chatbot-messages-container">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className="flex gap-2 max-w-[85%]">
                    {msg.role === 'model' && (
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-none bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20 mt-1">
                        <Bot className="h-3.5 w-3.5" />
                      </div>
                    )}
                    <div
                      className={`px-3 py-2 text-xs leading-relaxed border ${
                        msg.role === 'user'
                          ? 'bg-[#7C3AED] text-white border-[#7C3AED] font-medium'
                          : 'bg-white text-[#181124] border-[#DDD8E6]'
                      }`}
                      style={{ whiteSpace: 'pre-line' }}
                    >
                      {msg.text}
                      <span
                        className={`block text-[8px] text-right mt-1.5 ${
                          msg.role === 'user' ? 'text-white/70' : 'text-[#7A7185]'
                        } font-mono`}
                      >
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Loader */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-2 max-w-[85%] items-center text-[#7A7185]">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-none bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    </div>
                    <span className="text-[10px] font-mono italic">{t.typing}</span>
                  </div>
                </div>
              )}

              {/* Error warning */}
              {errorMsg && (
                <div className="border border-red-200 bg-red-50 p-3" id="chatbot-error-alert">
                  <h5 className="font-serif text-xs font-bold text-red-800 mb-1">{t.errorTitle}</h5>
                  <p className="text-[10px] leading-relaxed text-red-600">{errorMsg}</p>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="flex border-t border-[#DDD8E6] p-2 bg-white" id="chatbot-input-form">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                className="flex-1 px-3 py-2 font-sans text-xs text-[#181124] bg-white placeholder-[#A8A2B2] focus:outline-none focus:ring-0"
                disabled={isLoading}
                id="chatbot-input"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="flex h-8 w-8 items-center justify-center rounded-none bg-[#7C3AED] text-white transition-colors hover:bg-[#6D28D9] disabled:opacity-40"
                id="send-message-btn"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating trigger button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-12 w-12 items-center justify-center border border-[#7C3AED]/20 bg-[#181124] text-white shadow-xl transition-all hover:bg-[#201730] focus:outline-none"
        style={{
          boxShadow: '0 8px 30px rgba(124, 58, 237, 0.25)'
        }}
        id="chatbot-trigger-btn"
      >
        {isOpen ? (
          <X className="h-5 w-5 text-[#7C3AED]" />
        ) : (
          <div className="relative">
            <MessageSquare className="h-5 w-5 text-[#7C3AED]" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>
        )}
      </motion.button>
    </div>
  );
}
