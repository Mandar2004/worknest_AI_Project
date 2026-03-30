import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import {
    ShieldCheck,
    HardHat,
    Package,
    TrendingUp,
    Clock,
    CheckCircle,
    ArrowUpRight,
    AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/currency';

const Dashboard = () => {
    const { user } = useContext(AuthContext);

    // Mock stats data
    const stats = [
        { label: 'Products Verified', value: '24', icon: ShieldCheck, trend: '+12%', color: 'success' },
        { label: 'Active Orders', value: '8', icon: Package, trend: '+5%', color: 'primary' },
        { label: 'Pending Tasks', value: '3', icon: Clock, trend: '-2', color: 'secondary' },
        { label: 'Total Earnings', value: formatCurrency(2450), icon: TrendingUp, trend: '+18%', color: 'success' },
    ];

    // Mock recent activity
    const recentActivity = [
        { id: 1, action: 'Product verified', item: 'Steel Rebar Bundle', time: '2 hours ago', status: 'success' },
        { id: 2, action: 'New order received', item: 'Safety Helmets x10', time: '4 hours ago', status: 'pending' },
        { id: 3, action: 'Verification pending', item: 'Cement Bags', time: '1 day ago', status: 'warning' },
        { id: 4, action: 'Payment received', item: 'Order #1234', time: '2 days ago', status: 'success' },
    ];

    return (
        <div className="space-y-8">
            {/* Welcome Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-heading">
                        Welcome back, <span className="text-primary-600">{user?.name}</span>
                    </h1>
                    <p className="text-muted mt-1">Here's what's happening in your WorkNest today.</p>
                </div>
                <Link
                    to="/market"
                    className="btn-secondary inline-flex items-center gap-2 self-start"
                >
                    <Package size={18} />
                    Find Work
                    <ArrowUpRight size={16} />
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="card card-hover p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-xl ${stat.color === 'success' ? 'bg-success-100' :
                                stat.color === 'primary' ? 'bg-primary-100' :
                                    'bg-secondary-100'
                                }`}>
                                <stat.icon className={`w-6 h-6 ${stat.color === 'success' ? 'text-success-600' :
                                    stat.color === 'primary' ? 'text-primary-600' :
                                        'text-secondary-600'
                                    }`} />
                            </div>
                            <span className={`text-sm font-medium ${stat.trend.startsWith('+') ? 'text-success-600' : 'text-secondary-600'
                                }`}>
                                {stat.trend}
                            </span>
                        </div>
                        <div className="stats-value">{stat.value}</div>
                        <div className="stats-label mt-1">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Quick Actions */}
                <div className="lg:col-span-2">
                    <div className="card p-6">
                        <h2 className="text-lg font-bold text-heading mb-6">Quick Actions</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <Link
                                to="/verify"
                                className="p-4 rounded-xl border-2 border-dashed border-slate-200 hover:border-primary-300 hover:bg-primary-50 transition-all group text-center"
                            >
                                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-success-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <ShieldCheck className="w-6 h-6 text-success-600" />
                                </div>
                                <h3 className="font-semibold text-heading">Verify Product</h3>
                                <p className="text-sm text-muted mt-1">Scan materials</p>
                            </Link>

                            <Link
                                to="/market"
                                className="p-4 rounded-xl border-2 border-dashed border-slate-200 hover:border-primary-300 hover:bg-primary-50 transition-all group text-center"
                            >
                                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-primary-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Package className="w-6 h-6 text-primary-600" />
                                </div>
                                <h3 className="font-semibold text-heading">Marketplace</h3>
                                <p className="text-sm text-muted mt-1">Buy materials</p>
                            </Link>

                            <Link
                                to="#"
                                className="p-4 rounded-xl border-2 border-dashed border-slate-200 hover:border-primary-300 hover:bg-primary-50 transition-all group text-center"
                            >
                                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-secondary-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <HardHat className="w-6 h-6 text-secondary-600" />
                                </div>
                                <h3 className="font-semibold text-heading">Hire Workers</h3>
                                <p className="text-sm text-muted mt-1">Coming soon</p>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Verification Status */}
                <div className="card p-6">
                    <h2 className="text-lg font-bold text-heading mb-4">Your Status</h2>
                    <div className="flex flex-col items-center py-4">
                        {/* Circular Progress */}
                        <div className="relative w-32 h-32 mb-4">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="64"
                                    cy="64"
                                    r="56"
                                    stroke="#E2E8F0"
                                    strokeWidth="12"
                                    fill="none"
                                />
                                <circle
                                    cx="64"
                                    cy="64"
                                    r="56"
                                    stroke="#0284C7"
                                    strokeWidth="12"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeDasharray={`${0.75 * 352} 352`}
                                />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-2xl font-bold text-heading">75%</span>
                            </div>
                        </div>
                        <p className="text-sm text-muted text-center">Profile Completion</p>
                        {user?.isVerified ? (
                            <span className="badge-success mt-4">
                                <CheckCircle size={14} className="mr-1" /> Verified
                            </span>
                        ) : (
                            <Link to="/verification-request" className="btn-primary mt-4 text-sm">
                                Get Verified
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="card p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-heading">Recent Activity</h2>
                    <Link to="#" className="text-primary-600 text-sm font-medium hover:underline">
                        View all
                    </Link>
                </div>
                <div className="space-y-4">
                    {recentActivity.map((activity) => (
                        <div key={activity.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activity.status === 'success' ? 'bg-success-100' :
                                activity.status === 'pending' ? 'bg-primary-100' :
                                    'bg-secondary-100'
                                }`}>
                                {activity.status === 'success' ? (
                                    <CheckCircle className="w-5 h-5 text-success-600" />
                                ) : activity.status === 'pending' ? (
                                    <Clock className="w-5 h-5 text-primary-600" />
                                ) : (
                                    <AlertCircle className="w-5 h-5 text-secondary-600" />
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-heading">{activity.action}</p>
                                <p className="text-sm text-muted truncate">{activity.item}</p>
                            </div>
                            <span className="text-xs text-muted whitespace-nowrap">{activity.time}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
