import React, { useState } from 'react';
import { Heart, X, ShoppingCart, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/currency';

// Favorites Page Component - Self-contained with local state
const FavoritesPage = () => {
    const [favorites, setFavorites] = useState([
        // Demo favorites
        { id: 1, name: 'Premium Steel Rebar Bundle', price: 450, category: 'Steel', seller: 'SteelWorks' },
        { id: 2, name: 'Industrial Cement (50kg)', price: 24, category: 'Cement', seller: 'BuildRight' },
        { id: 3, name: 'Power Drill Professional', price: 280, category: 'Tools', seller: 'ToolMasters' },
    ]);

    const removeFromFavorites = (productId) => {
        setFavorites(favorites.filter(f => f.id !== productId));
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-heading">My Favorites</h1>
                    <p className="text-muted mt-1">{favorites.length} saved items</p>
                </div>
            </div>

            {/* Favorites Grid */}
            {favorites.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {favorites.map((item) => (
                        <div key={item.id} className="card card-hover overflow-hidden group">
                            <div className="h-32 bg-slate-100 flex items-center justify-center relative">
                                <Heart className="w-8 h-8 text-slate-300" />
                                <button
                                    onClick={() => removeFromFavorites(item.id)}
                                    className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                                >
                                    <X size={16} className="text-red-500" />
                                </button>
                            </div>
                            <div className="p-4">
                                <h3 className="font-semibold text-heading line-clamp-1">{item.name}</h3>
                                <p className="text-sm text-muted">{item.category} • {item.seller}</p>
                                <div className="flex items-center justify-between mt-4">
                                    <span className="text-lg font-bold text-primary-600">{formatCurrency(item.price)}</span>
                                    <div className="flex gap-2">
                                        <button className="p-2 bg-primary-100 text-primary-600 rounded-lg hover:bg-primary-200 transition-colors">
                                            <ShoppingCart size={18} />
                                        </button>
                                        <Link to="/market" className="p-2 bg-slate-100 text-body rounded-lg hover:bg-slate-200 transition-colors">
                                            <ExternalLink size={18} />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="card p-12 text-center">
                    <Heart className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-heading mb-2">No favorites yet</h3>
                    <p className="text-muted mb-6">Start adding products to your favorites from the marketplace.</p>
                    <Link to="/market" className="btn-primary">
                        Browse Marketplace
                    </Link>
                </div>
            )}
        </div>
    );
};

export default FavoritesPage;
