import React, { useState, useEffect } from 'react';
import { 
  LogOut, ShieldAlert, Cpu, Trash2, CheckCircle, Clock, 
  PlusCircle, LayoutDashboard, ShoppingBag, BookOpen, 
  Mail, Users, FileText, Check, X, AlertCircle, Edit, RefreshCw, BarChart2
} from 'lucide-react';
import { Product, ServiceBooking, ContactInquiry, AdminLog, AdminUser } from '../types';

interface AdminPortalProps {
  onClose: () => void;
  products: Product[];
  onUpdateProducts: (products: Product[]) => void;
  bookings: ServiceBooking[];
  onUpdateBookings: (bookings: ServiceBooking[]) => void;
  inquiries: ContactInquiry[];
  onUpdateInquiries: (inquiries: ContactInquiry[]) => void;
}

export default function AdminPortal({
  onClose,
  products,
  onUpdateProducts,
  bookings,
  onUpdateBookings,
  inquiries,
  onUpdateInquiries
}: AdminPortalProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'bookings' | 'inquiries' | 'users'>('analytics');

  // Logs
  const [logs, setLogs] = useState<AdminLog[]>([]);
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([
    { id: 'user-1', username: 'alanji_owner', role: 'Owner', status: 'Active', lastActive: 'Just Now' },
    { id: 'user-2', username: 'waseem_admin', role: 'Admin', status: 'Active', lastActive: '2 hours ago' },
    { id: 'user-3', username: 'support_staff', role: 'Support', status: 'Inactive', lastActive: '1 day ago' }
  ]);

  // Product Form State
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('Keyboards');
  const [newProdBrand, setNewProdBrand] = useState('');
  const [newProdSpecs, setNewProdSpecs] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdImage, setNewProdImage] = useState('');
  const [newProdStock, setNewProdStock] = useState<'In Stock' | 'Low Stock' | 'Out of Stock'>('In Stock');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  // Initial Logs population
  useEffect(() => {
    const savedLogs = localStorage.getItem('alanji_admin_logs');
    if (savedLogs) {
      setLogs(JSON.parse(savedLogs));
    } else {
      const initialLogs: AdminLog[] = [
        { id: 'log-1', username: 'alanji_owner', loginTime: '2026-07-02 10:15 AM', status: 'Success', ipAddress: '192.168.1.45' },
        { id: 'log-2', username: 'guest_user', loginTime: '2026-07-02 09:40 AM', status: 'Failed', ipAddress: '103.88.22.101' },
        { id: 'log-3', username: 'waseem_admin', loginTime: '2026-07-01 04:30 PM', status: 'Success', ipAddress: '192.168.1.12' }
      ];
      setLogs(initialLogs);
      localStorage.setItem('alanji_admin_logs', JSON.stringify(initialLogs));
    }

    // Check if already authenticated in this session
    const authState = sessionStorage.getItem('alanji_admin_authenticated');
    if (authState === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const formattedTime = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    if (password === '9884292211') {
      // Create Success Log
      const successLog: AdminLog = {
        id: `log-${Date.now()}`,
        username: username || 'alanji_owner',
        loginTime: formattedTime,
        status: 'Success',
        ipAddress: '192.168.1.99 (Current Session)'
      };
      
      const updatedLogs = [successLog, ...logs];
      setLogs(updatedLogs);
      localStorage.setItem('alanji_admin_logs', JSON.stringify(updatedLogs));

      setIsAuthenticated(true);
      sessionStorage.setItem('alanji_admin_authenticated', 'true');
      
      // Update User Active status
      setAdminUsers(prev => prev.map(user => 
        (user.username === username || (username === '' && user.role === 'Owner'))
          ? { ...user, lastActive: 'Just Now', status: 'Active' }
          : user
      ));
    } else {
      // Create Failed Log
      const failedLog: AdminLog = {
        id: `log-${Date.now()}`,
        username: username || 'unknown_attempt',
        loginTime: formattedTime,
        status: 'Failed',
        ipAddress: '103.88.24.112'
      };
      
      const updatedLogs = [failedLog, ...logs];
      setLogs(updatedLogs);
      localStorage.setItem('alanji_admin_logs', JSON.stringify(updatedLogs));

      setLoginError('Access Denied. Incorrect Administrative Password.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('alanji_admin_authenticated');
    setPassword('');
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!newProdName || !newProdBrand || !newProdPrice) {
      setFormError('Please fill out all mandatory fields (Name, Brand, and Price).');
      return;
    }

    const priceNum = parseFloat(newProdPrice);
    if (isNaN(priceNum) || priceNum <= 0) {
      setFormError('Price must be a valid positive number.');
      return;
    }

    const defaultImages: { [key: string]: string } = {
      'Keyboards': 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=500',
      'Mice': 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=500',
      'Monitors': 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=500',
      'Storage Devices': 'https://images.unsplash.com/photo-1597872200919-0127a4b09a78?auto=format&fit=crop&q=80&w=500',
      'Cables & Adapters': 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&q=80&w=500',
      'Printers': 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=500',
      'Networking Equipment': 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=500',
      'Components': 'https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?auto=format&fit=crop&q=80&w=500',
      'CCTV Dome': 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=500',
      'CCTV Bullet': 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=500',
      'CCTV PTZ': 'https://images.unsplash.com/photo-1524143180211-17740d002d7b?auto=format&fit=crop&q=80&w=500',
      'CCTV Wireless': 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=500',
      'CCTV NVR/DVR': 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=500',
    };

    const imageUrl = newProdImage.trim() || defaultImages[newProdCategory] || 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=500';

    const specsArray = newProdSpecs
      ? newProdSpecs.split(',').map(s => s.trim()).filter(s => s.length > 0)
      : ['High-quality specifications', 'Official Brand Warranty'];

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name: newProdName,
      category: newProdCategory,
      brand: newProdBrand,
      specs: specsArray,
      price: priceNum,
      image: imageUrl,
      rating: 5.0,
      stock: newProdStock
    };

    const updated = [...products, newProduct];
    onUpdateProducts(updated);

    // Reset Form
    setNewProdName('');
    setNewProdBrand('');
    setNewProdSpecs('');
    setNewProdPrice('');
    setNewProdImage('');
    setNewProdStock('In Stock');
    setFormSuccess('Product successfully added to catalog!');
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to remove this product from the live catalog?')) {
      const updated = products.filter(p => p.id !== id);
      onUpdateProducts(updated);
    }
  };

  const handleUpdateBookingStatus = (id: string, newStatus: 'Pending' | 'Confirmed' | 'Completed') => {
    const updated = bookings.map(b => b.id === id ? { ...b, status: newStatus } : b);
    onUpdateBookings(updated);
  };

  const handleDeleteBooking = (id: string) => {
    if (confirm('Delete this service booking record?')) {
      const updated = bookings.filter(b => b.id !== id);
      onUpdateBookings(updated);
    }
  };

  const handleUpdateInquiryStatus = (id: string, newStatus: 'Unread' | 'Read' | 'Resolved') => {
    const updated = inquiries.map(i => i.id === id ? { ...i, status: newStatus } : i);
    onUpdateInquiries(updated);
  };

  const handleDeleteInquiry = (id: string) => {
    if (confirm('Delete this customer inquiry record?')) {
      const updated = inquiries.filter(i => i.id !== id);
      onUpdateInquiries(updated);
    }
  };

  const handleUpdateUserStatus = (userId: string, newStatus: 'Active' | 'Inactive') => {
    setAdminUsers(prev => prev.map(user => {
      if (user.id === userId) {
        if (user.role === 'Owner') {
          alert('Owner access status cannot be disabled.');
          return user;
        }
        return { ...user, status: newStatus };
      }
      return user;
    }));
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-brand-bg font-sans text-gray-200">
      {/* Background decoration */}
      <div className="pointer-events-none absolute top-0 left-0 h-full w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-950/5 via-black to-black" />

      {/* Login Page */}
      {!isAuthenticated ? (
        <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
          <div className="relative w-full max-w-md space-y-8 rounded-none border border-gray-800 bg-brand-panel p-8 shadow-2xl backdrop-blur-md">
            {/* Logo */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400">
                <Cpu className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-white uppercase tracking-wider">Alanji Computers</h2>
              <p className="mt-1 text-[10px] text-cyan-400 font-mono uppercase tracking-widest">Administrative Gate</p>
            </div>

            <form className="mt-8 space-y-6" onSubmit={handleLogin} id="admin-login-form">
              <div className="space-y-4 rounded-none shadow-sm">
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1 font-mono">Username (Optional)</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="alanji_owner"
                    className="w-full rounded-none bg-brand-box border border-gray-800 px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1 font-mono">Security Password *</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      required
                      className="w-full rounded-none bg-brand-box border border-gray-800 px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-[10px] font-mono text-cyan-400 hover:text-white"
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>
              </div>

              {loginError && (
                <div className="flex items-start gap-2 rounded-none bg-red-950/20 border border-red-500/20 p-3 text-xs text-red-400">
                  <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-red-500" />
                  <p>{loginError}</p>
                </div>
              )}

              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  className="w-full flex justify-center py-2.5 px-4 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold uppercase tracking-widest cursor-pointer rounded-none border border-cyan-500/20"
                  id="login-btn-submit"
                >
                  Verify Credentials
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full flex justify-center py-2.5 px-4 bg-brand-sub hover:bg-brand-box text-gray-400 hover:text-white text-xs font-bold uppercase tracking-widest cursor-pointer rounded-none border border-gray-800"
                >
                  Cancel & Return
                </button>
              </div>
            </form>

            <div className="pt-4 border-t border-gray-800 text-center">
              <span className="inline-flex items-center gap-1.5 text-[10px] text-gray-500 uppercase font-mono">
                <AlertCircle className="h-3.5 w-3.5 text-cyan-400" />
                Demo mode check enabled
              </span>
              <p className="mt-2 text-[9px] text-gray-600 max-w-xs mx-auto leading-relaxed font-sans">
                * SECURITY NOTE: For real production builds, client-side hardcoded passwords must be replaced with server-side authentication (e.g. Firebase Admin Auth/Cloud SQL JWT sessions).
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Full Dashboard Application */
        <div className="flex min-h-screen flex-col lg:flex-row">
          {/* Sidebar */}
          <div className="w-full lg:w-64 border-r border-gray-800 bg-brand-panel p-6 flex flex-col justify-between shrink-0">
            <div className="space-y-8">
              {/* Logo / Header */}
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-white uppercase tracking-wider">Alanji Control</h2>
                  <p className="text-[9px] text-cyan-400 font-mono uppercase tracking-widest">Operator Portal</p>
                </div>
              </div>

              {/* Navigation Tabs */}
              <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-none border-b border-gray-800 lg:border-none">
                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer border ${
                    activeTab === 'analytics' 
                      ? 'bg-brand-sub text-cyan-400 border-gray-800' 
                      : 'text-gray-400 hover:bg-brand-box hover:text-white border-transparent'
                  }`}
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Analytics
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer border ${
                    activeTab === 'products' 
                      ? 'bg-brand-sub text-cyan-400 border-gray-800' 
                      : 'text-gray-400 hover:bg-brand-box hover:text-white border-transparent'
                  }`}
                >
                  <ShoppingBag className="h-4 w-4" />
                  Catalog ({products.length})
                </button>
                <button
                  onClick={() => setActiveTab('bookings')}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer border ${
                    activeTab === 'bookings' 
                      ? 'bg-brand-sub text-cyan-400 border-gray-800' 
                      : 'text-gray-400 hover:bg-brand-box hover:text-white border-transparent'
                  }`}
                >
                  <BookOpen className="h-4 w-4" />
                  Bookings ({bookings.filter(b => b.status === 'Pending').length})
                </button>
                <button
                  onClick={() => setActiveTab('inquiries')}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer border ${
                    activeTab === 'inquiries' 
                      ? 'bg-brand-sub text-cyan-400 border-gray-800' 
                      : 'text-gray-400 hover:bg-brand-box hover:text-white border-transparent'
                  }`}
                >
                  <Mail className="h-4 w-4" />
                  Enquiries ({inquiries.filter(i => i.status === 'Unread').length})
                </button>
                <button
                  onClick={() => setActiveTab('users')}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer border ${
                    activeTab === 'users' 
                      ? 'bg-brand-sub text-cyan-400 border-gray-800' 
                      : 'text-gray-400 hover:bg-brand-box hover:text-white border-transparent'
                  }`}
                >
                  <Users className="h-4 w-4" />
                  Users
                </button>
              </nav>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-gray-800 mt-6 lg:mt-0 flex flex-row lg:flex-col justify-between items-center lg:items-stretch gap-4 font-sans">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-cyan-400 animate-pulse" />
                <span className="text-[10px] text-gray-500 uppercase font-mono">alanji_owner</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-none text-[10px] font-bold uppercase tracking-wider text-red-400 bg-red-950/10 hover:bg-red-950/30 border border-red-500/20 transition-colors cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </button>
                <button
                  onClick={onClose}
                  className="px-3 py-1.5 rounded-none text-[10px] font-bold uppercase tracking-wider text-gray-400 border border-gray-800 bg-brand-sub hover:bg-brand-box transition-colors cursor-pointer"
                >
                  Exit
                </button>
              </div>
            </div>
          </div>

          {/* Main Dashboard Space */}
          <div className="flex-1 p-6 lg:p-8 overflow-y-auto max-w-full">
            {/* Tab: Analytics */}
            {activeTab === 'analytics' && (
              <div className="space-y-8" id="dashboard-analytics-tab">
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-xl font-bold text-white uppercase tracking-wider">System Status Overview</h1>
                    <p className="text-xs text-gray-400">Real-time stats from customer bookings and enquiries.</p>
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5 rounded-none bg-brand-sub border border-gray-800 px-3 py-1.5 text-[10px] font-mono text-cyan-400 uppercase">
                    <RefreshCw className="h-3.5 w-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '3s' }} />
                    Live Sync Enabled
                  </div>
                </div>

                {/* Stat Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="rounded-none border border-gray-800 bg-brand-panel p-5">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider font-mono">Catalog Items</p>
                    <p className="mt-2 text-2xl font-bold text-white tracking-tight">{products.length}</p>
                    <span className="text-[10px] text-cyan-400 font-mono">ACCESSORIES & CCTV</span>
                  </div>
                  <div className="rounded-none border border-gray-800 bg-brand-panel p-5">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider font-mono">Pending Bookings</p>
                    <p className="mt-2 text-2xl font-bold text-amber-500 tracking-tight">
                      {bookings.filter(b => b.status === 'Pending').length}
                    </p>
                    <span className="text-[10px] text-gray-500 font-mono">REQUIRES TECHNICIAN CALL</span>
                  </div>
                  <div className="rounded-none border border-gray-800 bg-brand-panel p-5">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider font-mono">New Enquiries</p>
                    <p className="mt-2 text-2xl font-bold text-cyan-400 tracking-tight">
                      {inquiries.filter(i => i.status === 'Unread').length}
                    </p>
                    <span className="text-[10px] text-gray-500 font-mono">UNREAD CUSTOMER QUOTES</span>
                  </div>
                  <div className="rounded-none border border-gray-800 bg-brand-panel p-5">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider font-mono">Total Leads Value</p>
                    <p className="mt-2 text-2xl font-bold text-emerald-400 tracking-tight font-mono">
                      ₹{(bookings.length * 4500 + inquiries.length * 1500).toLocaleString('en-IN')}
                    </p>
                    <span className="text-[10px] text-gray-500 font-mono">ESTIMATED FORECAST</span>
                  </div>
                </div>

                {/* Recent Submissions Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Latest Bookings */}
                  <div className="rounded-none border border-gray-800 bg-brand-panel p-5">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Latest Service Bookings</h3>
                    <div className="space-y-3">
                      {bookings.slice(0, 3).map(b => (
                        <div key={b.id} className="flex justify-between items-center p-3 rounded-none bg-brand-box border border-gray-800 text-xs">
                          <div>
                            <p className="font-semibold text-gray-200">{b.customerName}</p>
                            <p className="text-gray-500 text-[11px] mt-0.5">{b.serviceType}</p>
                          </div>
                          <span className={`px-2 py-0.5 rounded-none font-mono text-[9px] uppercase border ${
                            b.status === 'Pending' ? 'bg-amber-950/20 text-amber-400 border-amber-500/20' :
                            b.status === 'Confirmed' ? 'bg-blue-950/20 text-blue-400 border-blue-500/20' : 'bg-emerald-950/20 text-emerald-400 border-emerald-500/20'
                          }`}>
                            {b.status}
                          </span>
                        </div>
                      ))}
                      {bookings.length === 0 && <p className="text-xs text-gray-500">No bookings available yet.</p>}
                    </div>
                  </div>

                  {/* Latest Inquiries */}
                  <div className="rounded-none border border-gray-800 bg-brand-panel p-5">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Latest Inquiries & Quotes</h3>
                    <div className="space-y-3">
                      {inquiries.slice(0, 3).map(i => (
                        <div key={i.id} className="flex justify-between items-center p-3 rounded-none bg-brand-box border border-gray-800 text-xs">
                          <div>
                            <p className="font-semibold text-gray-200">{i.name}</p>
                            <p className="text-gray-500 text-[11px] mt-0.5 truncate max-w-[200px]">{i.message}</p>
                          </div>
                          <span className={`px-2 py-0.5 rounded-none font-mono text-[9px] uppercase border ${
                            i.status === 'Unread' ? 'bg-cyan-950/20 text-cyan-400 border-cyan-500/20' : 'bg-gray-850 text-gray-400 border-gray-800'
                          }`}>
                            {i.status}
                          </span>
                        </div>
                      ))}
                      {inquiries.length === 0 && <p className="text-xs text-gray-500">No enquiries submitted yet.</p>}
                    </div>
                  </div>
                </div>

                {/* System Activity Log */}
                <div className="rounded-none border border-gray-800 bg-brand-panel p-5">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Portal Authorization Security Log</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-gray-800 pb-2 text-gray-400 font-mono">
                          <th className="py-2 text-[10px] uppercase tracking-wider">User Target</th>
                          <th className="text-[10px] uppercase tracking-wider">Access Time</th>
                          <th className="text-[10px] uppercase tracking-wider">IP Address</th>
                          <th className="text-[10px] uppercase tracking-wider">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-800">
                        {logs.map((log) => (
                          <tr key={log.id} className="py-2 hover:bg-brand-box transition-colors">
                            <td className="py-2.5 font-semibold text-gray-300">{log.username}</td>
                            <td className="text-gray-400">{log.loginTime}</td>
                            <td className="text-gray-500 font-mono">{log.ipAddress}</td>
                            <td>
                              <span className={`inline-flex px-2 py-0.5 rounded-none font-semibold text-[9px] uppercase border ${
                                log.status === 'Success' ? 'bg-emerald-950/20 text-emerald-400 border-emerald-500/20' : 'bg-red-950/20 text-red-400 border-red-500/20'
                              }`}>
                                {log.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Tab: Products */}
            {activeTab === 'products' && (
              <div className="space-y-8" id="dashboard-products-tab">
                <div>
                  <h1 className="text-xl font-bold text-white uppercase tracking-wider">Catalog Management</h1>
                  <p className="text-xs text-gray-400">Add, edit, or delete items instantly appearing on the consumer website.</p>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                  {/* Form to Add Product */}
                  <div className="rounded-none border border-gray-800 bg-brand-panel p-6 self-start">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-1.5 text-cyan-400 border-b border-gray-800 pb-2">
                      <PlusCircle className="h-4 w-4" />
                      Add New Catalog Product
                    </h3>

                    <form onSubmit={handleAddProduct} className="space-y-4">
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1 font-mono">Product Title *</label>
                        <input
                          type="text"
                          required
                          value={newProdName}
                          onChange={(e) => setNewProdName(e.target.value)}
                          placeholder="e.g. Mechanical RGB Keyboard"
                          className="w-full rounded-none bg-brand-box border border-gray-800 px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1 font-mono">Category *</label>
                          <select
                            value={newProdCategory}
                            onChange={(e) => setNewProdCategory(e.target.value)}
                            className="w-full rounded-none bg-brand-box border border-gray-800 px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                          >
                            <option>Keyboards</option>
                            <option>Mice</option>
                            <option>Monitors</option>
                            <option>Storage Devices</option>
                            <option>Cables & Adapters</option>
                            <option>Printers</option>
                            <option>Networking Equipment</option>
                            <option>Components</option>
                            <option>CCTV Dome</option>
                            <option>CCTV Bullet</option>
                            <option>CCTV PTZ</option>
                            <option>CCTV Wireless</option>
                            <option>CCTV NVR/DVR</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1 font-mono">Brand *</label>
                          <input
                            type="text"
                            required
                            value={newProdBrand}
                            onChange={(e) => setNewProdBrand(e.target.value)}
                            placeholder="e.g. Logitech, CP PLUS"
                            className="w-full rounded-none bg-brand-box border border-gray-800 px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1 font-mono">Price (INR ₹) *</label>
                          <input
                            type="number"
                            required
                            value={newProdPrice}
                            onChange={(e) => setNewProdPrice(e.target.value)}
                            placeholder="2999"
                            className="w-full rounded-none bg-brand-box border border-gray-800 px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1 font-mono">Stock Status</label>
                          <select
                            value={newProdStock}
                            onChange={(e) => setNewProdStock(e.target.value as any)}
                            className="w-full rounded-none bg-brand-box border border-gray-800 px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                          >
                            <option>In Stock</option>
                            <option>Low Stock</option>
                            <option>Out of Stock</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1 font-mono">Specifications (Comma split)</label>
                        <textarea
                          value={newProdSpecs}
                          onChange={(e) => setNewProdSpecs(e.target.value)}
                          placeholder="e.g. USB-C Wired, 50g Activation, 2m Cable"
                          rows={2}
                          className="w-full rounded-none bg-brand-box border border-gray-800 px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1 font-mono">Product Image URL (Optional)</label>
                        <input
                          type="url"
                          value={newProdImage}
                          onChange={(e) => setNewProdImage(e.target.value)}
                          placeholder="Leave blank for auto-placeholder"
                          className="w-full rounded-none bg-brand-box border border-gray-800 px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                        />
                      </div>

                      {formError && (
                        <p className="text-xs text-red-400 font-medium bg-red-950/20 border border-red-500/20 p-2 rounded-none">
                          {formError}
                        </p>
                      )}

                      {formSuccess && (
                        <p className="text-xs text-green-400 font-medium bg-green-950/20 border border-green-500/20 p-2 rounded-none">
                          {formSuccess}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="w-full py-2 px-4 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold uppercase tracking-wider rounded-none border border-cyan-500/20 transition-colors cursor-pointer"
                        id="add-product-submit"
                      >
                        Publish to Active Catalog
                      </button>
                    </form>
                  </div>

                  {/* List of current products */}
                  <div className="xl:col-span-2 rounded-none border border-gray-800 bg-brand-panel p-6">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Active Catalog List ({products.length} Products)</h3>
                    
                    <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
                      {products.map(p => (
                        <div key={p.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 rounded-none bg-brand-box border border-gray-800 gap-4">
                          <div className="flex gap-3 items-center">
                            <img 
                              src={p.image} 
                              alt={p.name} 
                              className="w-12 h-12 rounded-none bg-brand-bg object-cover border border-gray-800 shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <p className="text-xs font-bold text-white leading-tight">{p.name}</p>
                              <div className="flex gap-2 items-center mt-1 text-[10px] text-gray-500 font-mono">
                                <span className="text-cyan-400">{p.category}</span>
                                <span>•</span>
                                <span>{p.brand}</span>
                                <span>•</span>
                                <span className="text-emerald-400 font-bold">₹{p.price}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-none border-gray-800 pt-2 sm:pt-0">
                            <span className={`px-2 py-0.5 rounded-none font-mono text-[9px] uppercase border ${
                              p.stock === 'In Stock' ? 'bg-emerald-950/20 text-emerald-400 border-emerald-500/20' :
                              p.stock === 'Low Stock' ? 'bg-amber-950/20 text-amber-400 border-amber-500/20' : 'bg-red-950/20 text-red-400 border-red-500/20'
                            }`}>
                              {p.stock}
                            </span>
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-950/20 rounded-none border border-gray-800 bg-brand-sub transition-colors cursor-pointer"
                              title="Delete Product"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab: Service Bookings */}
            {activeTab === 'bookings' && (
              <div className="space-y-8" id="dashboard-bookings-tab">
                <div>
                  <h1 className="text-xl font-bold text-white uppercase tracking-wider">Active Service Bookings</h1>
                  <p className="text-xs text-gray-400">Manage client requests for hardware upgrades, networking, and security installations.</p>
                </div>

                <div className="space-y-4">
                  {bookings.map(b => (
                    <div key={b.id} className="rounded-none border border-gray-800 bg-brand-panel p-5 space-y-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-800 pb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-xs font-bold text-white uppercase tracking-wider">{b.customerName}</h3>
                            <span className={`text-[9px] px-2 py-0.5 rounded-none border font-mono uppercase ${
                              b.status === 'Pending' ? 'bg-amber-950/20 text-amber-400 border-amber-500/20 animate-pulse' :
                              b.status === 'Confirmed' ? 'bg-blue-950/20 text-blue-400 border-blue-500/20' : 'bg-emerald-950/20 text-emerald-400 border-emerald-500/20'
                            }`}>
                              {b.status}
                            </span>
                          </div>
                          <p className="text-[10px] text-gray-500 font-mono mt-0.5">SUBMITTED: {b.createdAt}</p>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] uppercase font-mono text-gray-500">Update:</span>
                          <button
                            onClick={() => handleUpdateBookingStatus(b.id, 'Confirmed')}
                            className="px-2.5 py-1 bg-blue-950/20 text-blue-400 hover:bg-blue-900/30 rounded-none text-[10px] font-bold border border-blue-500/20 transition-colors cursor-pointer"
                          >
                            Confirm Call
                          </button>
                          <button
                            onClick={() => handleUpdateBookingStatus(b.id, 'Completed')}
                            className="px-2.5 py-1 bg-emerald-950/20 text-emerald-400 hover:bg-emerald-900/30 rounded-none text-[10px] font-bold border border-emerald-500/20 transition-colors cursor-pointer"
                          >
                            Complete
                          </button>
                          <button
                            onClick={() => handleDeleteBooking(b.id)}
                            className="p-1 text-gray-500 hover:text-red-400 hover:bg-red-950/20 rounded-none border border-gray-800 bg-brand-sub transition-colors cursor-pointer"
                            title="Delete Record"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                        <div>
                          <span className="text-[10px] font-mono text-gray-500 block uppercase">Service Selected:</span>
                          <span className="font-semibold text-cyan-400">{b.serviceType}</span>
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-gray-500 block uppercase">Preferred Date:</span>
                          <span className="font-semibold text-gray-200">{b.preferredDate}</span>
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-gray-500 block uppercase">Contact Info:</span>
                          <span className="font-semibold text-gray-200 block">📞 {b.phone}</span>
                          <span className="font-semibold text-gray-400 block">✉️ {b.email}</span>
                        </div>
                      </div>

                      {b.message && (
                        <div className="bg-brand-box p-3 rounded-none border border-gray-800">
                          <span className="text-gray-500 text-[10px] uppercase font-mono block mb-1">Customer Description:</span>
                          <p className="text-xs text-gray-300 italic">"{b.message}"</p>
                        </div>
                      )}
                    </div>
                  ))}

                  {bookings.length === 0 && (
                    <div className="text-center py-12 rounded-none border border-dashed border-gray-800 bg-brand-panel">
                      <Clock className="mx-auto h-8 w-8 text-gray-600 mb-2" />
                      <p className="text-xs text-gray-500">No active service bookings submitted yet.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Tab: Enquiries */}
            {activeTab === 'inquiries' && (
              <div className="space-y-8" id="dashboard-inquiries-tab">
                <div>
                  <h1 className="text-xl font-bold text-white uppercase tracking-wider">Quote Enquiries & Customer Messages</h1>
                  <p className="text-xs text-gray-400">View contact forms and custom service requests submitted by leads.</p>
                </div>

                <div className="space-y-4">
                  {inquiries.map(i => (
                    <div key={i.id} className="rounded-none border border-gray-800 bg-brand-panel p-5 space-y-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-800 pb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-xs font-bold text-white uppercase tracking-wider">{i.name}</h3>
                            <span className={`text-[9px] px-2 py-0.5 rounded-none border font-mono uppercase ${
                              i.status === 'Unread' ? 'bg-cyan-950/20 text-cyan-400 border-cyan-500/20 animate-pulse' :
                              i.status === 'Read' ? 'bg-gray-850 text-gray-400 border-gray-800' : 'bg-emerald-950/20 text-emerald-400 border-emerald-500/20'
                            }`}>
                              {i.status}
                            </span>
                          </div>
                          <p className="text-[10px] text-gray-500 font-mono mt-0.5">CONTACT: 📞 {i.phone} | ✉️ {i.email}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] uppercase font-mono text-gray-500">Actions:</span>
                          {i.status === 'Unread' && (
                            <button
                              onClick={() => handleUpdateInquiryStatus(i.id, 'Read')}
                              className="px-2.5 py-1 bg-brand-sub text-gray-300 hover:bg-brand-box rounded-none text-[10px] font-semibold border border-gray-800 transition-colors cursor-pointer"
                            >
                              Mark as Read
                            </button>
                          )}
                          {i.status !== 'Resolved' && (
                            <button
                              onClick={() => handleUpdateInquiryStatus(i.id, 'Resolved')}
                              className="px-2.5 py-1 bg-emerald-950/20 text-emerald-400 hover:bg-emerald-900/30 rounded-none text-[10px] font-bold border border-emerald-500/20 transition-colors cursor-pointer"
                            >
                              Mark as Resolved
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteInquiry(i.id)}
                            className="p-1 text-gray-500 hover:text-red-400 hover:bg-red-950/20 rounded-none border border-gray-800 bg-brand-sub transition-colors cursor-pointer"
                            title="Delete Inquiry"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="bg-brand-box p-3.5 rounded-none border border-gray-800">
                        <span className="text-gray-500 text-[10px] uppercase font-mono block mb-1">Inquiry details:</span>
                        <p className="text-xs text-gray-200 leading-relaxed">"{i.message}"</p>
                      </div>

                      <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono uppercase tracking-wider">
                        <span>Lead Channel: Online Form Contact</span>
                        <span>Date Logged: {i.createdAt}</span>
                      </div>
                    </div>
                  ))}

                  {inquiries.length === 0 && (
                    <div className="text-center py-12 rounded-none border border-dashed border-gray-800 bg-brand-panel">
                      <Mail className="mx-auto h-8 w-8 text-gray-600 mb-2" />
                      <p className="text-xs text-gray-500">No active customer enquiries received yet.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Tab: Users */}
            {activeTab === 'users' && (
              <div className="space-y-8" id="dashboard-security-tab">
                <div>
                  <h1 className="text-xl font-bold text-white uppercase tracking-wider">Security & User Management</h1>
                  <p className="text-xs text-gray-400">View staff accounts, update status, and inspect session controls.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Authorized Admins */}
                  <div className="lg:col-span-2 rounded-none border border-gray-800 bg-brand-panel p-6">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Authorized Portal Users</h3>
                    
                    <div className="space-y-3">
                      {adminUsers.map(user => (
                        <div key={user.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-none bg-brand-box border border-gray-800 gap-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-white">{user.username}</span>
                              <span className={`text-[9px] px-1.5 py-0.5 rounded-none border font-mono font-bold ${
                                user.role === 'Owner' ? 'bg-purple-950/20 text-purple-400 border-purple-500/20' :
                                user.role === 'Admin' ? 'bg-cyan-950/20 text-cyan-400 border-cyan-500/20' : 'bg-gray-850 text-gray-400 border-gray-800'
                              }`}>
                                {user.role}
                              </span>
                            </div>
                            <p className="text-[10px] text-gray-500 font-mono mt-1">Last seen: {user.lastActive}</p>
                          </div>

                          <div className="flex items-center gap-3 font-mono">
                            <span className={`h-1.5 w-1.5 ${user.status === 'Active' ? 'bg-emerald-400' : 'bg-red-500'}`} />
                            <span className="text-[10px] text-gray-400 w-16 uppercase">{user.status}</span>
                            
                            {user.role !== 'Owner' && (
                              <button
                                onClick={() => handleUpdateUserStatus(user.id, user.status === 'Active' ? 'Inactive' : 'Active')}
                                className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-none border cursor-pointer ${
                                  user.status === 'Active'
                                    ? 'bg-red-950/20 text-red-400 border-red-500/20 hover:bg-red-950/40'
                                    : 'bg-emerald-950/20 text-emerald-400 border-emerald-500/20 hover:bg-emerald-950/40'
                                }`}
                              >
                                {user.status === 'Active' ? 'Deactivate' : 'Activate'}
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Security Notice Box */}
                  <div className="rounded-none border border-gray-800 bg-brand-panel p-6 self-start space-y-4">
                    <h3 className="text-xs font-bold text-red-400 uppercase tracking-widest flex items-center gap-1.5">
                      <ShieldAlert className="h-4.5 w-4.5" />
                      Critical Security Audit
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      This administration dashboard is configured for demonstration mode, with static credentials matching standard credentials parameters.
                    </p>
                    <div className="rounded-none bg-brand-box border border-red-500/10 p-3 text-[10px] text-gray-400 space-y-2">
                      <p className="font-semibold text-white uppercase tracking-wider text-[9px] font-mono">Recommended Production Controls:</p>
                      <ul className="list-disc list-inside space-y-1 font-mono text-[9px]">
                        <li>Implement BCrypt password hashing</li>
                        <li>Enforce HTTPS and SSL transport encryption</li>
                        <li>Integrate Server-Side JWT cookie verification</li>
                        <li>Enable Firestore dynamic Security Rules</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
