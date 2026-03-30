import React, { useState, useEffect } from 'react';
import { Briefcase, MapPin, DollarSign, Search, Filter } from 'lucide-react';
import axios from 'axios';

const WorkerMarketplace = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/jobs');
                setJobs(res.data);
            } catch (error) {
                console.error('Error fetching jobs', error);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    if (loading) return <div className="text-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div></div>;

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-heading">Find Work</h1>
                    <p className="text-muted mt-1">Browse open construction and material requests in your area.</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
                        <input type="text" placeholder="Search jobs..." className="input pl-9 py-2 text-sm w-64" />
                    </div>
                    <button className="btn-outline px-3 py-2"><Filter size={16} /></button>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs.map(job => (
                    <div key={job._id} className="card p-6 flex flex-col transition-all hover:-translate-y-1 hover:shadow-card-hover border-transparent hover:border-primary-200">
                        <div className="flex justify-between items-start mb-3">
                            <h3 className="text-lg font-bold text-heading line-clamp-2">{job.title}</h3>
                        </div>
                        <p className="text-sm text-muted mb-4 line-clamp-3 flex-1">{job.description}</p>
                        
                        <div className="space-y-2 mb-6">
                            <div className="flex items-center text-sm font-medium text-heading">
                                <DollarSign size={16} className="text-primary-600 mr-2" />
                                Budget: <span className="ml-1 text-primary-600 font-bold">${job.budget}</span>
                            </div>
                            <div className="flex items-center text-sm font-medium text-muted">
                                <MapPin size={16} className="text-slate-400 mr-2" />
                                {job.location}
                            </div>
                            <div className="flex items-center text-sm font-medium text-muted">
                                <Briefcase size={16} className="text-slate-400 mr-2" />
                                Posted by: {job.customer_id?.name || 'Customer'}
                            </div>
                        </div>

                        <button className="btn-primary w-full py-2.5">
                            Submit Proposal
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WorkerMarketplace;
