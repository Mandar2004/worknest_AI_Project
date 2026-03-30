import React, { useState } from 'react';
import {
    TrendingUp,
    TrendingDown,
    DollarSign,
    Package,
    ShoppingCart,
    Users,
    Calendar,
    ArrowUpRight,
    ArrowDownRight,
    BarChart3,
    PieChart,
    Activity
} from 'lucide-react';
import { formatCurrency } from '../utils/currency';

const Analytics = () => {
    const [timeRange, setTimeRange] = useState('month');

    // Mock data
    const stats = [
        { label: 'Total Revenue', value: formatCurrency(24560), change: '+12.5%', trend: 'up', icon: DollarSign, color: 'success' },
        { label: 'Products Verified', value: '1,247', change: '+8.2%', trend: 'up', icon: Package, color: 'primary' },
        { label: 'Orders Completed', value: '856', change: '-2.4%', trend: 'down', icon: ShoppingCart, color: 'secondary' },
        { label: 'Active Users', value: '3,421', change: '+15.8%', trend: 'up', icon: Users, color: 'primary' },
    ];

    const monthlyData = [
        { month: 'Sep', revenue: 18200, orders: 120 },
        { month: 'Oct', revenue: 21100, orders: 145 },
        { month: 'Nov', revenue: 19800, orders: 132 },
        { month: 'Dec', revenue: 25500, orders: 178 },
        { month: 'Jan', revenue: 23200, orders: 156 },
        { month: 'Feb', revenue: 24560, orders: 168 },
    ];

    const categoryData = [
        { name: 'Steel & Iron', value: 35, color: 'bg-primary-500' },
        { name: 'Cement & Concrete', value: 28, color: 'bg-secondary-500' },
        { name: 'Tools & Equipment', value: 20, color: 'bg-success-500' },
        { name: 'Safety Gear', value: 12, color: 'bg-purple-500' },
        { name: 'Others', value: 5, color: 'bg-slate-400' },
    ];

    const topProducts = [
        { name: 'Premium Steel Rebar', sales: 245, revenue: 11025, growth: 18 },
        { name: 'Industrial Cement 50kg', sales: 189, revenue: 4536, growth: 12 },
        { name: 'Power Drill Pro', sales: 156, revenue: 43680, growth: -5 },
        { name: 'Safety Helmet Set', sales: 134, revenue: 4690, growth: 23 },
        { name: 'Construction Sand', sales: 98, revenue: 11760, growth: 8 },
    ];

    const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-heading">Analytics</h1>
                    <p className="text-muted mt-1">Track your business performance</p>
                </div>
                <div className="flex gap-2">
                    {['week', 'month', 'quarter', 'year'].map((range) => (
                        <button
                            key={range}
                            onClick={() => setTimeRange(range)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${timeRange === range
                                ? 'bg-primary-600 text-white'
                                : 'bg-slate-100 text-body hover:bg-slate-200'
                                }`}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <div key={index} className="card p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-xl ${stat.color === 'success' ? 'bg-success-100' :
                                stat.color === 'secondary' ? 'bg-secondary-100' : 'bg-primary-100'
                                }`}>
                                <stat.icon className={`w-6 h-6 ${stat.color === 'success' ? 'text-success-600' :
                                    stat.color === 'secondary' ? 'text-secondary-600' : 'text-primary-600'
                                    }`} />
                            </div>
                            <span className={`text-sm font-medium flex items-center ${stat.trend === 'up' ? 'text-success-600' : 'text-red-500'
                                }`}>
                                {stat.trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                                {stat.change}
                            </span>
                        </div>
                        <div className="text-2xl font-bold text-heading">{stat.value}</div>
                        <div className="text-sm text-muted mt-1">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 card p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-heading flex items-center gap-2">
                            <BarChart3 size={20} />
                            Revenue Overview
                        </h2>
                    </div>
                    <div className="flex items-end justify-between gap-2 h-48">
                        {monthlyData.map((data, index) => (
                            <div key={index} className="flex-1 flex flex-col items-center gap-2">
                                <div className="relative w-full">
                                    <div
                                        className="w-full bg-primary-500 rounded-t-lg transition-all hover:bg-primary-600"
                                        style={{ height: `${(data.revenue / maxRevenue) * 180}px` }}
                                    />
                                </div>
                                <span className="text-xs text-muted">{data.month}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-muted">Total Revenue</p>
                            <p className="text-xl font-bold text-heading">{formatCurrency(132360)}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted">Avg. Monthly</p>
                            <p className="text-xl font-bold text-heading">{formatCurrency(22060)}</p>
                        </div>
                    </div>
                </div>

                {/* Category Distribution */}
                <div className="card p-6">
                    <h2 className="text-lg font-bold text-heading flex items-center gap-2 mb-6">
                        <PieChart size={20} />
                        Categories
                    </h2>
                    <div className="space-y-4">
                        {categoryData.map((category, index) => (
                            <div key={index}>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-heading">{category.name}</span>
                                    <span className="text-sm text-muted">{category.value}%</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full ${category.color} rounded-full transition-all`}
                                        style={{ width: `${category.value}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Top Products */}
            <div className="card p-6">
                <h2 className="text-lg font-bold text-heading flex items-center gap-2 mb-6">
                    <Activity size={20} />
                    Top Performing Products
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-200">
                                <th className="text-left py-3 px-2 text-sm font-semibold text-muted">#</th>
                                <th className="text-left py-3 px-2 text-sm font-semibold text-muted">Product</th>
                                <th className="text-right py-3 px-2 text-sm font-semibold text-muted">Sales</th>
                                <th className="text-right py-3 px-2 text-sm font-semibold text-muted">Revenue</th>
                                <th className="text-right py-3 px-2 text-sm font-semibold text-muted">Growth</th>
                            </tr>
                        </thead>
                        <tbody>
                            {topProducts.map((product, index) => (
                                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                                    <td className="py-4 px-2">
                                        <span className="w-7 h-7 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center font-bold text-sm">
                                            {index + 1}
                                        </span>
                                    </td>
                                    <td className="py-4 px-2 font-medium text-heading">{product.name}</td>
                                    <td className="py-4 px-2 text-right text-body">{product.sales}</td>
                                    <td className="py-4 px-2 text-right font-semibold text-heading">{formatCurrency(product.revenue)}</td>
                                    <td className="py-4 px-2 text-right">
                                        <span className={`inline-flex items-center ${product.growth >= 0 ? 'text-success-600' : 'text-red-500'}`}>
                                            {product.growth >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                            {Math.abs(product.growth)}%
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
