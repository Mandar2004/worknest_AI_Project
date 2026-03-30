import React from 'react';
import { DollarSign, Users, Calendar, ShieldAlert } from 'lucide-react';
import { formatCurrency } from '../../utils/currency';

const DashboardStats = ({ stats }) => {
    const { revenue, users, bookings, verifications } = stats;

    // Helper Card Component
    const StatCard = ({ title, value, icon: Icon, color, gradient }) => (
        <div className={`p-6 rounded-2xl shadow-lg border border-white/20 text-white transform hover:scale-[1.02] transition-all duration-200 ${gradient}`}>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-blue-100 text-sm font-medium mb-1">{title}</p>
                    <p className="text-4xl font-bold tracking-tight">{value}</p>
                </div>
                <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm">
                    <Icon size={28} className="text-white" />
                </div>
            </div>
        </div>
    );

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
                title="Total Revenue"
                value={revenue ? formatCurrency(revenue) : '₹ 0'}
                icon={DollarSign}
                gradient="bg-gradient-to-br from-indigo-500 to-indigo-600"
            />
            <StatCard
                title="Active Users"
                value={users?.active || '0'}
                icon={Users}
                gradient="bg-gradient-to-br from-emerald-500 to-emerald-600"
            />
            <StatCard
                title="New Bookings"
                value={bookings?.new || '0'}
                icon={Calendar}
                gradient="bg-gradient-to-br from-orange-500 to-orange-600"
            />
            <StatCard
                title="Pending Verifications"
                value={verifications?.pending || '0'}
                icon={ShieldAlert}
                gradient="bg-gradient-to-br from-rose-500 to-rose-600"
            />
        </div>
    );
};

export default DashboardStats;
