import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../../context/useStore';
import { getAIResponse } from '../../services/chatbotService';
import { MessageSquare, X, Send, Trash2, Bot, User } from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const { messages, addMessage, currentISSPosition, astronauts, news, nearestPlace, clearChat } = useStore();
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), role: 'user', content: input };
    addMessage(userMessage);
    setInput('');
    setIsTyping(true);

    const context = {
      issPosition: currentISSPosition,
      astronauts: astronauts,
      news: news,
      nearestPlace: nearestPlace
    };

    const response = await getAIResponse([...messages, userMessage], context);
    addMessage({ id: Date.now() + 1, role: 'assistant', content: response });
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[2000]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="glass-card w-[380px] h-[600px] flex flex-col mb-6 overflow-hidden !rounded-4xl shadow-elevated border-slate-200 dark:border-slate-800"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-slate-900 dark:bg-white flex items-center justify-center shadow-lg">
                  <Bot className="w-6 h-6 text-white dark:text-slate-900" />
                </div>
                <div>
                  <h4 className="text-slate-900 dark:text-white font-bold">SpacePulse AI</h4>
                  <p className="text-[10px] text-primary-600 uppercase tracking-widest font-bold">Contextual Assistant</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={clearChat} 
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-all"
                  title="Clear Chat"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-grow p-6 overflow-y-auto space-y-6 no-scrollbar bg-slate-50/50 dark:bg-slate-950/50">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center ${
                      msg.role === 'user' ? 'bg-primary-100 text-primary-600' : 'bg-white dark:bg-slate-800 text-slate-600 shadow-sm border border-slate-100 dark:border-slate-700'
                    }`}>
                      {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    <div className={`p-4 rounded-3xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-slate-900 text-white rounded-tr-none' 
                        : 'bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-tl-none shadow-sm'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 rounded-3xl rounded-tl-none flex gap-1.5 shadow-sm">
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce delay-75"></span>
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce delay-150"></span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ask about ISS or News..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 pr-14 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-slate-900 dark:text-white"
                />
                <button 
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 top-2 p-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl hover:opacity-90 disabled:opacity-50 transition-all shadow-md"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-3xl flex items-center justify-center shadow-elevated transition-all duration-300 ${
          isOpen ? 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700' : 'bg-slate-900 dark:bg-white'
        }`}
      >
        {isOpen ? (
          <X className="w-8 h-8 text-slate-900 dark:text-white" />
        ) : (
          <MessageSquare className="w-8 h-8 text-white dark:text-slate-900" />
        )}
      </motion.button>
    </div>
  );
}
