import React, { useState } from 'react';
import {
    Plus,
    X,
    Package,
    ShieldCheck,
    Truck,
    HelpCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const QuickActions = () => {
    const [isOpen, setIsOpen] = useState(false);

    const actions = [
        { icon: Package, label: 'Marketplace', to: '/market', color: 'bg-primary-600' },
        { icon: ShieldCheck, label: 'Verify Product', to: '/verify', color: 'bg-success-500' },
        { icon: Truck, label: 'Track Order', to: '/track-order', color: 'bg-secondary-500' },
        { icon: HelpCircle, label: 'Get Help', to: '/help', color: 'bg-slate-600' },
    ];

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Action Buttons */}
            <div className={`flex flex-col-reverse gap-3 mb-3 transition-all duration-300 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                {actions.map((action, index) => (
                    <Link
                        key={index}
                        to={action.to}
                        className={`flex items-center gap-3 ${action.color} text-white pl-4 pr-5 py-3 rounded-full shadow-lg hover:scale-105 transition-transform`}
                        onClick={() => setIsOpen(false)}
                        style={{ animationDelay: `${index * 50}ms` }}
                    >
                        <action.icon size={20} />
                        <span className="font-medium whitespace-nowrap">{action.label}</span>
                    </Link>
                ))}
            </div>

            {/* Main FAB */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 rounded-full bg-primary-600 text-white shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-primary-700 hover:scale-105 ${isOpen ? 'rotate-45' : ''}`}
            >
                {isOpen ? <X size={24} /> : <Plus size={24} />}
            </button>
        </div>
    );
};

export default QuickActions;
