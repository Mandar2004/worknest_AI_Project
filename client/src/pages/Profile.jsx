import React, { useState, useContext } from 'react';
import {
    User,
    Mail,
    Phone,
    MapPin,
    Building,
    Shield,
    Camera,
    Edit2,
    CheckCircle,
    AlertCircle,
    Save,
    UploadCloud,
    Image as ImageIcon,
    Trash2
} from 'lucide-react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
    const { user } = useContext(AuthContext);
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState({
        name: user?.name || 'John Doe',
        email: user?.email || 'john@example.com',
        phone: '+1 (555) 123-4567',
        location: 'New York, USA',
        company: 'BuildRight Construction',
        bio: 'Experienced construction professional with 10+ years in the industry. Specializing in commercial projects and sustainable building practices.',
        role: user?.role || 'customer'
    });

    const handleSave = () => {
        // In a real app, this would call an API
        setIsEditing(false);
    };

    const getRoleBadge = (role) => {
        switch (role) {
            case 'admin': return <span className="badge-primary">Administrator</span>;
            case 'dealer': return <span className="badge-warning">Verified Dealer</span>;
            case 'worker': return <span className="bg-secondary-50 text-secondary-700 border border-secondary-200/60 font-semibold px-2.5 py-0.5 rounded-full text-xs shadow-sm">Worker</span>;
            default: return <span className="badge-success">Customer</span>;
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-heading">My Profile</h1>
                    <p className="text-muted mt-1">Manage your account settings</p>
                </div>
                <button
                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                    className={isEditing ? 'btn-primary' : 'btn-outline'}
                >
                    {isEditing ? (
                        <>
                            <Save size={18} className="mr-2" />
                            Save Changes
                        </>
                    ) : (
                        <>
                            <Edit2 size={18} className="mr-2" />
                            Edit Profile
                        </>
                    )}
                </button>
            </div>

            {/* Profile Card */}
            <div className="card p-6 lg:p-8">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                    {/* Avatar */}
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full bg-primary-100 flex items-center justify-center">
                            <span className="text-3xl font-bold text-primary-600">
                                {profile.name[0]?.toUpperCase()}
                            </span>
                        </div>
                        {isEditing && (
                            <button className="absolute bottom-0 right-0 p-2 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700">
                                <Camera size={16} />
                            </button>
                        )}
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <h2 className="text-xl font-bold text-heading">{profile.name}</h2>
                            {getRoleBadge(profile.role)}
                        </div>
                        <p className="text-muted mb-4">{profile.bio}</p>

                        <div className="flex flex-wrap gap-4">
                            {user?.isVerified ? (
                                <span className="flex items-center text-sm text-success-600">
                                    <CheckCircle size={16} className="mr-1" />
                                    Verified Account
                                </span>
                            ) : (
                                <span className="flex items-center text-sm text-secondary-600">
                                    <AlertCircle size={16} className="mr-1" />
                                    Pending Verification
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Details */}
            <div className="card p-6 lg:p-8">
                <h3 className="text-lg font-bold text-heading mb-6">Personal Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-muted mb-2">
                            <User size={14} className="inline mr-2" />
                            Full Name
                        </label>
                        {isEditing ? (
                            <input
                                type="text"
                                className="input"
                                value={profile.name}
                                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                            />
                        ) : (
                            <p className="text-heading font-medium">{profile.name}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-muted mb-2">
                            <Mail size={14} className="inline mr-2" />
                            Email Address
                        </label>
                        {isEditing ? (
                            <input
                                type="email"
                                className="input"
                                value={profile.email}
                                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                            />
                        ) : (
                            <p className="text-heading font-medium">{profile.email}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-muted mb-2">
                            <Phone size={14} className="inline mr-2" />
                            Phone Number
                        </label>
                        {isEditing ? (
                            <input
                                type="tel"
                                className="input"
                                value={profile.phone}
                                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                            />
                        ) : (
                            <p className="text-heading font-medium">{profile.phone}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-muted mb-2">
                            <MapPin size={14} className="inline mr-2" />
                            Location
                        </label>
                        {isEditing ? (
                            <input
                                type="text"
                                className="input"
                                value={profile.location}
                                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                            />
                        ) : (
                            <p className="text-heading font-medium">{profile.location}</p>
                        )}
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-muted mb-2">
                            <Building size={14} className="inline mr-2" />
                            Company
                        </label>
                        {isEditing ? (
                            <input
                                type="text"
                                className="input"
                                value={profile.company}
                                onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                            />
                        ) : (
                            <p className="text-heading font-medium">{profile.company}</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Security */}
            <div className="card p-6 lg:p-8">
                <h3 className="text-lg font-bold text-heading mb-6">Security</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50/50 border border-slate-200/60 rounded-xl hover:bg-white/60 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-primary-100">
                                <Shield className="w-5 h-5 text-primary-600" />
                            </div>
                            <div>
                                <p className="font-medium text-heading">Password</p>
                                <p className="text-sm text-muted">Last changed 30 days ago</p>
                            </div>
                        </div>
                        <button className="btn-outline py-2">Change Password</button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50/50 border border-slate-200/60 rounded-xl hover:bg-white/60 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-success-100">
                                <CheckCircle className="w-5 h-5 text-success-600" />
                            </div>
                            <div>
                                <p className="font-medium text-heading">Two-Factor Authentication</p>
                                <p className="text-sm text-muted">Add extra security to your account</p>
                            </div>
                        </div>
                        <button className="btn-primary py-2">Enable 2FA</button>
                    </div>
                </div>
            </div>

            {/* Portfolio Management (Workers Only) */}
            {profile.role === 'worker' && (
                <div className="card p-6 lg:p-8">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-heading flex items-center gap-2">
                            <ImageIcon size={20} className="text-primary-600" />
                            Manage Portfolio
                        </h3>
                        <button className="btn-primary py-2 text-sm">
                            <UploadCloud size={16} className="mr-2" />
                            Upload Project
                        </button>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {[1, 2].map((item) => (
                            <div key={item} className="group relative rounded-xl overflow-hidden bg-slate-100 aspect-video border border-slate-200/60">
                                <img src="https://images.unsplash.com/photo-1541888081601-52cfb6134b9e?q=80&w=400" alt="demo" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <button className="p-2 bg-white/20 hover:bg-white/40 text-white rounded-lg backdrop-blur-sm transition-colors"><Edit2 size={16}/></button>
                                    <button className="p-2 bg-red-500/80 hover:bg-red-500 text-white rounded-lg backdrop-blur-sm transition-colors"><Trash2 size={16}/></button>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                                    <p className="text-white text-sm font-medium truncate">Construction Project {item}</p>
                                </div>
                            </div>
                        ))}
                        <button className="rounded-xl border-2 border-dashed border-slate-300 hover:border-primary-400 hover:bg-primary-50/50 transition-colors flex flex-col items-center justify-center p-6 min-h-[160px] text-muted hover:text-primary-600">
                            <UploadCloud size={24} className="mb-2" />
                            <span className="text-sm font-medium">Add New Project</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;
