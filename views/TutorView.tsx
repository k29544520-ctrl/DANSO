import React, { useState, useEffect, useRef } from 'react';
import { Chat } from "@google/genai";
import { createChatSession, sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Bot, User, Sparkles } from 'lucide-react';

const TutorView: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
        role: 'model',
        text: '안녕하세요! 저는 단소 요정이에요 🧚‍♀️. 단소 부는 법이나 율명에 대해 궁금한 점이 있으면 무엇이든 물어보세요! "소리가 안 나요" 처럼 편하게 물어보세요.',
        timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatSessionRef.current = createChatSession();
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || isLoading || !chatSessionRef.current) return;

    const userMsg: ChatMessage = {
        role: 'user',
        text: inputValue,
        timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
        const responseText = await sendMessageToGemini(chatSessionRef.current, userMsg.text);
        
        const botMsg: ChatMessage = {
            role: 'model',
            text: responseText,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, botMsg]);
    } catch (error) {
        console.error("Failed to send message", error);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto h-[600px] flex flex-col bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-k-beige">
      {/* Header */}
      <div className="bg-k-blue p-4 flex items-center gap-3">
        <div className="bg-white p-2 rounded-full">
            <Bot className="text-k-blue w-6 h-6" />
        </div>
        <div>
            <h2 className="font-display text-white text-xl">단소 요정 선생님</h2>
            <p className="text-blue-100 text-xs">무엇이든 물어보세요!</p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50 scrollbar-hide">
        {messages.map((msg, index) => (
            <div
                key={index}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
                <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center shrink-0
                    ${msg.role === 'user' ? 'bg-k-yellow text-white' : 'bg-k-green text-white'}
                `}>
                    {msg.role === 'user' ? <User size={16} /> : <Sparkles size={16} />}
                </div>
                <div className={`
                    max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap
                    ${msg.role === 'user' 
                        ? 'bg-white border border-gray-200 text-gray-800 rounded-tr-none shadow-sm' 
                        : 'bg-k-green/10 text-gray-800 rounded-tl-none'
                    }
                `}>
                    {msg.text}
                </div>
            </div>
        ))}
        {isLoading && (
            <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-k-green text-white flex items-center justify-center">
                    <Sparkles size={16} />
                </div>
                <div className="bg-k-green/10 p-3 rounded-2xl rounded-tl-none">
                    <div className="flex gap-1">
                        <span className="w-2 h-2 bg-k-green rounded-full animate-bounce" style={{ animationDelay: '0ms'}}></span>
                        <span className="w-2 h-2 bg-k-green rounded-full animate-bounce" style={{ animationDelay: '150ms'}}></span>
                        <span className="w-2 h-2 bg-k-green rounded-full animate-bounce" style={{ animationDelay: '300ms'}}></span>
                    </div>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-gray-100">
        <div className="flex gap-2">
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="예: 중(中) 소리는 어떻게 내나요?"
                className="flex-1 bg-stone-100 rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-k-blue/50 text-sm"
                disabled={isLoading}
            />
            <button 
                type="submit" 
                disabled={isLoading || !inputValue.trim()}
                className="bg-k-blue text-white p-3 rounded-full hover:bg-blue-600 disabled:opacity-50 transition-colors shadow-md"
            >
                <Send size={20} />
            </button>
        </div>
      </form>
    </div>
  );
};

export default TutorView;