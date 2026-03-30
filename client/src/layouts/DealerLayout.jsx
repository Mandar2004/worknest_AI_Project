import React, { useContext, useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, Calendar, DollarSign, LogOut, HardHat, Menu, X, ChevronRight } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import NotificationsDropdown from '../components/NotificationsDropdown';

const DealerLayout = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { to: '/dealer', icon: LayoutDashboard, label: 'Dashboard', end: true },
        { to: '/dealer/listings', icon: Package, label: 'My Listings' },
        { to: '/dealer/bookings', icon: Calendar, label: 'Bookings' },
        { to: '/dealer/earnings', icon: DollarSign, label: 'Earnings' },
    ];

    return (
        <div className="min-h-screen bg-transparent flex">
            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed lg:static inset-y-0 left-0 z-50
                w-64 glass-panel backdrop-blur-2xl border-r border-white/50
                transform transition-transform duration-300 ease-in-out
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                flex flex-col
            `}>
                {/* Logo */}
                <div className="h-16 flex items-center justify-between px-6 border-b border-white/40">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-secondary-500 to-secondary-600 shadow-sm rounded-xl flex items-center justify-center">
                            <HardHat className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <span className="text-xl font-bold text-heading">WorkNest</span>
                            <span className="block text-[10px] text-secondary-600 font-semibold uppercase tracking-wider">Dealer Portal</span>
                        </div>
                    </div>
                    <button
                        className="lg:hidden text-muted hover:text-heading"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            onClick={() => setSidebarOpen(false)}
                            className={({ isActive }) =>
                                isActive
                                    ? 'sidebar-link bg-secondary-500 text-white hover:bg-secondary-600 hover:text-white'
                                    : 'sidebar-link'
                            }
                        >
                            <item.icon size={20} />
                            <span className="font-medium">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* Back to Main & Logout */}
                <div className="p-4 border-t border-white/40 space-y-2">
                    <NavLink
                        to="/dashboard"
                        className="sidebar-link text-primary-600 hover:bg-primary-50"
                    >
                        <ChevronRight size={20} className="rotate-180" />
                        <span className="font-medium">Back to Main</span>
                    </NavLink>
                    <button
                        onClick={handleLogout}
                        className="sidebar-link w-full text-red-600 hover:bg-red-50 hover:text-red-700"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top Header */}
                <header className="h-16 glass-panel border-b border-white/50 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30 shadow-glass">
                    <button
                        className="lg:hidden p-2 text-muted hover:text-heading hover:bg-slate-100 rounded-lg"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <Menu size={24} />
                    </button>

                    <div className="hidden lg:block">
                        <h2 className="text-lg font-bold text-heading">Dealer Portal</h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <NotificationsDropdown />

                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-secondary-500 flex items-center justify-center">
                                <span className="text-white font-semibold text-sm">
                                    {user?.name?.[0]?.toUpperCase() || 'D'}
                                </span>
                            </div>
                            <div className="hidden md:block">
                                <p className="text-sm font-semibold text-heading">{user?.name || 'Dealer'}</p>
                                <p className="text-xs text-muted">Verified Dealer</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main key={location.pathname} className="flex-1 p-4 lg:p-8 overflow-auto animate-fade-in">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DealerLayout;
