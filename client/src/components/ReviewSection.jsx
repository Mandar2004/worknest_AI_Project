import React, { useState, useEffect, useContext } from 'react';
import { Star, MessageSquare, Send } from 'lucide-react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const ReviewSection = ({ productId }) => {
    const { isAuthenticated } = useContext(AuthContext);
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const res = await api.get(`/products/${productId}/reviews`);
                setReviews(res.data);
            } catch (err) {
                console.error('Error fetching reviews:', err);
            } finally {
                setLoading(false);
            }
        };

        if (productId) {
            fetchReviews();
        }
    }, [productId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!comment.trim()) return;

        setSubmitting(true);
        try {
            const res = await api.post(`/products/${productId}/reviews`, { rating, comment });
            setReviews([res.data, ...reviews]);
            setComment('');
            setRating(5);
        } catch (err) {
            console.error('Error submitting review:', err);
            alert('Failed to submit review');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="mt-8 pt-6 border-t border-slate-700">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <MessageSquare className="text-yellow-500" />
                Reviews
            </h3>

            {/* Add Review Form */}
            {isAuthenticated ? (
                <form onSubmit={handleSubmit} className="mb-8 bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                    <h4 className="text-sm font-semibold text-slate-300 mb-3">Write a review</h4>
                    <div className="flex items-center gap-2 mb-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                onClick={() => setRating(star)}
                                className={`transition-colors ${star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'}`}
                            >
                                <Star size={24} className={star <= rating ? 'fill-current' : ''} />
                            </button>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Share your experience..."
                            className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-500"
                        />
                        <button
                            type="submit"
                            disabled={submitting || !comment.trim()}
                            className="bg-yellow-500 text-slate-900 px-4 py-2 rounded-lg font-bold hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            <Send size={18} />
                            Post
                        </button>
                    </div>
                </form>
            ) : (
                <div className="mb-8 p-4 bg-slate-800/30 rounded-xl text-center text-slate-400">
                    Please <a href="/login" className="text-yellow-500 hover:underline">login</a> to write a review.
                </div>
            )}

            {/* Reviews List */}
            <div className="space-y-4">
                {loading ? (
                    <div className="text-slate-500 text-center py-4">Loading reviews...</div>
                ) : reviews.length === 0 ? (
                    <div className="text-slate-500 text-center py-4">No reviews yet. Be the first!</div>
                ) : (
                    reviews.map((review) => (
                        <div key={review._id} className="bg-slate-800 p-4 rounded-xl border border-slate-700/50">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-2">
                                    <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
                                        {review.user?.name?.[0] || 'U'}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-white text-sm">{review.user?.name || 'Anonymous'}</div>
                                        <div className="flex text-yellow-500 scale-75 origin-left -ml-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={16} className={i < review.rating ? 'fill-current' : 'text-slate-600'} />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <span className="text-xs text-slate-500">
                                    {new Date(review.created_at).toLocaleDateString()}
                                </span>
                            </div>
                            <p className="text-slate-300 text-sm pl-10">{review.comment}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ReviewSection;
