import React, { useState } from 'react';
import api from '../services/api';
import { Upload, CheckCircle, XCircle, AlertTriangle, Loader } from 'lucide-react';

const ProductVerification = () => {
    const [file, setFile] = useState(null);
    const [serial, setSerial] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setResult(null);
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            setError('Please upload an image.');
            return;
        }

        const formData = new FormData();
        formData.append('image', file);
        if (serial) formData.append('serial_number', serial);

        setLoading(true);
        setError('');
        setResult(null);

        try {
            const response = await api.post('/verify', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            setResult(response.data);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || 'Verification failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white p-8">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-600">
                    AI Product Verification
                </h1>

                <div className="bg-slate-900 rounded-xl p-8 border border-slate-800 shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-slate-400 mb-2 text-sm font-medium">Product Image</label>
                            <div className="border-2 border-dashed border-slate-700 rounded-lg p-8 text-center hover:border-yellow-500 transition-colors cursor-pointer relative">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                                {file ? (
                                    <div className="flex items-center justify-center space-x-2 text-yellow-500">
                                        <CheckCircle size={20} />
                                        <span className="font-medium">{file.name}</span>
                                    </div>
                                ) : (
                                    <div className="text-slate-500">
                                        <Upload className="mx-auto h-12 w-12 mb-3 text-slate-600" />
                                        <p>Click or drag to upload product image</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-slate-400 mb-2 text-sm font-medium">Serial Number (Optional)</label>
                            <input
                                type="text"
                                value={serial}
                                onChange={(e) => setSerial(e.target.value)}
                                placeholder="Enter serial number on packaging"
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-colors"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-4 rounded-lg font-bold text-lg transition-all ${loading
                                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-yellow-500 to-orange-600 text-slate-900 hover:shadow-lg hover:shadow-yellow-500/20 active:scale-[0.98]'
                                }`}
                        >
                            {loading ? (
                                <div className="flex items-center justify-center space-x-2">
                                    <Loader className="animate-spin" />
                                    <span>Verifying...</span>
                                </div>
                            ) : 'Verify Authenticity'}
                        </button>
                    </form>

                    {error && (
                        <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center space-x-3 text-red-400">
                            <AlertTriangle size={20} />
                            <span>{error}</span>
                        </div>
                    )}

                    {result && (
                        <div className="mt-8 pt-8 border-t border-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="text-xl font-semibold text-slate-300">Verification Result</h2>
                                    <p className="text-sm text-slate-500">Trust Score Analysis</p>
                                </div>
                                <div className={`text-2xl font-black px-4 py-2 rounded-lg ${result.trust_score >= 80 ? 'bg-green-500/20 text-green-400' :
                                        result.trust_score >= 50 ? 'bg-yellow-500/20 text-yellow-400' :
                                            'bg-red-500/20 text-red-400'
                                    }`}>
                                    {result.trust_score}%
                                </div>
                            </div>

                            <div className="mb-6">
                                <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-1000 ${result.trust_score >= 80 ? 'bg-green-500' :
                                                result.trust_score >= 50 ? 'bg-yellow-500' :
                                                    'bg-red-500'
                                            }`}
                                        style={{ width: `${result.trust_score}%` }}
                                    />
                                </div>
                            </div>

                            <div className="bg-slate-800/50 rounded-lg p-6">
                                <div className="flex items-center space-x-3 mb-4">
                                    {result.verdict === 'Authentic' ? (
                                        <CheckCircle className="text-green-500 h-6 w-6" />
                                    ) : result.verdict === 'Suspicious' ? (
                                        <AlertTriangle className="text-yellow-500 h-6 w-6" />
                                    ) : (
                                        <XCircle className="text-red-500 h-6 w-6" />
                                    )}
                                    <span className="text-lg font-bold text-white">{result.verdict} Product</span>
                                </div>

                                {result.details && result.details.length > 0 && (
                                    <ul className="space-y-2 text-slate-300 ml-9 list-disc">
                                        {result.details.map((detail, idx) => (
                                            <li key={idx}>{detail}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductVerification;
