import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { HardHat, ShieldCheck, Package, Users, ArrowRight, CheckCircle } from 'lucide-react';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProductVerification from './pages/ProductVerification';
import VerificationRequest from './pages/VerificationRequest';
import Marketplace from './pages/Marketplace';
import { AuthContext } from './context/AuthContext';

const Landing = () => (
  <div className="min-h-screen bg-background">
    {/* Navbar */}
    <nav className="bg-surface border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <HardHat className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-heading">WorkNest</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn-ghost">Sign in</Link>
            <Link to="/register" className="btn-primary">Get Started</Link>
          </div>
        </div>
      </div>
    </nav>

    {/* Hero Section */}
    <section className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="badge-primary mb-4">Trusted by 10,000+ professionals</span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-heading mb-6 leading-tight">
          Build with <span className="text-primary-600">Trust.</span>
        </h1>
        <p className="text-xl text-muted max-w-2xl mx-auto mb-10">
          Connect with verified workers and dealers. Identify counterfeit materials instantly with AI-powered verification.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/register" className="btn-secondary text-lg px-8 py-3">
            Find Work
            <ArrowRight size={20} className="ml-2" />
          </Link>
          <Link to="/register" className="btn-outline text-lg px-8 py-3">
            List Materials
          </Link>
        </div>
      </div>
    </section>

    {/* Features Section */}
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-heading mb-4">Everything you need to build smarter</h2>
          <p className="text-muted max-w-xl mx-auto">From material verification to hiring trusted professionals, we've got you covered.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card card-hover p-8 text-center">
            <div className="w-14 h-14 bg-success-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-7 h-7 text-success-600" />
            </div>
            <h3 className="text-xl font-bold text-heading mb-3">AI Verification</h3>
            <p className="text-muted">Instantly detect counterfeit materials using our advanced AI scanning technology.</p>
          </div>
          <div className="card card-hover p-8 text-center">
            <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Package className="w-7 h-7 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold text-heading mb-3">Verified Marketplace</h3>
            <p className="text-muted">Buy and sell construction materials from verified dealers with confidence.</p>
          </div>
          <div className="card card-hover p-8 text-center">
            <div className="w-14 h-14 bg-secondary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-7 h-7 text-secondary-600" />
            </div>
            <h3 className="text-xl font-bold text-heading mb-3">Trusted Professionals</h3>
            <p className="text-muted">Connect with skilled workers verified by our community and AI checks.</p>
          </div>
        </div>
      </div>
    </section>

    {/* CTA Section */}
    <section className="py-20 bg-primary-600">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to build with confidence?</h2>
        <p className="text-primary-100 text-lg mb-8">Join thousands of construction professionals using WorkNest.</p>
        <Link to="/register" className="inline-flex items-center bg-white text-primary-600 px-8 py-3 rounded-lg font-bold hover:bg-primary-50 transition-all">
          Get Started Free
          <ArrowRight size={20} className="ml-2" />
        </Link>
      </div>
    </section>

    {/* Footer */}
    <footer className="bg-surface border-t border-slate-200 py-8">
      <div className="max-w-7xl mx-auto px-4 text-center text-muted text-sm">
        © 2026 WorkNest. All rights reserved.
      </div>
    </footer>
  </div>
);

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = React.useContext(AuthContext);
  // In a real app delay rendering until loading is false
  if (!isAuthenticated && !localStorage.getItem('token')) {
    return <Navigate to="/login" />;
  }
  return children;
};

import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminVerifications from './pages/admin/AdminVerifications';
import DealerLayout from './layouts/DealerLayout';
import DealerDashboardHome from './pages/dealer/DealerDashboardHome';
import DealerListings from './pages/dealer/DealerListings';
import DealerBookings from './pages/dealer/DealerBookings';
import DealerEarnings from './pages/dealer/DealerEarnings';
import Profile from './pages/Profile';
import SettingsPage from './pages/Settings';
import OrderTracking from './pages/OrderTracking';
import HelpCenter from './pages/HelpCenter';
import FavoritesPage from './pages/Favorites';
import Analytics from './pages/Analytics';
import SearchResults from './pages/SearchResults';
import ActivityLog from './pages/ActivityLog';
import Messages from './pages/Messages';
import { Outlet } from 'react-router-dom';
import ProjectEstimator from './pages/ProjectEstimator';
import CustomerJobs from './pages/CustomerJobs';
import WorkerMarketplace from './pages/WorkerMarketplace';
import WorkerProfile from './pages/WorkerProfile';
import AIChatbot from './components/AIChatbot';
import MainLayout from './layouts/MainLayout';

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Application Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />
          <Route path="/verify" element={
            <PrivateRoute>
              <ProductVerification />
            </PrivateRoute>
          } />
          <Route path="/estimator" element={
            <PrivateRoute>
              <ProjectEstimator />
            </PrivateRoute>
          } />
          <Route path="/verification-request" element={
            <PrivateRoute>
              <VerificationRequest />
            </PrivateRoute>
          } />
          <Route path="/jobs" element={
            <PrivateRoute>
              <CustomerJobs />
            </PrivateRoute>
          } />
          <Route path="/work" element={
            <PrivateRoute>
              <WorkerMarketplace />
            </PrivateRoute>
          } />
          <Route path="/worker/:id" element={<WorkerProfile />} />
          <Route path="/market" element={
            <PrivateRoute>
              <Marketplace />
            </PrivateRoute>
          } />
          <Route path="/profile" element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          } />
          <Route path="/settings" element={
            <PrivateRoute>
              <SettingsPage />
            </PrivateRoute>
          } />
          <Route path="/track-order" element={
            <PrivateRoute>
              <OrderTracking />
            </PrivateRoute>
          } />
          <Route path="/help" element={
            <PrivateRoute>
              <HelpCenter />
            </PrivateRoute>
          } />
          <Route path="/favorites" element={
            <PrivateRoute>
              <FavoritesPage />
            </PrivateRoute>
          } />
          <Route path="/analytics" element={
            <PrivateRoute>
              <Analytics />
            </PrivateRoute>
          } />
          <Route path="/search" element={
            <PrivateRoute>
              <SearchResults />
            </PrivateRoute>
          } />
          <Route path="/activity" element={
            <PrivateRoute>
              <ActivityLog />
            </PrivateRoute>
          } />
          <Route path="/messages" element={
            <PrivateRoute>
              <Messages />
            </PrivateRoute>
          } />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="verifications" element={<AdminVerifications />} />
        </Route>

        {/* Dealer Routes */}
        <Route path="/dealer" element={<DealerLayout />}>
          <Route index element={<DealerDashboardHome />} />
          <Route path="listings" element={<DealerListings />} />
          <Route path="bookings" element={<DealerBookings />} />
          <Route path="earnings" element={<DealerEarnings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
