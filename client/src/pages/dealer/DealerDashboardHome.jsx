import React, { useState, useEffect } from 'react';
import {
    TrendingUp,
    Package,
    DollarSign,
    Eye,
    Star,
    ArrowUpRight,
    ArrowDownRight,
    ShoppingCart,
    Users,
    Calendar
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/currency';

const DealerDashboardHome = () => {
    const [stats, setStats] = useState({
        totalEarnings: 12450,
        monthlyGrowth: 18.5,
        activeListings: 24,
        totalViews: 1847,
        pendingOrders: 8,
        pendingEscrow: 8500,
        avgRating: 4.7
    });

    const [recentOrders, setRecentOrders] = useState([
        { id: 'ORD-001', product: 'Steel Rebar Bundle', buyer: 'John Construction', amount: 450, status: 'pending', date: '2 hours ago' },
        { id: 'ORD-002', product: 'Cement Bags x50', buyer: 'BuildRight Inc', amount: 1200, status: 'completed', date: '5 hours ago' },
        { id: 'ORD-003', product: 'Safety Helmets x20', buyer: 'SafeWork Ltd', amount: 340, status: 'processing', date: '1 day ago' },
        { id: 'ORD-004', product: 'Power Drill Set', buyer: 'ToolMasters', amount: 280, status: 'completed', date: '2 days ago' },
    ]);

    const [topProducts, setTopProducts] = useState([
        { name: 'Premium Steel Rebar', sales: 145, revenue: 4350, growth: 12 },
        { name: 'Industrial Cement', sales: 89, revenue: 2670, growth: -5 },
        { name: 'Safety Equipment Kit', sales: 67, revenue: 2010, growth: 23 },
    ]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return 'badge-success';
            case 'pending': return 'badge-warning';
            case 'processing': return 'badge-primary';
            default: return 'badge-primary';
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-heading">Dealer Dashboard</h1>
                    <p className="text-muted mt-1">Overview of your business performance</p>
                </div>
                <Link to="/dealer/listings" className="btn-secondary self-start">
                    <Package size={18} className="mr-2" />
                    Add New Listing
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="card p-6 col-span-1 lg:col-span-2">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-success-100">
                            <DollarSign className="w-6 h-6 text-success-600" />
                        </div>
                        <span className="text-sm font-medium text-success-600 flex items-center">
                            <ArrowUpRight size={16} className="mr-1" />
                            {stats.monthlyGrowth}%
                        </span>
                    </div>
                    <div className="text-3xl font-bold text-heading">{formatCurrency(stats.totalEarnings)}</div>
                    <div className="text-sm text-muted mt-1">Total Earnings</div>
                </div>

                <div className="card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-primary-100">
                            <Package className="w-6 h-6 text-primary-600" />
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-heading">{stats.activeListings}</div>
                    <div className="text-sm text-muted mt-1">Active Listings</div>
                </div>

                <div className="card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-secondary-100">
                            <ShoppingCart className="w-6 h-6 text-secondary-600" />
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-heading">{stats.pendingOrders}</div>
                    <div className="text-sm text-muted mt-1">Pending Orders</div>
                </div>

                <div className="card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-orange-100">
                            <DollarSign className="w-6 h-6 text-orange-600" />
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-heading">{formatCurrency(stats.pendingEscrow)}</div>
                    <div className="text-sm text-muted mt-1">Funds in Escrow</div>
                </div>

                <div className="card p-6 hidden">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-primary-100">
                            <Star className="w-6 h-6 text-primary-600" />
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-heading">{stats.avgRating}</div>
                    <div className="text-sm text-muted mt-1">Average Rating</div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Orders */}
                <div className="lg:col-span-2 card p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-heading">Recent Orders</h2>
                        <Link to="/dealer/bookings" className="text-primary-600 text-sm font-medium hover:underline">
                            View all
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-slate-200">
                                    <th className="text-left py-3 px-2 text-sm font-semibold text-muted">Order ID</th>
                                    <th className="text-left py-3 px-2 text-sm font-semibold text-muted">Product</th>
                                    <th className="text-left py-3 px-2 text-sm font-semibold text-muted hidden md:table-cell">Buyer</th>
                                    <th className="text-right py-3 px-2 text-sm font-semibold text-muted">Amount</th>
                                    <th className="text-center py-3 px-2 text-sm font-semibold text-muted">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map((order) => (
                                    <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50">
                                        <td className="py-3 px-2 text-sm font-medium text-heading">{order.id}</td>
                                        <td className="py-3 px-2 text-sm text-body">{order.product}</td>
                                        <td className="py-3 px-2 text-sm text-muted hidden md:table-cell">{order.buyer}</td>
                                        <td className="py-3 px-2 text-sm font-semibold text-heading text-right">{formatCurrency(order.amount)}</td>
                                        <td className="py-3 px-2 text-center">
                                            <span className={getStatusColor(order.status)}>{order.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Top Products */}
                <div className="card p-6">
                    <h2 className="text-lg font-bold text-heading mb-6">Top Products</h2>
                    <div className="space-y-4">
                        {topProducts.map((product, index) => (
                            <div key={index} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50">
                                <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600 font-bold">
                                    {index + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-heading truncate">{product.name}</p>
                                    <p className="text-xs text-muted">{product.sales} sales</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-semibold text-heading">{formatCurrency(product.revenue)}</p>
                                    <p className={`text-xs flex items-center justify-end ${product.growth >= 0 ? 'text-success-600' : 'text-red-500'}`}>
                                        {product.growth >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                                        {Math.abs(product.growth)}%
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="card p-6">
                <h2 className="text-lg font-bold text-heading mb-4">Performance Overview</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-primary-600">{stats.totalViews.toLocaleString()}</div>
                        <div className="text-sm text-muted">Total Views</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-success-600">89%</div>
                        <div className="text-sm text-muted">Order Completion</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-secondary-600">2.4 days</div>
                        <div className="text-sm text-muted">Avg. Response Time</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-primary-600">156</div>
                        <div className="text-sm text-muted">Total Customers</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DealerDashboardHome;
