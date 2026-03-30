import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};

const Toast = ({ id, type, message, onClose }) => {
    const icons = {
        success: <CheckCircle className="w-5 h-5 text-success-600" />,
        error: <XCircle className="w-5 h-5 text-red-500" />,
        warning: <AlertCircle className="w-5 h-5 text-secondary-600" />,
        info: <Info className="w-5 h-5 text-primary-600" />
    };

    const backgrounds = {
        success: 'bg-success-50 border-success-200',
        error: 'bg-red-50 border-red-200',
        warning: 'bg-secondary-50 border-secondary-200',
        info: 'bg-primary-50 border-primary-200'
    };

    return (
        <div className={`flex items-center gap-3 p-4 rounded-xl border shadow-lg ${backgrounds[type]} animate-slide-in`}>
            {icons[type]}
            <p className="flex-1 text-sm font-medium text-heading">{message}</p>
            <button
                onClick={() => onClose(id)}
                className="text-muted hover:text-heading transition-colors"
            >
                <X size={16} />
            </button>
        </div>
    );
};

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((type, message, duration = 4000) => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, type, message }]);

        setTimeout(() => {
            setToasts(prev => prev.filter(toast => toast.id !== id));
        }, duration);

        return id;
    }, []);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    }, []);

    const toast = {
        success: (message) => addToast('success', message),
        error: (message) => addToast('error', message),
        warning: (message) => addToast('warning', message),
        info: (message) => addToast('info', message)
    };

    return (
        <ToastContext.Provider value={toast}>
            {children}

            {/* Toast Container */}
            <div className="fixed bottom-4 right-4 z-[100] space-y-2 max-w-sm">
                {toasts.map(t => (
                    <Toast
                        key={t.id}
                        {...t}
                        onClose={removeToast}
                    />
                ))}
            </div>
        </ToastContext.Provider>
    );
};

export default ToastProvider;
