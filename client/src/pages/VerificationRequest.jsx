import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { Upload, FileText, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VerificationRequest = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null); // 'success', 'error'
    const [message, setMessage] = useState('');

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            setMessage('Please select a document to upload.');
            setStatus('error');
            return;
        }

        setLoading(true);
        const formData = new FormData();
        formData.append('document', file);

        try {
            await api.post('/users/verification-request', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setStatus('success');
            setMessage('Verification request submitted successfully! Pending approval.');
        } catch (err) {
            console.error(err);
            setStatus('error');
            setMessage(err.response?.data?.msg || 'Failed to submit verification request.');
        } finally {
            setLoading(false);
        }
    };

    if (user?.isVerified) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
                <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
                    <div className="mx-auto bg-emerald-500/10 p-4 rounded-full w-20 h-20 flex items-center justify-center mb-6">
                        <CheckCircle className="h-10 w-10 text-emerald-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Verified Account</h2>
                    <p className="text-slate-400">Your account has already been verified. You have full access to all features.</p>
                    <button onClick={() => navigate('/dashboard')} className="mt-8 bg-slate-800 hover:bg-slate-700 text-white py-2 px-6 rounded-lg transition-colors">
                        Go to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
            <div className="max-w-xl w-full space-y-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-white">
                        Verify Your Identity
                    </h2>
                    <p className="mt-2 text-sm text-slate-400">
                        Upload a government-issued ID or business license to become a verified member of WorkNest.
                    </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
                    <div className="p-8">
                        {status === 'success' ? (
                            <div className="text-center py-6">
                                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-900/30 mb-4">
                                    <CheckCircle className="h-8 w-8 text-green-500" />
                                </div>
                                <h3 className="text-lg font-medium text-white mb-2">Request Submitted</h3>
                                <p className="text-slate-400 mb-6">{message}</p>
                                <button
                                    onClick={() => navigate('/dashboard')}
                                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
                                >
                                    Return to Dashboard
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        Upload Document
                                    </label>
                                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-700 border-dashed rounded-xl hover:border-indigo-500/50 transition-colors bg-slate-800/50">
                                        <div className="space-y-1 text-center">
                                            {file ? (
                                                <div className="flex flex-col items-center">
                                                    <FileText className="mx-auto h-12 w-12 text-indigo-400" />
                                                    <p className="mt-2 text-sm text-white font-medium">{file.name}</p>
                                                    <button
                                                        type="button"
                                                        onClick={() => setFile(null)}
                                                        className="mt-2 text-xs text-red-400 hover:text-red-300"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            ) : (
                                                <>
                                                    <Upload className="mx-auto h-12 w-12 text-slate-500" />
                                                    <div className="flex text-sm text-slate-400 justify-center mt-2">
                                                        <label
                                                            htmlFor="file-upload"
                                                            className="relative cursor-pointer bg-slate-800 rounded-md font-medium text-indigo-400 hover:text-indigo-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500"
                                                        >
                                                            <span>Upload a file</span>
                                                            <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*,.pdf" />
                                                        </label>
                                                        <p className="pl-1">or drag and drop</p>
                                                    </div>
                                                    <p className="text-xs text-slate-500">
                                                        PNG, JPG, PDF up to 10MB
                                                    </p>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {status === 'error' && (
                                    <div className="flex items-center p-4 bg-red-900/20 border border-red-500/20 rounded-lg text-red-400 text-sm">
                                        <AlertCircle className="flex-shrink-0 h-4 w-4 mr-2" />
                                        {message}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading || !file}
                                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    {loading ? (
                                        <>
                                            <Loader className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" />
                                            Uploading...
                                        </>
                                    ) : (
                                        'Submit for Verification'
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VerificationRequest;
