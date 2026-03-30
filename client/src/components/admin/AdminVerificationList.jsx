import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Check, X, FileText, User, Shield, AlertCircle } from 'lucide-react';

const AdminVerificationList = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null); // ID of user being processed

    const fetchRequests = async () => {
        try {
            const res = await api.get('/admin/pending-verifications');
            setRequests(res.data);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch requests", err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleAction = async (userId, status) => {
        if (!confirm(`Are you sure you want to ${status} this user?`)) return;

        setActionLoading(userId);
        try {
            await api.put(`/admin/verify-user/${userId}`, { status });
            // Remove the processed user from the list
            setRequests(prev => prev.filter(req => req._id !== userId));
        } catch (err) {
            alert('Action failed: ' + (err.response?.data?.msg || err.message));
        } finally {
            setActionLoading(null);
        }
    };

    if (loading) return <div className="text-gray-500 text-sm animate-pulse">Loading requests...</div>;

    if (requests.length === 0) {
        return (
            <div className="text-center py-10 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="mx-auto bg-green-50 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-3">
                    <Check className="h-6 w-6 text-green-500" />
                </div>
                <h3 className="text-gray-800 font-medium">All Caught Up!</h3>
                <p className="text-gray-400 text-sm">No pending verification requests.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-gray-800 flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-indigo-600" />
                    Pending Requests
                    <span className="ml-2 bg-indigo-100 text-indigo-700 text-xs px-2 py-0.5 rounded-full">{requests.length}</span>
                </h3>
            </div>
            <div className="divide-y divide-gray-100">
                {requests.map((req) => (
                    <div key={req._id} className="p-6 hover:bg-gray-50 transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                                <div className="h-12 w-12 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                                    <User className="text-gray-500 h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{req.name}</h4>
                                    <p className="text-sm text-gray-500">{req.email}</p>
                                    <div className="mt-2 flex items-center space-x-2">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">
                                            Pending Review
                                        </span>
                                        {req.verificationDocuments.length > 0 && (
                                            <a
                                                href={req.verificationDocuments[0]}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center text-xs text-blue-600 hover:text-blue-800"
                                            >
                                                <FileText className="h-3 w-3 mr-1" /> View Document
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3">
                                <button
                                    onClick={() => handleAction(req._id, 'approved')}
                                    disabled={actionLoading === req._id}
                                    className="flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 transition-colors"
                                >
                                    <Check className="h-4 w-4 mr-1.5" /> Approve
                                </button>
                                <button
                                    onClick={() => handleAction(req._id, 'rejected')}
                                    disabled={actionLoading === req._id}
                                    className="flex items-center px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 transition-colors"
                                >
                                    <X className="h-4 w-4 mr-1.5 text-gray-400" /> Reject
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminVerificationList;
