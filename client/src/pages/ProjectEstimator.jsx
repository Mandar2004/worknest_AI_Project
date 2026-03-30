import React, { useState } from 'react';
import { Sparkles, Loader2, DollarSign, Users, Package } from 'lucide-react';
import axios from 'axios';

const ProjectEstimator = () => {
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [estimate, setEstimate] = useState(null);
    const [error, setError] = useState('');

    const handleEstimate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setEstimate(null);

        try {
            const res = await axios.post('http://localhost:5000/api/ai/estimator', { description });
            setEstimate(res.data);
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to generate estimate. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-heading flex items-center gap-2">
                        <Sparkles className="text-primary-600" />
                        AI Project Estimator
                    </h1>
                    <p className="text-muted mt-1">Describe your project and let AI estimate materials, costs, and needed workers.</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Form Section */}
                <div className="card p-6 lg:p-8">
                    <form onSubmit={handleEstimate} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-heading mb-2">Project Description</label>
                            <textarea
                                required
                                rows={6}
                                className="input resize-none"
                                placeholder="e.g. I want to build a 10x12 ft brick shed with a concrete foundation and a tin roof..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full py-3"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin mr-2" size={20} />
                                    Analyzing Project...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="mr-2" size={20} />
                                    Generate Estimate
                                </>
                            )}
                        </button>
                    </form>
                    {error && (
                        <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-200">
                            {error}
                        </div>
                    )}
                </div>

                {/* Results Section */}
                <div className="space-y-6">
                    {estimate ? (
                        <>
                            {/* Materials */}
                            <div className="card p-6">
                                <h3 className="text-lg font-bold text-heading mb-4 flex items-center gap-2">
                                    <Package className="text-primary-600" size={20} />
                                    Required Materials
                                </h3>
                                <div className="space-y-3">
                                    {estimate.materials?.map((mat, i) => (
                                        <div key={i} className="flex items-center justify-between p-3 bg-slate-50/50 rounded-xl border border-slate-200/60 transition-colors hover:bg-white/60">
                                            <div>
                                                <p className="font-semibold text-heading text-sm">{mat.name}</p>
                                                <p className="text-xs text-muted">{mat.quantity}</p>
                                            </div>
                                            <span className="font-bold text-primary-600">{mat.estimatedPrice}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between">
                                    <span className="font-bold text-heading">Total Estimated Cost</span>
                                    <span className="text-xl font-extrabold text-primary-600 flex items-center">
                                        {estimate.totalEstimatedCost}
                                    </span>
                                </div>
                            </div>

                            {/* Workers */}
                            <div className="card p-6">
                                <h3 className="text-lg font-bold text-heading mb-4 flex items-center gap-2">
                                    <Users className="text-secondary-600" size={20} />
                                    Recommended Professionals
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {estimate.recommendedWorkers?.map((worker, i) => (
                                        <span key={i} className="badge badge-warning">
                                            {worker}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-slate-200 rounded-2xl">
                            <Sparkles className="w-12 h-12 text-slate-300 mb-4" />
                            <h3 className="text-lg font-bold text-slate-400">Awaiting Details</h3>
                            <p className="text-sm text-slate-400 mt-2 max-w-sm">
                                Provide your project details on the left, and our AI will break down exactly what you need to get it done.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProjectEstimator;
