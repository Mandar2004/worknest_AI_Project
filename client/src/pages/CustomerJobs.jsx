import React, { useState, useEffect } from 'react';
import { Briefcase, MapPin, DollarSign, Users, Plus, Star } from 'lucide-react';
import axios from 'axios';

const CustomerJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [bids, setBids] = useState({});
    const [loading, setLoading] = useState(true);
    
    // New Job Form State
    const [showForm, setShowForm] = useState(false);
    const [newJob, setNewJob] = useState({ title: '', description: '', budget: '', location: '' });

    useEffect(() => {
        // Mocking user jobs fetch for demo
        setTimeout(() => {
            setJobs([
                { _id: 'j1', title: 'Renovate Kitchen Cabinets', description: 'Looking for an experienced carpenter.', budget: 1500, location: 'New York, NY', status: 'open' }
            ]);
            setBids({
                'j1': [
                    { _id: 'b1', amount: 1400, proposal: 'I can do this in 3 days. Excellent references.', estimated_days: 3, worker_id: { name: 'John Carpenter' } }
                ]
            });
            setLoading(false);
        }, 800);
    }, []);

    const handlePostJob = async (e) => {
        e.preventDefault();
        try {
            // Mock API call
            const addedJob = { ...newJob, _id: `j${Date.now()}`, status: 'open' };
            setJobs([addedJob, ...jobs]);
            setShowForm(false);
            setNewJob({ title: '', description: '', budget: '', location: '' });
        } catch (error) {
            console.error('Failed to post job');
        }
    };

    if (loading) return <div className="text-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div></div>;

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-heading">My Job Postings</h1>
                    <p className="text-muted mt-1">Manage jobs you've posted and review worker bids.</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary">
                    <Plus size={18} className="mr-2" /> Post a Job
                </button>
            </div>

            {showForm && (
                <div className="card p-6 border border-primary-200">
                    <h2 className="text-lg font-bold text-heading mb-4">Post a New Job</h2>
                    <form onSubmit={handlePostJob} className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Job Title</label>
                                <input required type="text" className="input" placeholder="e.g. Garden Wall Construction" value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-1">Location</label>
                                <input required type="text" className="input" placeholder="e.g. Brooklyn, NY" value={newJob.location} onChange={e => setNewJob({...newJob, location: e.target.value})} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-heading mb-1">Budget ($)</label>
                            <input required type="number" className="input" placeholder="e.g. 1000" value={newJob.budget} onChange={e => setNewJob({...newJob, budget: e.target.value})} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-heading mb-1">Description</label>
                            <textarea required rows="4" className="input resize-none" placeholder="Describe the work required..." value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})} />
                        </div>
                        <div className="flex justify-end gap-3">
                            <button type="button" onClick={() => setShowForm(false)} className="btn-ghost">Cancel</button>
                            <button type="submit" className="btn-primary">Publish Job</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid lg:grid-cols-2 gap-6">
                {jobs.map(job => (
                    <div key={job._id} className="card p-6 flex flex-col justify-between">
                        <div>
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold text-heading">{job.title}</h3>
                                <span className={`badge ${job.status === 'open' ? 'badge-success' : 'badge-warning'}`}>{job.status}</span>
                            </div>
                            <p className="text-muted text-sm mb-4 line-clamp-2">{job.description}</p>
                            
                            <div className="flex flex-wrap gap-4 text-sm font-medium mb-6">
                                <span className="flex items-center text-primary-600 bg-primary-50 px-3 py-1 rounded-lg"><DollarSign size={16} className="mr-1"/> ${job.budget}</span>
                                <span className="flex items-center text-slate-600 bg-slate-100 px-3 py-1 rounded-lg"><MapPin size={16} className="mr-1"/> {job.location}</span>
                            </div>
                        </div>

                        {/* Bids Section */}
                        <div className="border-t border-slate-200/60 pt-4 mt-auto">
                            <h4 className="text-sm font-bold text-heading mb-3 flex items-center"><Users size={16} className="mr-2 text-primary-600"/> Responses ({bids[job._id]?.length || 0})</h4>
                            <div className="space-y-3">
                                {bids[job._id]?.map(bid => (
                                    <div key={bid._id} className="p-3 bg-slate-50 rounded-xl border border-slate-200/50">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="font-semibold text-heading text-sm">{bid.worker_id.name}</span>
                                            <span className="font-bold text-primary-600">${bid.amount}</span>
                                        </div>
                                        <p className="text-xs text-muted mb-2 line-clamp-2">{bid.proposal}</p>
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs text-slate-500">{bid.estimated_days} days estimated</span>
                                            <button className="text-xs font-bold text-success-600 hover:underline">Accept Bid</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CustomerJobs;
