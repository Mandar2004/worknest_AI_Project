import React, { useState } from 'react';
import {
    MessageSquare,
    Search,
    Send,
    Paperclip,
    MoreVertical,
    Check,
    CheckCheck,
    Clock,
    User,
    ArrowLeft
} from 'lucide-react';

const Messages = () => {
    const [selectedConversation, setSelectedConversation] = useState(null);
    const [newMessage, setNewMessage] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    const conversations = [
        {
            id: 1,
            name: 'SteelWorks Industries',
            avatar: 'SW',
            lastMessage: 'Your order has been shipped!',
            time: '2m ago',
            unread: 2,
            online: true
        },
        {
            id: 2,
            name: 'BuildRight Supplies',
            avatar: 'BR',
            lastMessage: 'Thanks for your purchase',
            time: '1h ago',
            unread: 0,
            online: false
        },
        {
            id: 3,
            name: 'ToolMasters',
            avatar: 'TM',
            lastMessage: 'Do you have any questions?',
            time: '3h ago',
            unread: 1,
            online: true
        },
        {
            id: 4,
            name: 'SafeWork Ltd',
            avatar: 'SL',
            lastMessage: 'Invoice #1234 attached',
            time: '1d ago',
            unread: 0,
            online: false
        },
    ];

    const messages = [
        { id: 1, sender: 'them', text: 'Hi! I wanted to follow up on your order.', time: '10:30 AM', status: 'read' },
        { id: 2, sender: 'me', text: 'Hello! Yes, I placed an order for the steel rebar bundle.', time: '10:32 AM', status: 'read' },
        { id: 3, sender: 'them', text: 'Great! Your order has been processed and shipped.', time: '10:35 AM', status: 'read' },
        { id: 4, sender: 'them', text: 'Tracking number: TRK-2024-00123', time: '10:35 AM', status: 'read' },
        { id: 5, sender: 'me', text: 'Thank you! When can I expect delivery?', time: '10:40 AM', status: 'delivered' },
        { id: 6, sender: 'them', text: 'Your order has been shipped!', time: '10:45 AM', status: 'sent' },
    ];

    const handleSend = () => {
        if (newMessage.trim()) {
            // Handle sending message
            setNewMessage('');
        }
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex">
            {/* Conversations List */}
            <div className={`w-full md:w-80 lg:w-96 border-r border-slate-200 flex flex-col ${selectedConversation ? 'hidden md:flex' : 'flex'}`}>
                {/* Search */}
                <div className="p-4 border-b border-slate-200">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                        <input
                            type="text"
                            placeholder="Search messages..."
                            className="input pl-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Conversations */}
                <div className="flex-1 overflow-y-auto">
                    {conversations.map(conv => (
                        <div
                            key={conv.id}
                            onClick={() => setSelectedConversation(conv)}
                            className={`p-4 border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors ${selectedConversation?.id === conv.id ? 'bg-primary-50' : ''}`}
                        >
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold">
                                        {conv.avatar}
                                    </div>
                                    {conv.online && (
                                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-success-500 border-2 border-white rounded-full" />
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between">
                                        <h3 className="font-semibold text-heading truncate">{conv.name}</h3>
                                        <span className="text-xs text-muted">{conv.time}</span>
                                    </div>
                                    <p className="text-sm text-muted truncate">{conv.lastMessage}</p>
                                </div>
                                {conv.unread > 0 && (
                                    <span className="w-5 h-5 bg-primary-600 text-white text-xs rounded-full flex items-center justify-center">
                                        {conv.unread}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className={`flex-1 flex flex-col ${selectedConversation ? 'flex' : 'hidden md:flex'}`}>
                {selectedConversation ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-4 border-b border-slate-200 flex items-center gap-3">
                            <button
                                onClick={() => setSelectedConversation(null)}
                                className="md:hidden p-2 hover:bg-slate-100 rounded-lg"
                            >
                                <ArrowLeft size={20} />
                            </button>
                            <div className="relative">
                                <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold">
                                    {selectedConversation.avatar}
                                </div>
                                {selectedConversation.online && (
                                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success-500 border-2 border-white rounded-full" />
                                )}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-heading">{selectedConversation.name}</h3>
                                <p className="text-xs text-muted">{selectedConversation.online ? 'Online' : 'Offline'}</p>
                            </div>
                            <button className="p-2 hover:bg-slate-100 rounded-lg">
                                <MoreVertical size={20} className="text-muted" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                            {messages.map(msg => (
                                <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[70%] ${msg.sender === 'me' ? 'order-2' : ''}`}>
                                        <div className={`px-4 py-2 rounded-2xl ${msg.sender === 'me' ? 'bg-primary-600 text-white rounded-br-md' : 'bg-white text-heading rounded-bl-md shadow-sm'}`}>
                                            <p>{msg.text}</p>
                                        </div>
                                        <div className={`flex items-center gap-1 mt-1 text-xs text-muted ${msg.sender === 'me' ? 'justify-end' : ''}`}>
                                            <span>{msg.time}</span>
                                            {msg.sender === 'me' && (
                                                msg.status === 'read' ? <CheckCheck size={14} className="text-primary-500" /> :
                                                    msg.status === 'delivered' ? <CheckCheck size={14} /> :
                                                        <Check size={14} />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Message Input */}
                        <div className="p-4 border-t border-slate-200 bg-white">
                            <div className="flex items-center gap-3">
                                <button className="p-2 hover:bg-slate-100 rounded-lg text-muted">
                                    <Paperclip size={20} />
                                </button>
                                <input
                                    type="text"
                                    placeholder="Type a message..."
                                    className="input flex-1"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                />
                                <button
                                    onClick={handleSend}
                                    className="p-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors"
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center bg-slate-50">
                        <div className="text-center">
                            <MessageSquare className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                            <h3 className="font-semibold text-heading mb-2">Select a conversation</h3>
                            <p className="text-muted">Choose from your existing conversations or start a new one</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Messages;
