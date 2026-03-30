import React, { useState, useEffect } from 'react';
import { Sparkles, Loader } from 'lucide-react';
import api from '../services/api';

const ReviewSummary = ({ reviews }) => {
    const [summary, setSummary] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSummary = async () => {
            if (!reviews || reviews.length === 0) return;

            setLoading(true);
            try {
                const res = await api.post('/products/summary', { reviews });
                setSummary(res.data.summary);
                setLoading(false);
            } catch (err) {
                console.error("Failed to generate summary", err);
                setError("Could not generate AI summary.");
                setLoading(false);
            }
        };

        fetchSummary();
    }, [reviews]);

    if (!reviews || reviews.length === 0) return null;

    return (
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 border border-indigo-500/30 rounded-xl p-6 shadow-lg relative overflow-hidden group hover:border-indigo-500/50 transition-all">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Sparkles size={48} className="text-indigo-400" />
            </div>

            <div className="flex items-center space-x-2 mb-4">
                <div className="p-2 bg-indigo-500/20 rounded-lg">
                    <Sparkles size={20} className="text-indigo-400" />
                </div>
                <h3 className="text-lg font-bold text-white">AI Verification Summary</h3>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-6 space-y-3">
                    <Loader className="animate-spin text-indigo-400" />
                    <p className="text-sm text-slate-400 animate-pulse">Analyzing feedback...</p>
                </div>
            ) : error ? (
                <p className="text-red-400 text-sm">{error}</p>
            ) : (
                <ul className="space-y-3">
                    {summary.map((point, index) => (
                        <li key={index} className="flex items-start space-x-3 text-slate-300 text-sm">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500 flex-shrink-0"></span>
                            <span>{point}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default ReviewSummary;
