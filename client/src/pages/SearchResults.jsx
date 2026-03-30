import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
    Package,
    Search,
    Grid,
    List,
    Star,
    ShieldCheck,
    MapPin,
    Loader
} from 'lucide-react';
import { formatCurrency } from '../utils/currency';
import api from '../services/api';

const SearchResults = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('q') || '';

    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid');
    const [sortBy, setSortBy] = useState('relevance');
    const [filters, setFilters] = useState({
        category: '',
        priceRange: '',
        verified: false
    });

    useEffect(() => {
        const fetchResults = async () => {
            setLoading(true);
            try {
                // Construct query params
                const params = {
                    search: query,
                    category: filters.category !== 'All' ? filters.category : undefined,
                    verified: filters.verified ? 'true' : undefined
                };

                // Parse price range
                if (filters.priceRange && filters.priceRange !== 'All Prices') {
                    if (filters.priceRange.includes('Under')) {
                        params.maxPrice = 500;
                    } else if (filters.priceRange.includes('Over')) {
                        params.minPrice = 5000;
                    } else {
                        const [min, max] = filters.priceRange.replace(/₹/g, '').split('-');
                        params.minPrice = min;
                        params.maxPrice = max;
                    }
                }

                const response = await api.get('/products', { params });
                let data = response.data;

                // Client-side sorting
                if (sortBy === 'price-low') {
                    data.sort((a, b) => a.price - b.price);
                } else if (sortBy === 'price-high') {
                    data.sort((a, b) => b.price - a.price);
                } else if (sortBy === 'rating') {
                    data.sort((a, b) => (b.rating || 0) - (a.rating || 0));
                }

                setResults(data);
            } catch (error) {
                console.error('Error fetching search results:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [query, filters, sortBy]);

    const categories = ['All', 'Steel', 'Cement', 'Tools', 'Safety', 'Materials'];
    const priceRanges = ['All Prices', 'Under ₹500', '₹500-₹2000', '₹2000-₹5000', 'Over ₹5000'];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-heading">Search Results</h1>
                <p className="text-muted mt-1">
                    {loading
                        ? 'Searching...'
                        : `Found ${results.length} products matching "${query}"`
                    }
                </p>
            </div>

            {/* Filters Bar */}
            <div className="card p-4">
                <div className="flex flex-wrap gap-4 items-center">
                    {/* Search - Updating URL directly */}
                    <div className="relative flex-1 min-w-[200px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="input pl-10"
                            defaultValue={query}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    setSearchParams({ q: e.target.value });
                                }
                            }}
                        />
                    </div>

                    {/* Category Filter */}
                    <select
                        className="input w-auto py-2"
                        value={filters.category}
                        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat === 'All' ? '' : cat}>{cat}</option>
                        ))}
                    </select>

                    {/* Price Filter */}
                    <select
                        className="input w-auto py-2"
                        value={filters.priceRange}
                        onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                    >
                        {priceRanges.map(range => (
                            <option key={range} value={range === 'All Prices' ? '' : range}>{range}</option>
                        ))}
                    </select>

                    {/* Verified Only */}
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={filters.verified}
                            onChange={(e) => setFilters({ ...filters, verified: e.target.checked })}
                            className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="text-sm text-heading">Verified Only</span>
                    </label>

                    {/* Sort */}
                    <select
                        className="input w-auto py-2"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        <option value="relevance">Sort: Relevance</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="rating">Highest Rated</option>
                    </select>

                    {/* View Toggle */}
                    <div className="flex border border-slate-200 rounded-lg overflow-hidden">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'text-muted hover:bg-slate-100'}`}
                        >
                            <Grid size={18} />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'text-muted hover:bg-slate-100'}`}
                        >
                            <List size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Results */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <Loader className="w-10 h-10 text-primary-600 animate-spin" />
                </div>
            ) : results.length === 0 ? (
                <div className="text-center py-20 bg-slate-50 rounded-xl">
                    <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-heading">No products found</h3>
                    <p className="text-muted mt-2">Try adjusting your filters or search terms</p>
                </div>
            ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {results.map((product) => (
                        <div key={product._id} className="card card-hover overflow-hidden group">
                            <div className="h-40 bg-slate-100 flex items-center justify-center relative overflow-hidden">
                                {product.images && product.images.length > 0 ? (
                                    <img
                                        src={product.images[0]}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                ) : (
                                    <Package className="w-12 h-12 text-slate-300" />
                                )}
                                {product.verification_status === 'verified' && (
                                    <span className="absolute top-2 left-2 badge-success">
                                        <ShieldCheck size={12} className="mr-1" />
                                        Verified
                                    </span>
                                )}
                            </div>
                            <div className="p-4">
                                <h3 className="font-semibold text-heading line-clamp-1">{product.name}</h3>
                                <p className="text-sm text-muted">{product.category} • {product.seller || 'WorkNest Seller'}</p>
                                <div className="flex items-center gap-1 mt-2">
                                    <Star size={14} className="text-secondary-500 fill-secondary-500" />
                                    <span className="text-sm font-medium text-heading">{product.rating || 'New'}</span>
                                    <span className="text-sm text-muted">({product.reviews || 0})</span>
                                </div>
                                <div className="flex items-center justify-between mt-4">
                                    <span className="text-xl font-bold text-primary-600">{formatCurrency(product.price)}</span>
                                    <button className="btn-primary py-2 px-4 text-sm">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="space-y-3">
                    {results.map((product) => (
                        <div key={product._id} className="card card-hover p-4 flex gap-4">
                            <div className="w-24 h-24 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                                {product.images && product.images.length > 0 ? (
                                    <img
                                        src={product.images[0]}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <Package className="w-8 h-8 text-slate-300" />
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="font-semibold text-heading">{product.name}</h3>
                                        <p className="text-sm text-muted">{product.category} • {product.seller || 'WorkNest Seller'}</p>
                                        <div className="flex items-center gap-3 mt-2">
                                            <div className="flex items-center gap-1">
                                                <Star size={14} className="text-secondary-500 fill-secondary-500" />
                                                <span className="text-sm font-medium text-heading">{product.rating || 'New'}</span>
                                                <span className="text-sm text-muted">({product.reviews || 0})</span>
                                            </div>
                                            <span className="text-sm text-muted flex items-center gap-1">
                                                <MapPin size={12} />
                                                {product.location || 'Online'}
                                            </span>
                                            {product.verification_status === 'verified' && (
                                                <span className="badge-success text-xs">
                                                    <ShieldCheck size={10} className="mr-1" />
                                                    Verified
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-xl font-bold text-primary-600">{formatCurrency(product.price)}</span>
                                        <button className="btn-primary py-2 px-4 text-sm block mt-2">
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SearchResults;
