import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { User, MapPin, Star, ShieldCheck, Mail, Phone, ExternalLink, Calendar } from 'lucide-react';
import axios from 'axios';

const WorkerProfile = () => {
    const { id } = useParams();
    const [worker, setWorker] = useState(null);
    const [portfolio, setPortfolio] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mock data fetch
        setTimeout(() => {
            setWorker({
                name: 'Robert Constructor',
                bio: 'Master bricklayer and stone mason with 15 years of experience in residential and commercial projects.',
                skills: ['Bricklaying', 'Stonemasonry', 'Foundations'],
                location: 'Brooklyn, NY',
                rating: 4.9,
                reviews: 124,
                joined: 'March 2024'
            });
            setPortfolio([
                { _id: '1', title: 'Garden Wall Construction', description: 'Curved brick retaining wall for residential garden.', image_url: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600', is_ai_verified: true },
                { _id: '2', title: 'Home Extension Foundation', description: 'Concrete pouring and blockwork for 2-story extension.', image_url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=600', is_ai_verified: true },
                { _id: '3', title: 'Custom Fireplace', description: 'Stone clad interior fireplace built from scratch.', image_url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600', is_ai_verified: false },
            ]);
            setLoading(false);
        }, 800);
    }, [id]);

    if (loading) return <div className="text-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div></div>;

    if (!worker) return <div className="text-center p-12">Worker not found</div>;

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            {/* Header Profile */}
            <div className="card overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-primary-600 to-secondary-600"></div>
                <div className="px-6 sm:px-10 pb-8 relative">
                    <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-end -mt-12 sm:-mt-16 mb-6">
                        <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-white p-2 shadow-lg shadow-black/5">
                            <div className="w-full h-full bg-slate-100 rounded-xl flex items-center justify-center text-primary-600">
                                <User size={48} />
                            </div>
                        </div>
                        <div className="flex-1 pb-2">
                            <h1 className="text-2xl sm:text-3xl font-bold text-heading flex items-center gap-2">
                                {worker.name}
                                <ShieldCheck className="text-success-500 w-6 h-6" />
                            </h1>
                            <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted">
                                <span className="flex items-center"><MapPin size={16} className="mr-1"/> {worker.location}</span>
                                <span className="flex items-center text-primary-600 font-medium"><Star size={16} className="mr-1 fill-primary-600"/> {worker.rating} ({worker.reviews} reviews)</span>
                                <span className="flex items-center"><Calendar size={16} className="mr-1"/> Joined {worker.joined}</span>
                            </div>
                        </div>
                        <div className="flex gap-3 w-full sm:w-auto pb-2">
                            <button className="btn-primary flex-1 sm:flex-none">Message</button>
                            <button className="btn-outline flex-1 sm:flex-none">Invite to Job</button>
                        </div>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="md:col-span-2 space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-heading mb-2">About</h3>
                                <p className="text-muted leading-relaxed">{worker.bio}</p>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-heading mb-3">Skills</h3>
                                <div className="flex flex-wrap gap-2">
                                    {worker.skills.map(skill => (
                                        <span key={skill} className="bg-slate-100 text-slate-700 font-medium px-3 py-1 rounded-full text-sm">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="hidden md:block">
                            {/* Contact Box or stats could go here */}
                        </div>
                    </div>
                </div>
            </div>

            {/* Portfolio Gallery */}
            <div>
                <h2 className="text-2xl font-bold text-heading mb-6">Verified Portfolio</h2>
                {portfolio.length === 0 ? (
                    <div className="card p-12 text-center text-muted">No portfolio items uploaded yet.</div>
                ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {portfolio.map(item => (
                            <div key={item._id} className="card overflow-hidden group">
                                <div className="relative h-48 sm:h-56 bg-slate-100 overflow-hidden">
                                    <img src={item.image_url} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                    {item.is_ai_verified && (
                                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm text-sm font-bold text-success-600">
                                            <ShieldCheck size={16} />
                                            AI Verified
                                        </div>
                                    )}
                                </div>
                                <div className="p-5">
                                    <h3 className="text-lg font-bold text-heading mb-2">{item.title}</h3>
                                    <p className="text-muted text-sm line-clamp-2">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default WorkerProfile;
