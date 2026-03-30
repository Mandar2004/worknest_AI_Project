import { useState, useEffect } from 'react';
import api from '../../services/api';
import DashboardStats from '../../components/admin/DashboardStats';
import DashboardChart from '../../components/admin/DashboardChart';
import AdminVerificationList from '../../components/admin/AdminVerificationList';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/admin/stats');
                setStats(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch stats", err);
                setError(err.response?.data?.msg || err.message || "Unknown Error");
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) return <div className="text-center p-10 animate-pulse">Loading dashboard data...</div>;
    if (error) return (
        <div className="text-center p-10 text-red-500 bg-red-50 rounded-lg border border-red-200 m-8">
            <h3 className="font-bold text-lg mb-2">Error Loading Dashboard</h3>
            <p>{error}</p>
        </div>
    );
    if (!stats) return null;

    // Transform verification trends for the chart
    const chartData = stats.verifications.trend.map(item => ({
        name: item._id,
        bookings: item.count // Reusing 'bookings' prop key for the chart component
    }));

    return (
        <div className="space-y-8 animate-fade-in-up">
            <div>
                <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Dashboard Overview</h2>
                <p className="text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
            </div>

            <DashboardStats stats={{
                revenue: 12500, // Mock revenue
                users: { active: stats.users.total },
                bookings: { new: 45 }, // Mock bookings
                verifications: { pending: stats.verifications.total }
            }} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <DashboardChart data={chartData} />

                {/* Recent Activity Placeholder or another chart could go here */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Pending Verifications</h3>
                    <AdminVerificationList />
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
