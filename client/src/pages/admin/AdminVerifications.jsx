import { useEffect, useState } from 'react';
import api from '../../services/api';
import { CheckCircle, XCircle, AlertTriangle, Filter, ChevronDown, ChevronUp, Image as ImageIcon } from 'lucide-react';

const AdminVerifications = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [verdictFilter, setVerdictFilter] = useState('all');
    const [expandedLogId, setExpandedLogId] = useState(null);

    useEffect(() => {
        fetchLogs();
    }, []);

    const fetchLogs = async () => {
        try {
            const res = await api.get('/admin/verifications');
            setLogs(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const toggleExpand = (id) => {
        if (expandedLogId === id) setExpandedLogId(null);
        else setExpandedLogId(id);
    };

    const getVerdictBadge = (verdict) => {
        if (verdict === 'Authentic') return <span className="flex items-center space-x-1 text-green-700 bg-green-100 px-2 py-1 rounded-md text-xs font-semibold uppercase tracking-wide"><CheckCircle size={14} /><span>Authentic</span></span>;
        if (verdict === 'Counterfeit') return <span className="flex items-center space-x-1 text-red-700 bg-red-100 px-2 py-1 rounded-md text-xs font-semibold uppercase tracking-wide"><XCircle size={14} /><span>Counterfeit</span></span>;
        return <span className="flex items-center space-x-1 text-orange-700 bg-orange-100 px-2 py-1 rounded-md text-xs font-semibold uppercase tracking-wide"><AlertTriangle size={14} /><span>Suspicious</span></span>;
    };

    const filteredLogs = logs.filter(log => verdictFilter === 'all' || log.verdict === verdictFilter);

    if (loading) return <div className="p-8 text-center text-gray-500 animate-pulse">Loading logs...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Verification Logs</h2>

                <div className="relative">
                    <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <select
                        className="pl-10 pr-8 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white min-w-[180px]"
                        value={verdictFilter}
                        onChange={(e) => setVerdictFilter(e.target.value)}
                    >
                        <option value="all">All Verdicts</option>
                        <option value="Authentic">Authentic</option>
                        <option value="Counterfeit">Counterfeit</option>
                        <option value="Suspicious">Suspicious</option>
                    </select>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="p-4 font-semibold text-gray-600 text-sm uppercase tracking-wider">Product</th>
                                <th className="p-4 font-semibold text-gray-600 text-sm uppercase tracking-wider">User</th>
                                <th className="p-4 font-semibold text-gray-600 text-sm uppercase tracking-wider">Trust Score</th>
                                <th className="p-4 font-semibold text-gray-600 text-sm uppercase tracking-wider">Verdict</th>
                                <th className="p-4 font-semibold text-gray-600 text-sm uppercase tracking-wider">Time</th>
                                <th className="p-4 font-semibold text-gray-600 text-sm uppercase tracking-wider">Search</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredLogs.length > 0 ? filteredLogs.map(log => (
                                <>
                                    <tr key={log._id} className="hover:bg-blue-50/50 transition-colors cursor-pointer" onClick={() => toggleExpand(log._id)}>
                                        <td className="p-4 font-medium text-gray-800">
                                            <div className="flex items-center space-x-2">
                                                <div className="p-1.5 bg-gray-100 rounded text-gray-500">
                                                    <ImageIcon size={16} />
                                                </div>
                                                <span className="truncate max-w-[150px]" title={log.image_reference}>{log.image_reference || 'Unnamed Image'}</span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-gray-600">
                                            {log.user_id ? (
                                                <div>
                                                    <p className="font-medium text-gray-900 text-sm">{log.user_id.name}</p>
                                                    <p className="text-xs text-gray-500">{log.user_id.email}</p>
                                                </div>
                                            ) : <span className="text-gray-400 italic">Guest</span>}
                                        </td>
                                        <td className="p-4">
                                            <div className="w-full bg-gray-200 rounded-full h-2 w-24">
                                                <div
                                                    className={`h-2 rounded-full ${log.trust_score > 80 ? 'bg-green-500' : log.trust_score < 50 ? 'bg-red-500' : 'bg-orange-500'}`}
                                                    style={{ width: `${log.trust_score}%` }}>
                                                </div>
                                            </div>
                                            <span className="text-xs text-gray-500 mt-1 block font-mono">{log.trust_score}%</span>
                                        </td>
                                        <td className="p-4">
                                            {getVerdictBadge(log.verdict)}
                                        </td>
                                        <td className="p-4 text-gray-500 text-xs">
                                            {new Date(log.timestamp).toLocaleDateString()}
                                            <br />
                                            {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </td>
                                        <td className="p-4 text-gray-400">
                                            {expandedLogId === log._id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                        </td>
                                    </tr>

                                    {/* Expanded Details Row */}
                                    {expandedLogId === log._id && (
                                        <tr className="bg-blue-50/30">
                                            <td colSpan="6" className="p-0 border-b border-blue-100">
                                                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-down">
                                                    <div>
                                                        <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">Verification Details</h4>
                                                        <div className="bg-white p-4 rounded-lg border border-blue-100 shadow-sm space-y-2 text-sm">
                                                            <div className="flex justify-between">
                                                                <span className="text-gray-500">Log ID:</span>
                                                                <span className="font-mono text-gray-700 select-all">{log._id}</span>
                                                            </div>
                                                            <div className="flex justify-between">
                                                                <span className="text-gray-500">Image Ref:</span>
                                                                <span className="font-mono text-gray-700 truncate max-w-[200px]">{log.image_reference}</span>
                                                            </div>
                                                            <div className="flex justify-between">
                                                                <span className="text-gray-500">Detected Issues:</span>
                                                                <span className="text-red-500 font-medium">{log.details && log.details.length > 0 ? log.details.length : 0}</span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">Analysis Log</h4>
                                                        <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-xs overflow-y-auto max-h-[150px]">
                                                            <p>&gt; Initiating analysis...</p>
                                                            <p>&gt; Confidence score: {log.trust_score / 100}</p>
                                                            <p>&gt; Verdict: {log.verdict.toUpperCase()}</p>
                                                            {log.details && log.details.map((detail, i) => (
                                                                <p key={i} className="text-red-400">&gt; ALERT: {detail}</p>
                                                            ))}
                                                            <p className="animate-pulse">&gt; _</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </>
                            )) : (
                                <tr>
                                    <td colSpan="6" className="p-8 text-center text-gray-400">
                                        No logs found matching filter "{verdictFilter}".
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <div className="text-xs text-gray-400 text-right">
                Showing {filteredLogs.length} of {logs.length} logs
            </div>
        </div>
    );
};

export default AdminVerifications;
