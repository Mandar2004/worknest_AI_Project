import React, { useState } from 'react';
import {
    Package,
    Plus,
    Edit2,
    Trash2,
    Eye,
    MoreVertical,
    Search,
    Filter,
    CheckCircle,
    Clock,
    XCircle
} from 'lucide-react';
import { formatCurrency } from '../../utils/currency';

const DealerListings = () => {
    const [listings, setListings] = useState([
        { id: 1, name: 'Premium Steel Rebar Bundle', category: 'Steel', price: 450, stock: 50, status: 'active', views: 234, image: null },
        { id: 2, name: 'Industrial Cement Bags (50kg)', category: 'Cement', price: 24, stock: 200, status: 'active', views: 189, image: null },
        { id: 3, name: 'Safety Helmet Set', category: 'Safety', price: 35, stock: 0, status: 'out_of_stock', views: 156, image: null },
        { id: 4, name: 'Power Drill Professional', category: 'Tools', price: 280, stock: 15, status: 'pending', views: 89, image: null },
        { id: 5, name: 'Construction Grade Sand', category: 'Materials', price: 120, stock: 100, status: 'active', views: 312, image: null },
    ]);

    const [searchQuery, setSearchQuery] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [newProduct, setNewProduct] = useState({ name: '', category: '', price: '', stock: '' });

    const getStatusBadge = (status) => {
        switch (status) {
            case 'active': return <span className="badge-success"><CheckCircle size={12} className="mr-1" />Active</span>;
            case 'pending': return <span className="badge-warning"><Clock size={12} className="mr-1" />Pending</span>;
            case 'out_of_stock': return <span className="badge bg-red-100 text-red-700"><XCircle size={12} className="mr-1" />Out of Stock</span>;
            default: return <span className="badge-primary">{status}</span>;
        }
    };

    const filteredListings = listings.filter(listing =>
        listing.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this listing?')) {
            setListings(listings.filter(l => l.id !== id));
        }
    };

    const handleAddProduct = () => {
        if (newProduct.name && newProduct.price) {
            setListings([...listings, {
                id: listings.length + 1,
                ...newProduct,
                price: parseFloat(newProduct.price),
                stock: parseInt(newProduct.stock) || 0,
                status: 'pending',
                views: 0,
                image: null
            }]);
            setNewProduct({ name: '', category: '', price: '', stock: '' });
            setShowAddModal(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-heading">My Listings</h1>
                    <p className="text-muted mt-1">Manage your product inventory</p>
                </div>
                <button onClick={() => setShowAddModal(true)} className="btn-primary self-start">
                    <Plus size={18} className="mr-2" />
                    Add New Product
                </button>
            </div>

            {/* Search and Filter */}
            <div className="card p-4">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="input pl-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <button className="btn-outline">
                        <Filter size={18} className="mr-2" />
                        Filters
                    </button>
                </div>
            </div>

            {/* Listings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredListings.map((listing) => (
                    <div key={listing.id} className="card card-hover overflow-hidden">
                        <div className="h-40 bg-slate-100 flex items-center justify-center">
                            <Package className="w-12 h-12 text-slate-300" />
                        </div>
                        <div className="p-4">
                            <div className="flex items-start justify-between mb-2">
                                <div>
                                    <h3 className="font-semibold text-heading line-clamp-1">{listing.name}</h3>
                                    <p className="text-sm text-muted">{listing.category}</p>
                                </div>
                                {getStatusBadge(listing.status)}
                            </div>
                            <div className="flex items-center justify-between mt-4">
                                <div>
                                    <span className="text-xl font-bold text-primary-600">{formatCurrency(listing.price)}</span>
                                    <span className="text-sm text-muted ml-2">• {listing.stock} in stock</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                                <div className="flex items-center text-sm text-muted">
                                    <Eye size={14} className="mr-1" />
                                    {listing.views} views
                                </div>
                                <div className="flex items-center gap-1">
                                    <button className="p-2 hover:bg-slate-100 rounded-lg text-muted hover:text-primary-600 transition-colors">
                                        <Edit2 size={16} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(listing.id)}
                                        className="p-2 hover:bg-red-50 rounded-lg text-muted hover:text-red-600 transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Product Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="card w-full max-w-md p-6">
                        <h2 className="text-xl font-bold text-heading mb-6">Add New Product</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-heading mb-2">Product Name</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="Enter product name"
                                    value={newProduct.name}
                                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-2">Category</label>
                                <select
                                    className="input"
                                    value={newProduct.category}
                                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                                >
                                    <option value="">Select category</option>
                                    <option value="Steel">Steel</option>
                                    <option value="Cement">Cement</option>
                                    <option value="Tools">Tools</option>
                                    <option value="Safety">Safety</option>
                                    <option value="Materials">Materials</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-heading mb-2">Price (₹)</label>
                                    <input
                                        type="number"
                                        className="input"
                                        placeholder="0.00"
                                        value={newProduct.price}
                                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-heading mb-2">Stock</label>
                                    <input
                                        type="number"
                                        className="input"
                                        placeholder="0"
                                        value={newProduct.stock}
                                        onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3 mt-6">
                            <button onClick={() => setShowAddModal(false)} className="btn-ghost flex-1">
                                Cancel
                            </button>
                            <button onClick={handleAddProduct} className="btn-primary flex-1">
                                Add Product
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DealerListings;
