import React, { useState } from 'react';
import {
    Calendar,
    Clock,
    User,
    Package,
    CheckCircle,
    XCircle,
    MessageSquare,
    Filter,
    Search,
    ChevronDown,
    MapPin,
    Phone
} from 'lucide-react';
import { formatCurrency } from '../../utils/currency';

const DealerBookings = () => {
    const [filter, setFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedBooking, setSelectedBooking] = useState(null);

    const bookings = [
        {
            id: 'BK-001',
            customer: 'John Construction LLC',
            customerPhone: '+1 (555) 123-4567',
            product: 'Steel Rebar Bundle x10',
            quantity: 10,
            amount: 4500,
            date: '2026-02-10',
            time: '10:00 AM',
            location: '123 Main St, New York',
            status: 'pending',
            message: 'Need delivery before noon if possible.'
        },
        {
            id: 'BK-002',
            customer: 'BuildRight Inc',
            customerPhone: '+1 (555) 234-5678',
            product: 'Cement Bags (50kg) x100',
            quantity: 100,
            amount: 2400,
            date: '2026-02-11',
            time: '2:00 PM',
            location: '456 Oak Ave, Brooklyn',
            status: 'confirmed',
            message: ''
        },
        {
            id: 'BK-003',
            customer: 'SafeWork Ltd',
            customerPhone: '+1 (555) 345-6789',
            product: 'Safety Helmet Set x50',
            quantity: 50,
            amount: 1750,
            date: '2026-02-08',
            time: '9:00 AM',
            location: '789 Pine St, Queens',
            status: 'completed',
            message: 'Yellow helmets preferred.'
        },
        {
            id: 'BK-004',
            customer: 'Metro Builders',
            customerPhone: '+1 (555) 456-7890',
            product: 'Power Drill Set x5',
            quantity: 5,
            amount: 1400,
            date: '2026-02-09',
            time: '11:00 AM',
            location: '321 Elm St, Manhattan',
            status: 'cancelled',
            message: 'Project cancelled.'
        },
    ];

    const getStatusBadge = (status) => {
        switch (status) {
            case 'pending': return <span className="badge-warning"><Clock size={12} className="mr-1" />Pending</span>;
            case 'confirmed': return <span className="badge-primary"><CheckCircle size={12} className="mr-1" />Confirmed</span>;
            case 'completed': return <span className="badge-success"><CheckCircle size={12} className="mr-1" />Completed</span>;
            case 'cancelled': return <span className="badge bg-red-100 text-red-700"><XCircle size={12} className="mr-1" />Cancelled</span>;
            default: return <span className="badge-primary">{status}</span>;
        }
    };

    const filteredBookings = bookings.filter(booking => {
        const matchesFilter = filter === 'all' || booking.status === filter;
        const matchesSearch = booking.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
            booking.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
            booking.id.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const handleAction = (bookingId, action) => {
        // In real app, this would call an API
        console.log(`${action} booking ${bookingId}`);
        setSelectedBooking(null);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-heading">Bookings</h1>
                    <p className="text-muted mt-1">Manage customer booking requests</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted">
                        {filteredBookings.length} bookings
                    </span>
                </div>
            </div>

            {/* Filters */}
            <div className="card p-4">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                        <input
                            type="text"
                            placeholder="Search bookings..."
                            className="input pl-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2">
                        {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((status) => (
                            <button
                                key={status}
                                onClick={() => setFilter(status)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${filter === status
                                    ? 'bg-primary-600 text-white'
                                    : 'bg-slate-100 text-body hover:bg-slate-200'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bookings List */}
            <div className="space-y-4">
                {filteredBookings.map((booking) => (
                    <div key={booking.id} className="card card-hover p-6">
                        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                            {/* Main Info */}
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div>
                                    <p className="text-xs text-muted uppercase tracking-wider mb-1">Booking ID</p>
                                    <p className="font-semibold text-heading">{booking.id}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted uppercase tracking-wider mb-1">Customer</p>
                                    <p className="font-medium text-heading">{booking.customer}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted uppercase tracking-wider mb-1">Product</p>
                                    <p className="text-body">{booking.product}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted uppercase tracking-wider mb-1">Amount</p>
                                    <p className="font-bold text-primary-600">{formatCurrency(booking.amount)}</p>
                                </div>
                            </div>

                            {/* Date & Status */}
                            <div className="flex items-center gap-4 lg:gap-6">
                                <div className="text-center">
                                    <p className="text-xs text-muted uppercase tracking-wider mb-1">Date</p>
                                    <p className="text-sm font-medium text-heading">{booking.date}</p>
                                    <p className="text-xs text-muted">{booking.time}</p>
                                </div>
                                <div>
                                    {getStatusBadge(booking.status)}
                                </div>
                                <button
                                    onClick={() => setSelectedBooking(booking)}
                                    className="btn-outline py-2 px-4"
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {filteredBookings.length === 0 && (
                    <div className="card p-12 text-center">
                        <Calendar className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-heading mb-2">No bookings found</h3>
                        <p className="text-muted">Try adjusting your search or filter criteria.</p>
                    </div>
                )}
            </div>

            {/* Booking Details Modal */}
            {selectedBooking && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="card w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-heading">Booking Details</h2>
                            <button
                                onClick={() => setSelectedBooking(null)}
                                className="text-muted hover:text-heading"
                            >
                                <XCircle size={24} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-muted">Booking ID</span>
                                <span className="font-semibold text-heading">{selectedBooking.id}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-muted">Status</span>
                                {getStatusBadge(selectedBooking.status)}
                            </div>
                            <hr className="border-slate-100" />

                            <div>
                                <p className="text-sm text-muted mb-1">Customer</p>
                                <p className="font-semibold text-heading flex items-center gap-2">
                                    <User size={16} />
                                    {selectedBooking.customer}
                                </p>
                                <p className="text-sm text-muted flex items-center gap-2 mt-1">
                                    <Phone size={14} />
                                    {selectedBooking.customerPhone}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-muted mb-1">Product</p>
                                <p className="font-medium text-heading flex items-center gap-2">
                                    <Package size={16} />
                                    {selectedBooking.product}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-muted mb-1">Delivery Location</p>
                                <p className="text-heading flex items-center gap-2">
                                    <MapPin size={16} />
                                    {selectedBooking.location}
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <div>
                                    <p className="text-sm text-muted mb-1">Date</p>
                                    <p className="font-medium text-heading">{selectedBooking.date}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted mb-1">Time</p>
                                    <p className="font-medium text-heading">{selectedBooking.time}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted mb-1">Amount</p>
                                    <p className="font-bold text-primary-600">{formatCurrency(selectedBooking.amount)}</p>
                                </div>
                            </div>

                            {selectedBooking.message && (
                                <div className="bg-slate-50 p-4 rounded-lg">
                                    <p className="text-sm text-muted mb-1 flex items-center gap-2">
                                        <MessageSquare size={14} />
                                        Customer Note
                                    </p>
                                    <p className="text-heading">{selectedBooking.message}</p>
                                </div>
                            )}
                        </div>

                        {selectedBooking.status === 'pending' && (
                            <div className="flex gap-3 mt-6">
                                <button
                                    onClick={() => handleAction(selectedBooking.id, 'reject')}
                                    className="flex-1 py-3 px-4 rounded-lg border-2 border-red-200 text-red-600 font-semibold hover:bg-red-50 transition-colors"
                                >
                                    Decline
                                </button>
                                <button
                                    onClick={() => handleAction(selectedBooking.id, 'confirm')}
                                    className="flex-1 btn-primary py-3"
                                >
                                    Confirm Booking
                                </button>
                            </div>
                        )}

                        {selectedBooking.status === 'confirmed' && (
                            <button
                                onClick={() => handleAction(selectedBooking.id, 'complete')}
                                className="w-full btn-primary py-3 mt-6"
                            >
                                Mark as Completed
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default DealerBookings;
