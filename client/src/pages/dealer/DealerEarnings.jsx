import React, { useState } from 'react';
import {
    DollarSign,
    TrendingUp,
    TrendingDown,
    Calendar,
    Download,
    ArrowUpRight,
    ArrowDownRight,
    CreditCard,
    Wallet
} from 'lucide-react';
import { formatCurrency } from '../../utils/currency';

const DealerEarnings = () => {
    const [timeRange, setTimeRange] = useState('month');

    const earnings = {
        total: 12450,
        pending: 1850,
        withdrawn: 10600,
        growth: 18.5
    };

    const transactions = [
        { id: 'TXN-001', type: 'sale', description: 'Steel Rebar Bundle sold', amount: 450, date: 'Feb 8, 2026', status: 'completed' },
        { id: 'TXN-002', type: 'withdrawal', description: 'Bank transfer', amount: -2000, date: 'Feb 7, 2026', status: 'completed' },
        { id: 'TXN-003', type: 'sale', description: 'Cement Bags x50 sold', amount: 1200, date: 'Feb 6, 2026', status: 'completed' },
        { id: 'TXN-004', type: 'refund', description: 'Order #ORD-089 refund', amount: -120, date: 'Feb 5, 2026', status: 'completed' },
        { id: 'TXN-005', type: 'sale', description: 'Safety Equipment Kit sold', amount: 340, date: 'Feb 4, 2026', status: 'pending' },
    ];

    const monthlyData = [
        { month: 'Sep', earnings: 8200 },
        { month: 'Oct', earnings: 9100 },
        { month: 'Nov', earnings: 7800 },
        { month: 'Dec', earnings: 10500 },
        { month: 'Jan', earnings: 11200 },
        { month: 'Feb', earnings: 12450 },
    ];

    const maxEarning = Math.max(...monthlyData.map(d => d.earnings));

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-heading">Earnings</h1>
                    <p className="text-muted mt-1">Track your revenue and withdrawals</p>
                </div>
                <div className="flex gap-3">
                    <select
                        className="input py-2 w-auto"
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value)}
                    >
                        <option value="week">This Week</option>
                        <option value="month">This Month</option>
                        <option value="year">This Year</option>
                    </select>
                    <button className="btn-outline">
                        <Download size={18} className="mr-2" />
                        Export
                    </button>
                </div>
            </div>

            {/* Earnings Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-success-100">
                            <DollarSign className="w-6 h-6 text-success-600" />
                        </div>
                        <span className="text-sm font-medium text-success-600 flex items-center">
                            <ArrowUpRight size={16} className="mr-1" />
                            {earnings.growth}%
                        </span>
                    </div>
                    <div className="text-3xl font-bold text-heading">{formatCurrency(earnings.total)}</div>
                    <div className="text-sm text-muted mt-1">Total Earnings</div>
                </div>

                <div className="card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-secondary-100">
                            <Wallet className="w-6 h-6 text-secondary-600" />
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-heading">{formatCurrency(earnings.pending)}</div>
                    <div className="text-sm text-muted mt-1">Pending Payout</div>
                </div>

                <div className="card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-primary-100">
                            <CreditCard className="w-6 h-6 text-primary-600" />
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-heading">{formatCurrency(earnings.withdrawn)}</div>
                    <div className="text-sm text-muted mt-1">Total Withdrawn</div>
                </div>
            </div>

            {/* Chart Section */}
            <div className="card p-6">
                <h2 className="text-lg font-bold text-heading mb-6">Earnings Overview</h2>
                <div className="flex items-end justify-between gap-2 h-48">
                    {monthlyData.map((data, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center gap-2">
                            <div
                                className="w-full bg-primary-500 rounded-t-lg transition-all hover:bg-primary-600"
                                style={{ height: `${(data.earnings / maxEarning) * 100}%` }}
                            />
                            <span className="text-xs text-muted">{data.month}</span>
                        </div>
                    ))}
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-primary-500 rounded-full" />
                        <span className="text-sm text-muted">Monthly Earnings</span>
                    </div>
                </div>
            </div>

            {/* Transactions */}
            <div className="card p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-heading">Recent Transactions</h2>
                    <button className="text-primary-600 text-sm font-medium hover:underline">
                        View all
                    </button>
                </div>
                <div className="space-y-3">
                    {transactions.map((txn) => (
                        <div key={txn.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${txn.amount >= 0 ? 'bg-success-100' : 'bg-red-100'
                                }`}>
                                {txn.amount >= 0 ? (
                                    <TrendingUp className="w-5 h-5 text-success-600" />
                                ) : (
                                    <TrendingDown className="w-5 h-5 text-red-500" />
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-heading">{txn.description}</p>
                                <p className="text-xs text-muted">{txn.date}</p>
                            </div>
                            <div className="text-right">
                                <p className={`text-sm font-semibold ${txn.amount >= 0 ? 'text-success-600' : 'text-red-500'}`}>
                                    {txn.amount >= 0 ? '+' : ''}{formatCurrency(Math.abs(txn.amount))}
                                </p>
                                <p className="text-xs text-muted capitalize">{txn.status}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Withdraw Section */}
            <div className="card p-6 bg-gradient-to-r from-primary-600 to-primary-700">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="text-white">
                        <h3 className="text-lg font-bold">Ready to withdraw?</h3>
                        <p className="text-primary-100 text-sm mt-1">You have {formatCurrency(earnings.pending)} available for payout</p>
                    </div>
                    <button className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-all">
                        Withdraw Funds
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DealerEarnings;
