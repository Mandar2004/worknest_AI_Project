import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Menu, X, HardHat, LogOut } from 'lucide-react';

const Navbar = () => {
    const { isAuthenticated, user, logout } = useContext(AuthContext);
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <nav className="glass-panel sticky top-0 z-50 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-2 rounded-xl shadow-btn group-hover:shadow-btn-hover transition-all duration-300">
                                <HardHat className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-xl font-extrabold tracking-tight text-heading">WorkNest</span>
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-2">
                            {!isAuthenticated ? (
                                <>
                                    <Link to="/login" className="btn-ghost">Login</Link>
                                    <Link to="/register" className="btn-primary">Get Started</Link>
                                </>
                            ) : (
                                <>
                                    <Link to="/dashboard" className="btn-ghost text-sm">Dashboard</Link>
                                    {user?.role === 'admin' && (
                                        <Link to="/admin" className="btn-outline text-sm py-1.5 border">Admin Panel</Link>
                                    )}
                                    <Link to="/market" className="btn-ghost text-sm">Marketplace</Link>
                                    <Link to="/verify" className="btn-ghost text-sm">Verify Product</Link>
                                    {user && !user.isVerified && (
                                        <Link to="/verification-request" className="btn-secondary text-sm py-1.5 ml-2">Get Verified</Link>
                                    )}
                                    <button onClick={logout} className="btn-ghost text-red-500 hover:text-red-700 hover:bg-red-50 ml-2">
                                        <LogOut className="h-4 w-4 mr-1.5" />
                                        <span>Logout</span>
                                    </button>
                                    <div className="ml-4 flex items-center space-x-2 bg-white/60 border border-slate-200/60 shadow-sm rounded-full pr-3 pl-1 py-1">
                                        <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-primary-400 to-primary-600 flex items-center justify-center text-xs font-bold text-white shadow-sm">
                                            {user?.name?.[0]?.toUpperCase() || 'U'}
                                        </div>
                                        <span className="text-xs font-bold text-heading uppercase tracking-wider">{user?.role}</span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-xl text-muted hover:text-primary-600 hover:bg-primary-50 focus:outline-none transition-colors"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden glass-panel border-t border-white/50 absolute w-full left-0 shadow-glass animate-slide-in-up">
                    <div className="px-4 pt-2 pb-4 space-y-2">
                        {!isAuthenticated ? (
                            <>
                                <Link to="/login" className="sidebar-link">Login</Link>
                                <Link to="/register" className="btn-primary w-full mt-2">Get Started</Link>
                            </>
                        ) : (
                            <>
                                <Link to="/dashboard" className="sidebar-link">Dashboard</Link>
                                {user?.role === 'admin' && (
                                    <Link to="/admin" className="sidebar-link text-primary-600 bg-primary-50">Admin Panel</Link>
                                )}
                                <Link to="/market" className="sidebar-link">Marketplace</Link>
                                <Link to="/verify" className="sidebar-link">Verify Product</Link>
                                <button onClick={logout} className="sidebar-link w-full text-left text-red-500 hover:text-red-600 hover:bg-red-50">Logout</button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
