import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Package, Settings, LogOut, ShoppingBag, Clock, CheckCircle, ExternalLink, Shield, Users, PackageOpen, Mail, Trash2, Truck, Plus, PenSquare, LayoutDashboard, X, Upload, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [allUsers, setAllUsers] = useState([]);
    const [allOrders, setAllOrders] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [stats, setStats] = useState({ ordersCount: 0, usersCount: 0, totalSales: 0 });
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState(user?.isAdmin ? 'dashboard' : 'orders');

    // Edit Modal State
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchData = async () => {
            try {
                setLoading(true);
                const { data } = await axios.get('/api/orders/mine');
                setOrders(data);

                if (user.isAdmin) {
                    const [usersRes, ordersRes, productsRes, statsRes] = await Promise.all([
                        axios.get('/api/users'),
                        axios.get('/api/orders'),
                        axios.get('/api/products'),
                        axios.get('/api/orders/stats')
                    ]);
                    setAllUsers(usersRes.data);
                    setAllOrders(ordersRes.data);
                    setAllProducts(productsRes.data.products || productsRes.data);
                    setStats(statsRes.data);
                }
                setLoading(false);
            } catch (error) {
                console.error('Error fetching data:', error);
                setLoading(false);
            }
        };

        fetchData();
    }, [user, navigate]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const deleteUserHandler = async (id) => {
        if (window.confirm('Are you sure you want to remove this disciple?')) {
            try {
                await axios.delete(`/api/users/${id}`);
                setAllUsers(allUsers.filter(u => u._id !== id));
            } catch (error) {
                alert(error.response?.data?.message || 'Error deleting user');
            }
        }
    };

    const deleteProductHandler = async (id) => {
        if (window.confirm('Are you sure you want to delete this curation from the atelier?')) {
            try {
                await axios.delete(`/api/products/${id}`);
                setAllProducts(allProducts.filter(p => p._id !== id));
            } catch (error) {
                alert(error.response?.data?.message || 'Error deleting product');
            }
        }
    };

    const deliverOrderHandler = async (id) => {
        if (window.confirm('Mark this ritual as realized (delivered)?')) {
            try {
                await axios.put(`/api/orders/${id}/deliver`);
                const { data: ordersData } = await axios.get('/api/orders');
                setAllOrders(ordersData);
            } catch (error) {
                alert(error.response?.data?.message || 'Error updating status');
            }
        }
    };

    const createProductHandler = async () => {
        if (window.confirm('Ready to archive a new botanical manifestation?')) {
            try {
                const { data } = await axios.post('/api/products');
                const { data: productsData } = await axios.get('/api/products');
                setAllProducts(productsData.products || productsData);
                // Automatically open edit modal for the new product
                setEditingProduct(data);
                setEditModalOpen(true);
            } catch (error) {
                alert(error.response?.data?.message || 'Error creating curation');
            }
        }
    };

    const uploadFileHandler = async (e) => {
        const file = e.target.files[0];
        const formData = new FormData();
        formData.append('image', file);
        setUploading(true);
        try {
            const config = {
                headers: { 'Content-Type': 'multipart/form-data' },
            };
            const { data } = await axios.post('/api/upload', formData, config);
            setEditingProduct({ ...editingProduct, image: data.image });
            setUploading(false);
        } catch (error) {
            console.error(error);
            setUploading(false);
        }
    };

    const updateProductHandler = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`/api/products/${editingProduct._id}`, editingProduct);
            const { data: productsData } = await axios.get('/api/products');
            setAllProducts(productsData.products || productsData);
            setEditModalOpen(false);
            setEditingProduct(null);
        } catch (error) {
            alert(error.response?.data?.message || 'Error updating product');
        }
    };

    if (!user) return null;

    const renderContent = () => {
        if (loading) {
            return (
                <div className="py-40 text-center flex flex-col items-center gap-6">
                    <div className="w-12 h-12 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                    <p className="text-slate/40 italic font-serif text-lg">Deep in the archives...</p>
                </div>
            );
        }

        switch (activeTab) {
            case 'dashboard':
                return (
                    <div className="space-y-12">
                        <div className="flex justify-between items-end mb-8">
                            <div>
                                <span className="subtitle-sm text-gold mb-4 block">Overview</span>
                                <h1 className="text-4xl md:text-6xl font-serif text-emerald italic">Atelier <span className="not-italic font-bold text-emerald">Insights.</span></h1>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { label: 'Total Revenue', value: `Rs. ${stats.totalSales}`, icon: ShoppingBag, color: 'emerald' },
                                { label: 'Active Disciples', value: stats.usersCount, icon: Users, color: 'gold' },
                                { label: 'Rituals Performed', value: stats.ordersCount, icon: PackageOpen, color: 'emerald' }
                            ].map((stat, i) => (
                                <motion.div key={i} whileHover={{ y: -10 }} className="bg-white/40 backdrop-blur-3xl rounded-[35px] border border-white/60 p-10 shadow-premium">
                                    <div className={`w-14 h-14 rounded-2xl bg-${stat.color}/10 flex items-center justify-center text-${stat.color} mb-8`}>
                                        <stat.icon size={28} />
                                    </div>
                                    <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate/40 mb-2">{stat.label}</p>
                                    <h3 className="text-3xl font-serif text-emerald">{stat.value}</h3>
                                </motion.div>
                            ))}
                        </div>

                        <div className="bg-emerald text-champagne rounded-[40px] p-12 shadow-depth relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-2xl font-serif italic mb-4">"The essence of beauty is the quality of curation."</h3>
                                <p className="text-champagne/60 text-sm max-w-md">Continue monitoring the botanical manifestations and archive the sessions with precision.</p>
                            </div>
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl" />
                        </div>
                    </div>
                );

            case 'orders':
                return (
                    <div className="space-y-12">
                        <div className="flex justify-between items-end mb-8">
                            <div>
                                <span className="subtitle-sm text-gold mb-4 block">Archive</span>
                                <h1 className="text-4xl md:text-6xl font-serif text-emerald italic">Your <span className="not-italic font-bold text-emerald">Rituals.</span></h1>
                            </div>
                        </div>
                        {orders.length > 0 ? (
                            <div className="space-y-8">
                                {orders.map((order) => (
                                    <motion.div key={order._id} whileHover={{ y: -5 }} className="bg-white/40 backdrop-blur-3xl rounded-[35px] border border-white/60 p-8 md:p-12 shadow-premium group">
                                        <div className="flex flex-col md:flex-row justify-between gap-10 md:items-center pb-10 border-b border-sand/30 mb-10">
                                            <div className="flex items-center gap-8">
                                                <div className="w-16 h-16 bg-emerald/5 rounded-2xl flex items-center justify-center text-emerald">
                                                    <ShoppingBag size={24} />
                                                </div>
                                                <div>
                                                    <p className="text-[9px] text-slate/40 uppercase tracking-[0.2em] font-bold mb-1">Session ID</p>
                                                    <h3 className="font-mono text-[11px] text-emerald">#{order._id.substring(0, 10).toUpperCase()}</h3>
                                                </div>
                                            </div>
                                            <div className="flex flex-wrap gap-8 md:gap-12">
                                                <div className="text-right">
                                                    <p className="text-[9px] text-slate/40 uppercase tracking-[0.2em] font-bold mb-1">Gratuity</p>
                                                    <p className="text-sm font-bold text-emerald">Rs. {order.totalPrice}</p>
                                                </div>
                                                <div className="flex items-center gap-3 bg-emerald/10 px-6 py-2 rounded-full">
                                                    {order.isDelivered ? <CheckCircle size={14} className="text-emerald" /> : <Clock size={14} className="text-gold" />}
                                                    <span className={`text-[9px] font-bold uppercase tracking-[0.1em] ${order.isDelivered ? 'text-emerald' : 'text-gold'}`}>
                                                        {order.isDelivered ? 'Realized' : 'Pending'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                            <div className="space-y-4">
                                                {order.orderItems.map((item, idx) => (
                                                    <div key={idx} className="flex items-center gap-6">
                                                        <img src={item.image} alt="" className="w-12 h-12 rounded-xl object-cover border border-sand/30" />
                                                        <div>
                                                            <p className="text-[11px] text-emerald font-bold">{item.name}</p>
                                                            <p className="text-[10px] text-slate/40 italic">{item.qty} units</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="flex justify-end items-end">
                                                <button className="flex items-center gap-3 text-gold hover:text-emerald transition-colors duration-500">
                                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Curation Details</span>
                                                    <ExternalLink size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white/40 backdrop-blur-3xl rounded-[40px] border border-white/60 p-20 text-center">
                                <h3 className="text-3xl font-serif text-emerald mb-8 italic">No rituals archived yet.</h3>
                                <button onClick={() => navigate('/shop')} className="btn-primary glow-gold">Begin Your Ritual</button>
                            </div>
                        )}
                    </div>
                );

            case 'admin-products':
                return (
                    <div className="space-y-12">
                        <div className="flex justify-between items-end mb-8">
                            <div>
                                <span className="subtitle-sm text-gold mb-4 block">Curations</span>
                                <h1 className="text-4xl md:text-6xl font-serif text-emerald italic">The <span className="not-italic font-bold text-emerald">Atelier.</span></h1>
                            </div>
                            <button onClick={createProductHandler} className="btn-primary !py-4 flex items-center gap-3 glow-emerald">
                                <Plus size={18} />
                                <span className="text-[10px] uppercase tracking-widest">New Manifestation</span>
                            </button>
                        </div>
                        <div className="grid grid-cols-1 gap-6">
                            {allProducts.map((p) => (
                                <motion.div key={p._id} className="bg-white/40 backdrop-blur-3xl rounded-[30px] border border-white/60 p-8 shadow-premium flex items-center justify-between group">
                                    <div className="flex items-center gap-8">
                                        <div className="w-20 h-20 rounded-2xl overflow-hidden border border-sand/30 shadow-depth">
                                            <img src={p.image} alt="" className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <p className="text-[9px] text-gold uppercase tracking-[0.3em] font-bold mb-1">{p.category}</p>
                                            <h4 className="text-xl font-serif text-emerald">{p.name}</h4>
                                            <p className="text-sm font-bold text-emerald mt-1">Rs. {p.price}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => { setEditingProduct(p); setEditModalOpen(true); }} className="p-3 bg-white text-emerald rounded-xl hover:bg-gold hover:text-emerald transition-all shadow-premium"><PenSquare size={16} /></button>
                                        <button onClick={() => deleteProductHandler(p._id)} className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-premium"><Trash2 size={16} /></button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                );

            case 'admin-users':
                return (
                    <div className="space-y-12">
                        <div className="flex justify-between items-end mb-8">
                            <div>
                                <span className="subtitle-sm text-gold mb-4 block">Administration</span>
                                <h1 className="text-4xl md:text-6xl font-serif text-emerald italic">Manage <span className="not-italic font-bold text-emerald">Disciples.</span></h1>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {allUsers.map((u) => (
                                <motion.div key={u._id} className="bg-white/40 backdrop-blur-3xl rounded-[30px] border border-white/60 p-8 shadow-premium flex items-center justify-between group">
                                    <div className="flex items-center gap-6">
                                        <div className={`w-14 h-14 rounded-full flex items-center justify-center ${u.isAdmin ? 'bg-gold text-emerald shadow-depth' : 'bg-emerald text-champagne'}`}>
                                            {u.isAdmin ? <Shield size={20} /> : <User size={20} />}
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-serif text-emerald flex items-center gap-3">
                                                {u.name}
                                                {u._id === user._id && <span className="text-[8px] bg-gold/20 text-gold px-2 py-0.5 rounded-full uppercase font-bold">You</span>}
                                            </h4>
                                            <p className="text-[10px] text-slate/40 flex items-center gap-2"><Mail size={10} /> {u.email}</p>
                                        </div>
                                    </div>
                                    {u._id !== user._id && (
                                        <button onClick={() => deleteUserHandler(u._id)} className="opacity-0 group-hover:opacity-100 p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-premium">
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                );

            case 'admin-orders':
                return (
                    <div className="space-y-12">
                        <div className="flex justify-between items-end mb-8">
                            <div>
                                <span className="subtitle-sm text-gold mb-4 block">Registry</span>
                                <h1 className="text-4xl md:text-6xl font-serif text-emerald italic">Order <span className="not-italic font-bold text-emerald">Registry.</span></h1>
                            </div>
                        </div>
                        <div className="bg-white/40 backdrop-blur-3xl rounded-[40px] border border-white/60 overflow-hidden shadow-depth text-emerald">
                            <table className="w-full text-left">
                                <thead className="bg-emerald text-champagne">
                                    <tr>
                                        <th className="px-8 py-6 text-[9px] uppercase tracking-[0.3em] font-bold">Session</th>
                                        <th className="px-8 py-6 text-[9px] uppercase tracking-[0.3em] font-bold">Disciple</th>
                                        <th className="px-8 py-6 text-[9px] uppercase tracking-[0.3em] font-bold">Value</th>
                                        <th className="px-8 py-6 text-[9px] uppercase tracking-[0.3em] font-bold">Status</th>
                                        <th className="px-8 py-6 text-[9px] uppercase tracking-[0.3em] font-bold">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-sand/20">
                                    {allOrders.map((o) => (
                                        <tr key={o._id} className="hover:bg-white/50 transition-colors group">
                                            <td className="px-8 py-6 font-mono text-[10px] italic">#{o._id.substring(0, 8)}</td>
                                            <td className="px-8 py-6 text-[11px] font-bold">{o.user?.name || 'Deleted'}</td>
                                            <td className="px-8 py-6 text-[11px]">Rs. {o.totalPrice}</td>
                                            <td className="px-8 py-6">
                                                <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[8px] uppercase tracking-widest font-bold ${o.isDelivered ? 'bg-emerald/10 text-emerald' : 'bg-gold/10 text-gold'}`}>
                                                    {o.isDelivered ? 'Realized' : 'Processing'}
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <div className="flex justify-end gap-3">
                                                    {!o.isDelivered && (
                                                        <button onClick={() => deliverOrderHandler(o._id)} className="p-2 bg-emerald/10 text-emerald rounded-lg hover:bg-emerald hover:text-white transition-all opacity-0 group-hover:opacity-100"><Truck size={14} /></button>
                                                    )}
                                                    <button className="p-2 text-gold hover:text-emerald transition-colors"><ExternalLink size={14} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );

            case 'settings':
                return (
                    <div className="space-y-12">
                        <div className="flex justify-between items-end mb-8">
                            <div>
                                <span className="subtitle-sm text-gold mb-4 block">Configuration</span>
                                <h1 className="text-4xl md:text-6xl font-serif text-emerald italic">Atelier <span className="not-italic font-bold text-emerald">Settings.</span></h1>
                            </div>
                        </div>
                        <div className="bg-white/40 backdrop-blur-3xl rounded-[40px] border border-white/60 p-12 shadow-premium">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                <div className="space-y-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest font-bold text-slate/40">Full Name</label>
                                        <p className="text-xl font-serif text-emerald border-b border-sand/30 pb-4">{user.name}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest font-bold text-slate/40">Email Address</label>
                                        <p className="text-xl font-serif text-emerald border-b border-sand/30 pb-4">{user.email}</p>
                                    </div>
                                </div>
                                <div className="bg-emerald/5 p-10 rounded-[30px] border border-emerald/10 text-center flex flex-col items-center justify-center">
                                    <Shield size={40} className="text-gold mb-4" />
                                    <p className="text-xs text-slate/40 italic">"Security is the ultimate Luxury."</p>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="pt-32 md:pt-48 pb-20 bg-cream min-h-screen">
            <div className="container px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-20">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-4">
                        <div className="bg-white/40 backdrop-blur-3xl rounded-[40px] border border-white/60 p-10 shadow-depth sticky top-40">
                            <div className="flex flex-col items-center text-center mb-12">
                                <div className="w-24 h-24 md:w-32 md:h-32 bg-emerald rounded-full flex items-center justify-center text-champagne mb-8 shadow-premium relative">
                                    <User size={40} />
                                    {user.isAdmin && <div className="absolute -bottom-2 -right-2 bg-gold text-emerald p-2 rounded-full border-2 border-white"><Shield size={16} /></div>}
                                </div>
                                <h2 className="text-3xl font-serif text-emerald">{user.name}</h2>
                                {user.isAdmin && <span className="mt-4 px-4 py-1 bg-gold/10 text-gold text-[8px] uppercase tracking-widest font-bold rounded-full border border-gold/10">Master Architect</span>}
                            </div>

                            <div className="space-y-4">
                                {user.isAdmin && (
                                    <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-6 p-6 rounded-2xl transition-all ${activeTab === 'dashboard' ? 'bg-gold text-emerald shadow-depth' : 'hover:bg-gold/5 text-slate/60 hover:text-gold'}`}>
                                        <LayoutDashboard size={18} /><span className="text-[11px] uppercase tracking-widest font-bold">Dashboard</span>
                                    </button>
                                )}
                                <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center gap-6 p-6 rounded-2xl transition-all ${activeTab === 'orders' ? 'bg-emerald text-champagne shadow-depth' : 'hover:bg-white/50 text-slate/60 hover:text-emerald'}`}>
                                    <ShoppingBag size={18} /><span className="text-[11px] uppercase tracking-widest font-bold">{user.isAdmin ? 'Order Archive' : 'My Rituals'}</span>
                                </button>
                                {user.isAdmin && (
                                    <>
                                        <button onClick={() => setActiveTab('admin-products')} className={`w-full flex items-center gap-6 p-6 rounded-2xl transition-all ${activeTab === 'admin-products' ? 'bg-emerald text-champagne shadow-depth' : 'hover:bg-white/50 text-slate/60 hover:text-emerald'}`}>
                                            <Package size={18} /><span className="text-[11px] uppercase tracking-widest font-bold">Manage Atelier</span>
                                        </button>
                                        <button onClick={() => setActiveTab('admin-users')} className={`w-full flex items-center gap-6 p-6 rounded-2xl transition-all ${activeTab === 'admin-users' ? 'bg-emerald text-champagne shadow-depth' : 'hover:bg-white/50 text-slate/60 hover:text-emerald'}`}>
                                            <Users size={18} /><span className="text-[11px] uppercase tracking-widest font-bold">Disciples</span>
                                        </button>
                                    </>
                                )}
                                <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-6 p-6 rounded-2xl transition-all ${activeTab === 'settings' ? 'bg-emerald text-champagne shadow-depth' : 'hover:bg-white/50 text-slate/60 hover:text-emerald'}`}>
                                    <Settings size={18} /><span className="text-[11px] uppercase tracking-widest font-bold">Atelier Settings</span>
                                </button>
                                <div className="pt-10 border-t border-sand/20">
                                    <button onClick={handleLogout} className="w-full flex items-center gap-6 p-6 rounded-2xl text-red-400 hover:bg-red-50 transition-all">
                                        <LogOut size={18} /><span className="text-[11px] uppercase tracking-widest font-bold">Departure</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-8">
                        {renderContent()}
                    </motion.div>
                </div>
            </div>

            {/* Edit Product Modal - Ultra Luxury Design */}
            <AnimatePresence>
                {editModalOpen && editingProduct && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setEditModalOpen(false)} className="absolute inset-0 bg-emerald/40 backdrop-blur-md" />
                        <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="bg-cream w-full max-w-4xl rounded-[50px] overflow-hidden relative shadow-depth z-10 border border-white/60">
                            <div className="flex flex-col md:flex-row h-full max-h-[90vh] overflow-y-auto overflow-x-hidden">
                                <div className="md:w-1/3 bg-emerald p-10 flex flex-col items-center justify-center text-center">
                                    <div className="w-48 h-48 rounded-3xl overflow-hidden mb-8 border-4 border-gold/20 shadow-premium relative group">
                                        <img src={editingProduct.image} alt="" className="w-full h-full object-cover" />
                                        <label className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-white">
                                            <Upload className="mb-2" />
                                            <span className="text-[8px] uppercase tracking-widest font-bold">Change Vessel</span>
                                            <input type="file" className="hidden" onChange={uploadFileHandler} />
                                        </label>
                                        {uploading && <div className="absolute inset-0 bg-emerald/60 flex items-center justify-center"><div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin" /></div>}
                                    </div>
                                    <h3 className="text-2xl font-serif text-champagne italic mb-2">Manifestation</h3>
                                    <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-gold">Calibration Studio</p>
                                </div>
                                <div className="md:w-2/3 p-10 md:p-16">
                                    <div className="flex justify-between items-start mb-12">
                                        <h2 className="text-4xl font-serif text-emerald italic">Refine <span className="not-italic font-bold">Artifact.</span></h2>
                                        <button onClick={() => setEditModalOpen(false)} className="p-3 hover:bg-emerald/5 rounded-full transition-colors text-slate/40 hover:text-emerald"><X /></button>
                                    </div>
                                    <form onSubmit={updateProductHandler} className="space-y-8">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="space-y-4">
                                                <label className="text-[10px] uppercase tracking-widest font-bold text-slate/40 px-6">Name</label>
                                                <input type="text" value={editingProduct.name} onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })} className="w-full bg-white border border-sand/30 rounded-full py-5 px-8 outline-none focus:ring-1 focus:ring-gold/30 text-emerald font-serif italic" />
                                            </div>
                                            <div className="space-y-4">
                                                <label className="text-[10px] uppercase tracking-widest font-bold text-slate/40 px-6">Price (PKR)</label>
                                                <input type="number" value={editingProduct.price} onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })} className="w-full bg-white border border-sand/30 rounded-full py-5 px-8 outline-none focus:ring-1 focus:ring-gold/30 text-emerald font-bold" />
                                            </div>
                                            <div className="space-y-4">
                                                <label className="text-[10px] uppercase tracking-widest font-bold text-slate/40 px-6">Category</label>
                                                <input type="text" value={editingProduct.category} onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })} className="w-full bg-white border border-sand/30 rounded-full py-5 px-8 outline-none focus:ring-1 focus:ring-gold/30 text-emerald" />
                                            </div>
                                            <div className="space-y-4">
                                                <label className="text-[10px] uppercase tracking-widest font-bold text-slate/40 px-6">Stock</label>
                                                <input type="number" value={editingProduct.countInStock} onChange={(e) => setEditingProduct({ ...editingProduct, countInStock: e.target.value })} className="w-full bg-white border border-sand/30 rounded-full py-5 px-8 outline-none focus:ring-1 focus:ring-gold/30 text-emerald" />
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[10px] uppercase tracking-widest font-bold text-slate/40 px-6">Description</label>
                                            <textarea rows="4" value={editingProduct.description} onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })} className="w-full bg-white border border-sand/30 rounded-[30px] py-6 px-10 outline-none focus:ring-1 focus:ring-gold/30 text-emerald italic font-serif" />
                                        </div>
                                        <button type="submit" className="btn-primary w-full !py-6 flex items-center justify-center gap-4 glow-gold mt-10">
                                            <Save size={18} />
                                            <span className="text-[11px] uppercase tracking-widest">Seal Manifestation</span>
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Profile;
