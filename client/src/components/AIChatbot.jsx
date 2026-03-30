import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

const AIChatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm WorkNest AI. How can I help you identify materials or verify products today?", sender: 'ai' }
    ]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const sendMessageToAI = async (text) => {
        setIsTyping(true);
        // Simulate API delay
        setTimeout(() => {
            const responses = [
                "That sounds interesting! Could you provide more details?",
                "I can verify that for you. Please check the serial number.",
                "Based on the image, this looks like a standard Grade A cement bag.",
                "I recommend checking the vendor's trust score before purchasing.",
                "Let me analyze that... It appears to be authentic."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];

            setMessages(prev => [...prev, { id: Date.now(), text: randomResponse, sender: 'ai' }]);
            setIsTyping(false);
        }, 1500);
    };

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const userMsg = { id: Date.now(), text: inputText, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInputText('');

        sendMessageToAI(inputText);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
            {/* Chat Window */}
            {isOpen && (
                <div className="glass-panel w-80 sm:w-96 rounded-2xl shadow-glass mb-4 overflow-hidden pointer-events-auto transition-all transform origin-bottom-right animate-slide-in-up">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-primary-600 to-primary-500 p-4 border-b border-white/40 flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                            <div className="p-1.5 bg-white/20 backdrop-blur-sm rounded-lg shadow-sm">
                                <Bot size={20} className="text-white" />
                            </div>
                            <div>
                                <h3 className="text-white font-extrabold text-sm tracking-wide">WorkNest Assistant</h3>
                                <p className="text-xs text-primary-100 font-medium">Powered by AI</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-primary-100 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="h-80 overflow-y-auto p-4 space-y-4 bg-white/40 backdrop-blur-sm">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${msg.sender === 'user'
                                        ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-tr-none shadow-btn'
                                        : 'bg-white text-body rounded-tl-none border border-slate-200/60'
                                    }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl rounded-tl-none px-4 py-3 flex space-x-1">
                                    <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                    <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                    <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <form onSubmit={handleSend} className="p-3 bg-white/60 border-t border-white/50 backdrop-blur-md">
                        <div className="flex items-center space-x-2 relative">
                            <input
                                type="text"
                                placeholder="Type a message..."
                                className="w-full bg-white/70 backdrop-blur-sm text-heading text-sm rounded-xl pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:bg-white border border-slate-200/60 shadow-sm transition-all"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                            />
                            <button
                                type="submit"
                                disabled={!inputText.trim() || isTyping}
                                className="absolute right-2 p-1.5 bg-gradient-to-r from-primary-600 to-primary-500 rounded-lg text-white hover:shadow-btn-hover disabled:opacity-50 transition-all cursor-pointer"
                            >
                                <Send size={16} />
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`pointer-events-auto h-14 w-14 rounded-full shadow-btn transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center ${isOpen
                        ? 'bg-white text-body rotate-90 border border-slate-200/60 hover:bg-slate-50'
                        : 'bg-gradient-to-r from-primary-600 to-primary-500 text-white hover:shadow-btn-hover animate-bounce-subtle'
                    }`}
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={28} />}
            </button>
        </div>
    );
};

export default AIChatbot;
