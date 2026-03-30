import { Link, NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, ShieldCheck, LogOut, Home, Bell, Search, Building } from 'lucide-react';
import { useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';

const AdminLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, loading, logout } = useContext(AuthContext);

    useEffect(() => {
        if (!loading) {
            if (!user || user.role !== 'admin') {
                navigate('/');
            }
        }
    }, [loading, user, navigate]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 flex-col space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="text-gray-500">Loading Admin Panel...</p>
        </div>
    );

    // Fail-safe if redirection hasn't happened yet but user is invalid
    if (!user || user.role !== 'admin') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-red-50">
                <div className="text-center p-8 bg-white rounded-xl shadow-lg border border-red-100 max-w-md w-full">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                        <LogOut className="h-6 w-6 text-red-600" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Access Denied</h3>
                    <p className="text-gray-500 mb-6">
                        You do not have permission to view the Admin Panel.
                    </p>
                    <div className="text-left bg-gray-50 p-4 rounded-md mb-6 text-xs font-mono text-gray-600">
                        <p><strong>Debug Info:</strong></p>
                        <p>User: {user ? user.name : 'Not Logged In'}</p>
                        <p>Role: {user ? user.role : 'N/A'}</p>
                        <p>Required: admin</p>
                    </div>
                    <button
                        onClick={() => navigate('/')}
                        className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:text-sm"
                    >
                        Return to Home
                    </button>
                    <button
                        onClick={handleLogout}
                        className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:text-sm"
                    >
                        Logout and Switch Account
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-transparent font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900/90 backdrop-blur-2xl text-slate-300 flex flex-col shadow-[10px_0_30px_rgba(0,0,0,0.1)] z-10 transition-all duration-300 border-r border-slate-800">
                <div className="p-6 border-b border-slate-800/80 flex items-center space-x-3">
                    <div className="bg-gradient-to-tr from-blue-500 to-purple-600 p-2 rounded-lg">
                        <ShieldCheck className="text-white h-6 w-6" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-white tracking-wide">WorkNest</h1>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">Admin Portal</p>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-2">Overview</p>

                    <NavLink to="/admin" end>
                        {({ isActive }) => (
                            <div className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}>
                                <LayoutDashboard size={20} />
                                <span className="font-medium">Dashboard</span>
                            </div>
                        )}
                    </NavLink>

                    <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-6">Management</p>

                    <NavLink to="/admin/users">
                        {({ isActive }) => (
                            <div className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}>
                                <Users size={20} />
                                <span className="font-medium">Users</span>
                            </div>
                        )}
                    </NavLink>

                    <NavLink to="/admin/workspaces">
                        {({ isActive }) => (
                            <div className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}>
                                <Building size={20} />
                                <span className="font-medium">Workspaces</span>
                            </div>
                        )}
                    </NavLink>

                    <NavLink to="/admin/verifications">
                        {({ isActive }) => (
                            <div className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}>
                                <ShieldCheck size={20} />
                                <span className="font-medium">Verifications</span>
                            </div>
                        )}
                    </NavLink>
                </nav>

                <div className="p-4 border-t border-slate-800 bg-slate-900/50">
                    <div className="flex items-center p-3 rounded-lg bg-slate-800 mb-3 border border-slate-700">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div className="ml-3 overflow-hidden">
                            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                            <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                        </div>
                    </div>

                    <Link to="/" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-white mb-1">
                        <Home size={18} />
                        <span className="text-sm">Public Site</span>
                    </Link>

                    <button onClick={handleLogout} className="flex w-full items-center space-x-3 p-2 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors">
                        <LogOut size={18} />
                        <span className="text-sm">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden bg-transparent">
                {/* Top Header */}
                <header className="glass-panel border-b border-white/50 shadow-sm px-8 py-4 flex items-center justify-between z-10">
                    <h2 className="text-xl font-semibold text-gray-800">Dashboard Overview</h2>
                    <div className="flex items-center space-x-4">
                        <div className="relative hidden md:block">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                            />
                        </div>
                        <button className="p-2 rounded-full hover:bg-gray-100 text-gray-500 relative transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                    </div>
                </header>

                <div key={location.pathname} className="flex-1 overflow-auto p-8 animate-fade-in">
                    <div className="mb-8">
                        <Outlet />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
