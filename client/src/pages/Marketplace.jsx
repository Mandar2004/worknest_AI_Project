import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Search, Filter, Plus, Package, Tag, DollarSign, X, CreditCard, Box } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from '../components/CheckoutForm';
import ReviewSummary from '../components/ReviewSummary';
import ReviewSection from '../components/ReviewSection';
import SmartSearch from '../components/SmartSearch';
import ARViewer from '../components/ARViewer';
import { formatCurrency } from '../utils/currency';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const Marketplace = () => {
    const { user } = useContext(AuthContext);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState(null); // 'price_asc', 'price_desc'
    const [filterVerified, setFilterVerified] = useState(false);
    const [showAddModal, setShowAddModal] = useState(false);
    const [checkoutProduct, setCheckoutProduct] = useState(null);
    const [analysisProduct, setAnalysisProduct] = useState(null);
    const [arProduct, setArProduct] = useState(null);
    const [newProduct, setNewProduct] = useState({
        name: '',
        category: 'Construction',
        serial_number: '',
        price: '',
        description: ''
    });
    const [imageFile, setImageFile] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await api.get('/products');
            setProducts(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('name', newProduct.name);
        formData.append('category', newProduct.category);
        formData.append('serial_number', newProduct.serial_number);
        formData.append('price', newProduct.price);
        formData.append('description', newProduct.description);
        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            await api.post('/products', formData);
            setShowAddModal(false);
            setNewProduct({ name: '', category: 'Construction', serial_number: '', price: '', description: '' });
            setImageFile(null);
            fetchProducts(); // Refresh list
        } catch (err) {
            alert('Error adding product: ' + (err.response?.data?.msg || err.message));
        }
    };

    const handleSmartSearch = (params) => {
        setSearchTerm(params.query);
        setSortBy(params.sortBy);
        setFilterVerified(params.filterVerified);
    };

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesVerified = filterVerified ? product.verification_status === 'verified' : true; // Assuming 'verified' status exists or we use presence of images/serial as proxy if status field is missing in older data. 
        // Note: The Product model has a verification_status field as per recent checks.
        return matchesSearch && matchesVerified;
    }).sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'price_desc') return b.price - a.price;
        return 0; // Default order
    });

    return (
        <div className="min-h-screen bg-transparent text-body p-4 sm:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div>
                            <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-500">
                                Marketplace
                            </h1>
                            <p className="text-muted mt-1 font-medium">Authentic materials from verified dealers</p>
                        </div>
                        {user && user.role === 'dealer' && (
                            <button
                                onClick={() => setShowAddModal(true)}
                                className="btn-primary self-start sm:self-center"
                            >
                                <Plus className="h-4 w-4 mr-2" /> Add Item
                            </button>
                        )}
                    </div>

                    {/* Smart Search Bar */}
                    <SmartSearch onSearch={handleSmartSearch} />

                    {/* Active Filters Display (Optional but helpful) */}
                    {(sortBy || filterVerified) && (
                        <div className="flex space-x-2 mb-4 text-xs font-semibold">
                            {sortBy && (
                                <span className="badge badge-warning">
                                    Sort: {sortBy === 'price_asc' ? 'Lowest' : 'Highest'}
                                </span>
                            )}
                            {filterVerified && (
                                <span className="badge badge-success">
                                    Verified Only
                                </span>
                            )}
                            <button
                                onClick={() => { setSortBy(null); setFilterVerified(false); setSearchTerm(''); }}
                                className="text-primary-600 hover:text-primary-700 underline px-1 transition-colors"
                            >
                                Clear All
                            </button>
                        </div>
                    )}
                </div>

                {/* Content */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredProducts.map(product => (
                            <div key={product._id} className="card card-hover flex flex-col group">
                                <div className="h-48 bg-slate-100 flex items-center justify-center relative overflow-hidden rounded-t-2xl">
                                    {product.images && product.images.length > 0 ? (
                                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    ) : (
                                        <>
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-200/50 to-transparent"></div>
                                            <Package className="h-16 w-16 text-slate-300 group-hover:scale-110 transition-transform duration-500" />
                                        </>
                                    )}
                                    <span className="absolute top-3 right-3 badge-success shadow-sm">
                                        Verified
                                    </span>
                                </div>
                                <div className="p-5 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <span className="text-xs text-secondary-600 font-bold uppercase tracking-widest bg-secondary-50 px-2 py-1 rounded-full">{product.category}</span>
                                            <h3 className="text-lg font-extrabold text-heading leading-tight mt-2">{product.name}</h3>
                                        </div>
                                        <div className="text-lg font-bold text-primary-600 bg-primary-50 px-2 rounded-lg">
                                            {formatCurrency(product.price)}
                                        </div>
                                    </div>
                                    <p className="text-muted text-sm mb-4 line-clamp-2 leading-relaxed flex-1">{product.description || 'No description provided.'}</p>
                                    <div className="flex items-center justify-between text-xs font-semibold text-muted border-t border-slate-200/60 pt-4 mt-auto">
                                        <span className="flex items-center bg-slate-100 px-2 py-1 rounded-md"><Tag className="h-3 w-3 mr-1" /> {product.serial_number}</span>
                                        <div className="flex space-x-3">
                                            <button
                                                onClick={() => setAnalysisProduct(product)}
                                                className="text-primary-500 hover:text-primary-700 transition-colors"
                                            >
                                                Details
                                            </button>
                                            <button
                                                onClick={() => setArProduct({ ...product, image: product.images?.[0] || 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600'})}
                                                className="text-secondary-600 bg-secondary-50 hover:bg-secondary-100 px-3 py-1.5 rounded-lg flex items-center transition-all font-bold"
                                            >
                                                <Box className="h-3 w-3 mr-1" /> AR
                                            </button>
                                            <button
                                                onClick={() => setCheckoutProduct(product)}
                                                className="text-white bg-primary-600 hover:bg-primary-700 px-3 py-1.5 rounded-lg flex items-center shadow-sm transition-all"
                                            >
                                                <CreditCard className="h-3 w-3 mr-1" /> Buy
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* AR Viewer UI */}
            {arProduct && (
                <ARViewer product={arProduct} onClose={() => setArProduct(null)} />
            )}

            {/* Checkout Modal */}
            {checkoutProduct && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="glass-panel rounded-2xl w-full max-w-md shadow-2xl p-6 transform scale-100 transition-transform">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-heading">Purchase {checkoutProduct.name}</h2>
                            <button onClick={() => setCheckoutProduct(null)} className="text-muted hover:text-heading transition-colors"><X size={24} /></button>
                        </div>
                        <div className="mb-6 p-4 bg-primary-50 rounded-xl border border-primary-100">
                            <p className="text-primary-700 text-sm font-semibold mb-1">Total Amount</p>
                            <p className="text-3xl font-extrabold text-primary-600">{formatCurrency(checkoutProduct.price)}</p>
                        </div>
                        <Elements stripe={stripePromise}>
                            <CheckoutForm
                                product={checkoutProduct}
                                onSuccess={(paymentIntent) => {
                                    alert('Payment Successful! Payment ID: ' + paymentIntent.id);
                                    setCheckoutProduct(null);
                                }}
                                onCancel={() => setCheckoutProduct(null)}
                            />
                        </Elements>
                    </div>
                </div>
            )}

            {/* AI Analysis Modal */}
            {analysisProduct && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="glass-panel rounded-2xl w-full max-w-lg shadow-2xl p-6 transform scale-100 transition-transform">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-heading flex items-center">
                                <Search className="mr-2 text-primary-500" />
                                Product Analysis
                            </h2>
                            <button onClick={() => setAnalysisProduct(null)} className="text-muted hover:text-heading transition-colors"><X size={24} /></button>
                        </div>

                        <div className="mb-6">
                            <h3 className="text-lg font-extrabold text-heading mb-1">{analysisProduct.name}</h3>
                            <p className="text-muted text-sm">{analysisProduct.description}</p>
                        </div>

                        {/* Integrating the AI Review Summary Component */}
                        <div className="mb-4">
                            <h4 className="text-sm font-bold text-secondary-600 mb-3 uppercase tracking-wider">AI-Generated Insights</h4>
                            <ReviewSummary reviews={[
                                "The material quality is outstanding and exactly as described.",
                                "Delivery was slightly delayed but the packaging was secure.",
                                "Verified authentic by the serial number check. Very satisfied!",
                                "Great value for the price, will definitely order again.",
                                "Communication with the dealer was excellent throughout the process."
                            ]} />
                        </div>

                        {/* User Reviews Section */}
                        <ReviewSection productId={analysisProduct._id} />

                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={() => setAnalysisProduct(null)}
                                className="btn-secondary"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Product Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="glass-panel rounded-2xl w-full max-w-lg shadow-2xl transform scale-100 transition-transform">
                        <div className="p-6 border-b border-slate-200/60 flex justify-between items-center bg-white/40">
                            <h2 className="text-xl font-bold text-heading">List New Product</h2>
                            <button onClick={() => setShowAddModal(false)} className="text-muted hover:text-heading transition-colors"><X size={24} /></button>
                        </div>
                        <form onSubmit={handleAddProduct} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-heading mb-1">Product Name</label>
                                <input required type="text" className="input"
                                    value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-heading mb-1">Category</label>
                                    <select className="input appearance-none"
                                        value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}>
                                        <option>Materials</option>
                                        <option>Tools</option>
                                        <option>Safety Gear</option>
                                        <option>Equipment</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-heading mb-1">Price (₹)</label>
                                    <input required type="number" className="input"
                                        value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-heading mb-1">Serial Number</label>
                                <input required type="text" className="input"
                                    value={newProduct.serial_number} onChange={e => setNewProduct({ ...newProduct, serial_number: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-heading mb-1">Description</label>
                                <textarea className="input h-24 resize-none"
                                    value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-heading mb-1">Product Image</label>
                                <input type="file" className="input p-1.5 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100 transition-colors cursor-pointer"
                                    onChange={e => setImageFile(e.target.files[0])} />
                            </div>
                            <button type="submit" className="btn-primary w-full py-3">
                                Create Listing
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Marketplace;
