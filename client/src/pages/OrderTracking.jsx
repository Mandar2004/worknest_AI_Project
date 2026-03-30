import React, { useState } from 'react';
import {
    Package,
    Truck,
    CheckCircle,
    Clock,
    MapPin,
    Calendar,
    Phone,
    User,
    FileText,
    ArrowLeft,
    Star
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/currency';
import axios from 'axios';

const OrderTracking = () => {
    const [trackingId, setTrackingId] = useState('');
    const [order, setOrder] = useState(null);
    const [isSearching, setIsSearching] = useState(false);
    const [isReleasing, setIsReleasing] = useState(false);

    // Mock order data
    const mockOrders = {
        'ORD-001': {
            id: 'ORD-001',
            product: 'Premium Steel Rebar Bundle x10',
            seller: 'SteelWorks Industries',
            sellerPhone: '+1 (555) 123-4567',
            amount: 4500,
            orderDate: '2026-02-05',
            estimatedDelivery: '2026-02-10',
            deliveryAddress: '123 Construction Ave, New York, NY 10001',
            status: 'in_transit',
            escrowStatus: 'held',
            timeline: [
                { status: 'ordered', title: 'Order Placed', date: 'Feb 5, 2026 - 10:30 AM', completed: true },
                { status: 'confirmed', title: 'Order Confirmed', date: 'Feb 5, 2026 - 11:45 AM', completed: true },
                { status: 'packed', title: 'Packed & Ready', date: 'Feb 6, 2026 - 2:00 PM', completed: true },
                { status: 'shipped', title: 'Shipped', date: 'Feb 7, 2026 - 9:15 AM', completed: true },
                { status: 'in_transit', title: 'In Transit', date: 'Feb 8, 2026 - 8:00 AM', completed: true, current: true },
                { status: 'delivered', title: 'Delivered', date: 'Expected Feb 10', completed: false }
            ]
        },
        'ORD-002': {
            id: 'ORD-002',
            product: 'Industrial Cement Bags x100',
            seller: 'BuildRight Supplies',
            sellerPhone: '+1 (555) 234-5678',
            amount: 2400,
            orderDate: '2026-02-03',
            estimatedDelivery: '2026-02-08',
            deliveryAddress: '456 Builder St, Brooklyn, NY 11201',
            status: 'delivered',
            escrowStatus: 'held',
            timeline: [
                { status: 'ordered', title: 'Order Placed', date: 'Feb 3, 2026 - 9:00 AM', completed: true },
                { status: 'confirmed', title: 'Order Confirmed', date: 'Feb 3, 2026 - 10:30 AM', completed: true },
                { status: 'packed', title: 'Packed & Ready', date: 'Feb 4, 2026 - 1:00 PM', completed: true },
                { status: 'shipped', title: 'Shipped', date: 'Feb 5, 2026 - 8:00 AM', completed: true },
                { status: 'in_transit', title: 'In Transit', date: 'Feb 6, 2026 - 10:00 AM', completed: true },
                { status: 'delivered', title: 'Delivered', date: 'Feb 8, 2026 - 11:30 AM', completed: true, current: true }
            ]
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        setIsSearching(true);

        // Simulate API call
        setTimeout(() => {
            const foundOrder = mockOrders[trackingId.toUpperCase()];
            setOrder(foundOrder || null);
            setIsSearching(false);
        }, 800);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'delivered': return 'text-success-600';
            case 'in_transit': return 'text-primary-600';
            case 'shipped': return 'text-secondary-600';
            default: return 'text-muted';
        }
    };

    const handleReleaseEscrow = async () => {
        setIsReleasing(true);
        try {
            await axios.post(`http://localhost:5000/api/payment/release-escrow/${order.id}`);
            setOrder({ ...order, escrowStatus: 'released' });
        } catch (error) {
            console.error('Failed to release escrow:', error);
        } finally {
            setIsReleasing(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link to="/dashboard" className="p-2 hover:bg-slate-100 rounded-lg text-muted hover:text-heading">
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-heading">Track Order</h1>
                    <p className="text-muted mt-1">Enter your order ID to track shipment status</p>
                </div>
            </div>

            {/* Search Form */}
            <div className="card p-6">
                <form onSubmit={handleSearch} className="flex gap-4">
                    <div className="flex-1">
                        <input
                            type="text"
                            placeholder="Enter Order ID (e.g., ORD-001)"
                            className="input"
                            value={trackingId}
                            onChange={(e) => setTrackingId(e.target.value)}
                        />
                    </div>
                    <button
                        type="submit"
                        className="btn-primary px-6"
                        disabled={!trackingId || isSearching}
                    >
                        {isSearching ? (
                            <span className="flex items-center">
                                <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                                Tracking...
                            </span>
                        ) : 'Track Order'}
                    </button>
                </form>
                <p className="text-xs text-muted mt-2">
                    Demo: Try "ORD-001" (in transit) or "ORD-002" (delivered)
                </p>
            </div>

            {/* Order Details */}
            {order && (
                <div className="space-y-6">
                    {/* Order Summary */}
                    <div className="card p-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                            <div>
                                <p className="text-sm text-muted">Order ID</p>
                                <p className="text-xl font-bold text-heading">{order.id}</p>
                            </div>
                            <div className="flex gap-2 flex-wrap justify-end">
                                <span className={`badge ${order.escrowStatus === 'released' ? 'badge-success' : 'badge-warning'}`}>
                                    {order.escrowStatus === 'released' ? 'Funds Released' : 'Funds in Escrow'}
                                </span>
                                <span className={`badge ${order.status === 'delivered' ? 'badge-success' : 'badge-primary'}`}>
                                    {order.status === 'delivered' ? (
                                        <><CheckCircle size={14} className="mr-1" />Delivered</>
                                    ) : (
                                        <><Truck size={14} className="mr-1" />In Transit</>
                                    )}
                                </span>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <p className="text-sm text-muted mb-1">Product</p>
                                <p className="font-medium text-heading flex items-center gap-2">
                                    <Package size={16} />
                                    {order.product}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted mb-1">Amount</p>
                                <p className="font-bold text-primary-600 text-lg">{formatCurrency(order.amount)}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted mb-1">Seller</p>
                                <p className="font-medium text-heading flex items-center gap-2">
                                    <User size={16} />
                                    {order.seller}
                                </p>
                                <p className="text-sm text-muted flex items-center gap-2 mt-1">
                                    <Phone size={14} />
                                    {order.sellerPhone}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted mb-1">Delivery Address</p>
                                <p className="text-heading flex items-start gap-2">
                                    <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                                    {order.deliveryAddress}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="card p-6">
                        <h2 className="text-lg font-bold text-heading mb-6">Tracking Timeline</h2>
                        <div className="relative">
                            {order.timeline.map((step, index) => (
                                <div key={index} className="flex gap-4 pb-8 last:pb-0">
                                    {/* Line */}
                                    <div className="relative flex flex-col items-center">
                                        <div className={`w-4 h-4 rounded-full border-2 z-10 ${step.completed
                                            ? step.current
                                                ? 'bg-primary-600 border-primary-600'
                                                : 'bg-success-500 border-success-500'
                                            : 'bg-white border-slate-300'
                                            }`}>
                                            {step.completed && !step.current && (
                                                <CheckCircle className="w-3 h-3 text-white absolute top-0.5 left-0.5" />
                                            )}
                                        </div>
                                        {index < order.timeline.length - 1 && (
                                            <div className={`w-0.5 h-full absolute top-4 ${step.completed ? 'bg-success-500' : 'bg-slate-200'
                                                }`} />
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className={`flex-1 ${step.current ? 'pb-0' : ''}`}>
                                        <p className={`font-semibold ${step.completed ? 'text-heading' : 'text-muted'}`}>
                                            {step.title}
                                        </p>
                                        <p className={`text-sm ${step.current ? 'text-primary-600 font-medium' : 'text-muted'}`}>
                                            {step.date}
                                        </p>
                                        {step.current && (
                                            <div className="mt-2 p-3 bg-primary-50 rounded-lg">
                                                <p className="text-sm text-primary-700">
                                                    Your order is on its way! Expected delivery: {order.estimatedDelivery}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Actions */}
                    {order.status === 'delivered' && order.escrowStatus === 'held' && (
                        <div className="card p-6 bg-gradient-to-r from-primary-500 to-primary-600 mb-6">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div className="text-white">
                                    <h3 className="text-lg font-bold">Release Payment</h3>
                                    <p className="text-primary-100 text-sm mt-1">Please confirm you have received the order in satisfactory condition to release the funds from escrow to the seller.</p>
                                </div>
                                <button onClick={handleReleaseEscrow} disabled={isReleasing} className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-all whitespace-nowrap">
                                    {isReleasing ? 'Processing...' : 'Confirm Delivery & Release Funds'}
                                </button>
                            </div>
                        </div>
                    )}

                    {order.status === 'delivered' && order.escrowStatus === 'released' && (
                        <div className="card p-6 bg-gradient-to-r from-success-500 to-success-600">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div className="text-white">
                                    <h3 className="text-lg font-bold">Order Delivered Successfully!</h3>
                                    <p className="text-success-100 text-sm mt-1">How was your experience with this order?</p>
                                </div>
                                <button className="bg-white text-success-600 px-6 py-3 rounded-lg font-semibold hover:bg-success-50 transition-all flex items-center gap-2">
                                    <Star size={18} />
                                    Leave a Review
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* No Order Found */}
            {order === null && trackingId && !isSearching && (
                <div className="card p-12 text-center">
                    <Package className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-heading mb-2">Order Not Found</h3>
                    <p className="text-muted">We couldn't find an order with ID "{trackingId}". Please check and try again.</p>
                </div>
            )}
        </div>
    );
};

export default OrderTracking;
