import React, { useState } from 'react';
import {
    Clock,
    ShieldCheck,
    Package,
    CreditCard,
    User,
    LogIn,
    Settings,
    Filter,
    Calendar
} from 'lucide-react';

const ActivityLog = () => {
    const [filter, setFilter] = useState('all');

    const activities = [
        { id: 1, type: 'verification', icon: ShieldCheck, title: 'Product Verified', description: 'Premium Steel Rebar - Authentic', time: '2 minutes ago', color: 'text-success-600 bg-success-100' },
        { id: 2, type: 'order', icon: Package, title: 'Order Placed', description: 'Order #ORD-2024-001 for $450.00', time: '15 minutes ago', color: 'text-primary-600 bg-primary-100' },
        { id: 3, type: 'payment', icon: CreditCard, title: 'Payment Completed', description: 'Payment of $450.00 processed', time: '15 minutes ago', color: 'text-secondary-600 bg-secondary-100' },
        { id: 4, type: 'profile', icon: User, title: 'Profile Updated', description: 'Phone number changed', time: '1 hour ago', color: 'text-purple-600 bg-purple-100' },
        { id: 5, type: 'login', icon: LogIn, title: 'New Login', description: 'Login from Chrome on Windows', time: '2 hours ago', color: 'text-slate-600 bg-slate-100' },
        { id: 6, type: 'verification', icon: ShieldCheck, title: 'Product Verified', description: 'Industrial Cement - Authentic', time: '3 hours ago', color: 'text-success-600 bg-success-100' },
        { id: 7, type: 'settings', icon: Settings, title: 'Settings Changed', description: 'Notification preferences updated', time: '5 hours ago', color: 'text-slate-600 bg-slate-100' },
        { id: 8, type: 'order', icon: Package, title: 'Order Delivered', description: 'Order #ORD-2024-098 delivered', time: '1 day ago', color: 'text-primary-600 bg-primary-100' },
    ];

    const filterOptions = [
        { value: 'all', label: 'All Activity' },
        { value: 'verification', label: 'Verifications' },
        { value: 'order', label: 'Orders' },
        { value: 'payment', label: 'Payments' },
        { value: 'profile', label: 'Profile' },
        { value: 'login', label: 'Logins' },
    ];

    const filteredActivities = filter === 'all'
        ? activities
        : activities.filter(a => a.type === filter);

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-heading">Activity Log</h1>
                    <p className="text-muted mt-1">Track your recent actions and events</p>
                </div>
                <div className="flex gap-3">
                    <select
                        className="input w-auto py-2"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        {filterOptions.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Activity Timeline */}
            <div className="card">
                <div className="divide-y divide-slate-100">
                    {filteredActivities.map((activity, index) => (
                        <div key={activity.id} className="p-4 hover:bg-slate-50 transition-colors flex items-start gap-4">
                            <div className={`p-3 rounded-xl ${activity.color}`}>
                                <activity.icon size={20} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-heading">{activity.title}</h3>
                                <p className="text-sm text-muted">{activity.description}</p>
                            </div>
                            <div className="text-right flex-shrink-0">
                                <span className="text-sm text-muted flex items-center gap-1">
                                    <Clock size={14} />
                                    {activity.time}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredActivities.length === 0 && (
                    <div className="p-12 text-center">
                        <Clock className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                        <h3 className="font-semibold text-heading mb-2">No activity found</h3>
                        <p className="text-muted">No activities match the selected filter.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ActivityLog;
