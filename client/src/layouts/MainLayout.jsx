import React, { useContext, useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Package,
    ShieldCheck,
    Search,
    Users,
    LogOut,
    Menu,
    X,
    HardHat,
    Briefcase,
    ChevronRight,
    Settings,
    User,
    Heart,
    BarChart3,
    Truck,
    HelpCircle,
    Clock,
    MessageSquare,
    Sparkles
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import AIChatbot from '../components/AIChatbot';
import NotificationsDropdown from '../components/NotificationsDropdown';

const MainLayout = () => {
    const { user, logout, isAuthenticated } = useContext(AuthContext);
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [searchText, setSearchText] = useState('');
    const location = useLocation();

    const handleSearch = () => {
        if (searchText.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchText)}`);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/market', icon: Package, label: 'Marketplace' },
        { to: '/estimator', icon: Sparkles, label: 'AI Estimator' },
        { to: '/search', icon: Search, label: 'Search' },
        { to: '/verify', icon: ShieldCheck, label: 'Verify Product' },
        { to: '/analytics', icon: BarChart3, label: 'Analytics' },
        { to: '/messages', icon: MessageSquare, label: 'Messages' },
        { to: '/favorites', icon: Heart, label: 'Favorites' },
        { to: '/track-order', icon: Truck, label: 'Track Order' },
        { to: '/activity', icon: Clock, label: 'Activity Log' },
        { to: '/help', icon: HelpCircle, label: 'Help Center' },
        { to: '/profile', icon: User, label: 'Profile' },
        { to: '/settings', icon: Settings, label: 'Settings' },
    ];

    if (user?.role === 'dealer') {
        navItems.push({ to: '/dealer', icon: Users, label: 'Dealer Portal' });
    }

    if (user?.role === 'admin') {
        navItems.push({ to: '/admin', icon: Users, label: 'Admin Panel' });
    }

    if (user?.role === 'customer') {
        navItems.push({ to: '/jobs', icon: Briefcase, label: 'My Posted Jobs' });
    }

    if (user?.role === 'worker') {
        navItems.push({ to: '/work', icon: Briefcase, label: 'Find Work' });
    }

    // If not authenticated, show simple layout without sidebar
    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-transparent">
                <Outlet />
                <AIChatbot />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-transparent flex">
            {/* Mobile Sidebar Overlay */}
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
                        <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 shadow-sm rounded-xl flex items-center justify-center">
                            <HardHat className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-heading">WorkNest</span>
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
                            onClick={() => setSidebarOpen(false)}
                            className={({ isActive }) =>
                                isActive ? 'sidebar-link-active' : 'sidebar-link'
                            }
                        >
                            <item.icon size={20} />
                            <span className="font-medium">{item.label}</span>
                        </NavLink>
                    ))}

                    {!user?.isVerified && (
                        <NavLink
                            to="/verification-request"
                            onClick={() => setSidebarOpen(false)}
                            className={({ isActive }) =>
                                isActive
                                    ? 'sidebar-link bg-secondary-500 text-white hover:bg-secondary-600'
                                    : 'sidebar-link bg-secondary-50 text-secondary-700 hover:bg-secondary-100'
                            }
                        >
                            <ShieldCheck size={20} />
                            <span className="font-medium">Get Verified</span>
                            <ChevronRight size={16} className="ml-auto" />
                        </NavLink>
                    )}
                </nav>

                {/* User Section */}
                <div className="p-4 border-t border-white/40">
                    <div className="flex items-center gap-3 mb-4 px-2">
                        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                            <span className="text-primary-600 font-semibold">
                                {user?.name?.[0]?.toUpperCase() || 'U'}
                            </span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-heading truncate">{user?.name}</p>
                            <p className="text-xs text-muted capitalize">{user?.role}</p>
                        </div>
                    </div>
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

                    <div className="hidden lg:flex items-center gap-4 flex-1">
                        <div className="relative max-w-md w-full">
                            <Search
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted cursor-pointer hover:text-primary-600"
                                size={18}
                                onClick={handleSearch}
                            />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="input pl-10 py-2 text-sm"
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                                onKeyDown={handleKeyDown}
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <NotificationsDropdown />
                    </div>
                </header>

                {/* Page Content */}
                <main key={location.pathname} className="flex-1 p-4 lg:p-8 overflow-auto animate-fade-in">
                    <Outlet />
                </main>
            </div>

            <AIChatbot />
        </div>
    );
};

export default MainLayout;
