import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, User, Menu, X, Search, LogOut } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const { cartCount, setIsCartOpen } = useShop();
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Shop All', path: '/shop' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <>
            <nav
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-1000 px-2 md:px-12 lg:px-20 ${isScrolled
                    ? 'py-2 md:py-6'
                    : 'py-3 md:py-12'
                    }`}
            >
                <div className={`max-w-[1800px] mx-auto px-3 md:px-12 rounded-full transition-all duration-1000 flex items-center justify-between gap-2 md:gap-12 ${isScrolled
                    ? 'bg-emerald/90 backdrop-blur-3xl shadow-depth border border-white/5 py-2 md:py-5 lg:scale-[1.02]'
                    : 'bg-transparent py-0'
                    }`}>

                    {/* Left Side: Logo & Navigation */}
                    <div className="flex items-center gap-16">
                        {/* Brand Logo */}
                        <Link to="/" className="flex flex-col items-center group shrink-0">
                            <span className={`text-sm md:text-2xl font-serif tracking-[0.2em] md:tracking-[0.4em] uppercase transition-all duration-1000 group-hover:tracking-[0.6em] ${isScrolled ? 'text-champagne' : 'text-white'}`}>
                                Lumière
                            </span>
                            <div className={`h-[0.5px] md:h-[1px] w-4 md:w-8 ${isScrolled ? 'bg-gold' : 'bg-gold/40'} mt-1 scale-x-0 group-hover:scale-x-150 transition-transform duration-1000`} />
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-10">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`text-[9px] uppercase tracking-[0.6em] font-bold transition-all relative group py-2 whitespace-nowrap
                        ${location.pathname === link.path ? (isScrolled ? 'text-gold' : 'text-gold') : (isScrolled ? 'text-champagne/40 hover:text-champagne' : 'text-champagne/60 hover:text-champagne')}
                      `}
                                >
                                    {link.name}
                                    <motion.div
                                        initial={false}
                                        animate={{ width: location.pathname === link.path ? '100%' : '0%' }}
                                        className={`absolute bottom-0 left-0 h-[1.5px] ${isScrolled ? 'bg-gold' : 'bg-gold'} group-hover:w-full transition-all duration-700`}
                                    />
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={`p-1.5 md:p-4 rounded-full transition-all ${isScrolled ? 'text-champagne hover:bg-white/10' : 'text-champagne hover:bg-white/10'}`}
                        onClick={() => setIsMobileMenuOpen(true)}
                    >
                        <Menu size={18} md:size={22} />
                    </button>

                    {/* Right Side: Actions */}
                    <div className="flex items-center gap-6 md:gap-10 shrink-0">
                        <button
                            className={`hidden md:flex transition-colors ${isScrolled ? 'text-champagne/40 hover:text-champagne' : 'text-champagne/40 hover:text-champagne'}`}
                        >
                            <Search size={18} />
                        </button>
                        <Link to="/wishlist" className={`hidden xs:flex relative group transition-all ${isScrolled ? 'text-champagne/40 hover:text-champagne' : 'text-champagne/40 hover:text-champagne'}`}>
                            <Heart size={18} />
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-gold rounded-full scale-0 group-hover:scale-100 transition-transform shadow-glow" />
                        </Link>

                        {user ? (
                            <div className="relative group/user">
                                <button
                                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                    className={`flex items-center gap-4 transition-colors ${isScrolled ? 'text-champagne/60 hover:text-champagne' : 'text-champagne/60 hover:text-champagne'}`}
                                >
                                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold hidden lg:block">{user.name.split(' ')[0]}</span>
                                    <User size={18} />
                                </button>

                                <AnimatePresence>
                                    {(isUserMenuOpen || true) && (
                                        <div className="absolute top-full right-0 mt-6 w-48 bg-emerald/90 backdrop-blur-3xl border border-white/10 rounded-[20px] shadow-depth opacity-0 translate-y-4 pointer-events-none group-hover/user:opacity-100 group-hover/user:translate-y-0 group-hover/user:pointer-events-auto transition-all duration-500 overflow-hidden">
                                            <div className="p-6 space-y-4">
                                                <p className="text-[9px] text-champagne/40 uppercase tracking-[0.2em] font-bold border-b border-white/5 pb-4">Account</p>
                                                <Link
                                                    to="/profile"
                                                    onClick={() => setIsUserMenuOpen(false)}
                                                    className="w-full flex items-center gap-4 text-champagne/60 hover:text-gold transition-colors text-[10px] uppercase tracking-[0.2em] font-bold"
                                                >
                                                    <User size={14} /> Profile
                                                </Link>
                                                <button
                                                    onClick={() => { logout(); navigate('/login'); setIsUserMenuOpen(false); }}
                                                    className="w-full flex items-center gap-4 text-champagne/60 hover:text-gold transition-colors text-[10px] uppercase tracking-[0.2em] font-bold"
                                                >
                                                    <LogOut size={14} /> Log Out
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <Link to="/login" className={`hidden md:flex transition-colors ${isScrolled ? 'text-champagne/40 hover:text-champagne' : 'text-champagne/40 hover:text-champagne'}`}>
                                <User size={18} />
                            </Link>
                        )}

                        <button
                            onClick={() => setIsCartOpen(true)}
                            className={`relative flex items-center gap-2 md:gap-6 px-3 md:px-10 py-2 md:py-4 rounded-full transition-all duration-700 border ${isScrolled
                                ? 'bg-gold text-emerald border-gold shadow-depth hover:-translate-y-1'
                                : 'bg-white text-emerald border-white shadow-premium hover:shadow-depth hover:-translate-y-1'
                                }`}
                        >
                            <ShoppingBag size={14} md:size={18} />
                            <div className="h-4 w-[1px] bg-current opacity-20 hidden md:block" />
                            <span className="text-[7px] md:text-[9px] font-bold tracking-[0.1em] md:tracking-[0.3em]">
                                {cartCount > 0 ? `BAG (${cartCount})` : 'BAG'}
                            </span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '-100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '-100%' }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 z-[60] bg-cream"
                    >
                        <div className="p-12 flex flex-col h-full bg-[url('https://www.transparenttextures.com/patterns/p6.png')]">
                            <div className="flex justify-between items-center mb-24">
                                <span className="text-2xl font-serif tracking-[0.4em] uppercase">Lumière</span>
                                <button onClick={() => setIsMobileMenuOpen(false)} className="p-4 bg-white rounded-full shadow-premium">
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="flex flex-col gap-12">
                                {navLinks.map((link, i) => (
                                    <motion.div
                                        key={link.path}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 + i * 0.1 }}
                                    >
                                        <Link
                                            to={link.path}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="text-4xl md:text-6xl font-serif italic hover:text-gold transition-colors block relative group pb-4 border-b border-sand/30"
                                        >
                                            <span className="relative z-10">{link.name}</span>
                                            <motion.div
                                                className="absolute bottom-0 left-0 h-[1px] bg-gold w-0 group-hover:w-full transition-all duration-700"
                                            />
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="mt-auto flex flex-col gap-12 pt-12 border-t border-sand">
                                <div className="flex gap-10">
                                    <Heart size={20} className="text-gray-400" />
                                    <User size={20} className="text-gray-400" />
                                    <Search size={20} className="text-gray-400" />
                                </div>
                                <p className="text-[10px] tracking-[0.4em] uppercase font-bold text-gray-400">
                                    Architected for your skin's narrative.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
