import React, { useState, useRef, useEffect } from 'react';
import { Bell, Check, CheckCheck, X, Package, DollarSign, ShieldCheck, MessageSquare } from 'lucide-react';

const NotificationsDropdown = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'order', title: 'New order received', message: 'John Construction ordered Steel Rebar Bundle', time: '2 min ago', read: false },
        { id: 2, type: 'payment', title: 'Payment received', message: 'You received $450 for Order #ORD-234', time: '15 min ago', read: false },
        { id: 3, type: 'verification', title: 'Product verified', message: 'Your Cement Bags listing is now verified', time: '1 hour ago', read: false },
        { id: 4, type: 'message', title: 'New message', message: 'BuildRight Inc: "Is the steel still available?"', time: '2 hours ago', read: true },
        { id: 5, type: 'order', title: 'Order shipped', message: 'Order #ORD-189 has been marked as shipped', time: '5 hours ago', read: true },
    ]);

    const dropdownRef = useRef(null);
    const unreadCount = notifications.filter(n => !n.read).length;

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const getIcon = (type) => {
        switch (type) {
            case 'order': return <Package className="w-5 h-5 text-primary-600" />;
            case 'payment': return <DollarSign className="w-5 h-5 text-success-600" />;
            case 'verification': return <ShieldCheck className="w-5 h-5 text-success-600" />;
            case 'message': return <MessageSquare className="w-5 h-5 text-secondary-600" />;
            default: return <Bell className="w-5 h-5 text-muted" />;
        }
    };

    const markAsRead = (id) => {
        setNotifications(notifications.map(n =>
            n.id === id ? { ...n, read: true } : n
        ));
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const removeNotification = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 text-muted hover:text-heading hover:bg-slate-100 rounded-lg transition-colors"
            >
                <Bell size={20} />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-secondary-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                        {unreadCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-surface rounded-xl shadow-lg border border-slate-200 z-50 overflow-hidden">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-slate-100">
                        <h3 className="font-bold text-heading">Notifications</h3>
                        {unreadCount > 0 && (
                            <button
                                onClick={markAllAsRead}
                                className="text-sm text-primary-600 font-medium hover:underline flex items-center gap-1"
                            >
                                <CheckCheck size={14} />
                                Mark all read
                            </button>
                        )}
                    </div>

                    {/* Notifications List */}
                    <div className="max-h-96 overflow-y-auto">
                        {notifications.length === 0 ? (
                            <div className="p-8 text-center">
                                <Bell className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                                <p className="text-muted">No notifications yet</p>
                            </div>
                        ) : (
                            notifications.map((notification) => (
                                <div
                                    key={notification.id}
                                    className={`flex items-start gap-3 p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer ${!notification.read ? 'bg-primary-50/50' : ''
                                        }`}
                                    onClick={() => markAsRead(notification.id)}
                                >
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${notification.type === 'payment' ? 'bg-success-100' :
                                            notification.type === 'verification' ? 'bg-success-100' :
                                                notification.type === 'message' ? 'bg-secondary-100' :
                                                    'bg-primary-100'
                                        }`}>
                                        {getIcon(notification.type)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2">
                                            <p className={`text-sm ${!notification.read ? 'font-semibold text-heading' : 'text-body'}`}>
                                                {notification.title}
                                            </p>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); removeNotification(notification.id); }}
                                                className="text-muted hover:text-red-500 p-1 -m-1"
                                            >
                                                <X size={14} />
                                            </button>
                                        </div>
                                        <p className="text-xs text-muted mt-0.5 line-clamp-1">{notification.message}</p>
                                        <p className="text-xs text-muted mt-1">{notification.time}</p>
                                    </div>
                                    {!notification.read && (
                                        <div className="w-2 h-2 bg-primary-600 rounded-full flex-shrink-0 mt-2" />
                                    )}
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    <div className="p-3 border-t border-slate-100 bg-slate-50">
                        <button className="w-full text-center text-sm text-primary-600 font-medium hover:underline">
                            View all notifications
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotificationsDropdown;
