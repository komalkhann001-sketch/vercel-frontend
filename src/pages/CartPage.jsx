import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Minus, Plus, X, ShoppingBag, ArrowRight, ShieldCheck, Sparkles, MoveLeft } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const CartPage = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useShop();

    if (cart.length === 0) {
        return (
            <div className="pt-40 pb-20 bg-cream min-h-screen relative overflow-hidden">
                {/* Background Ambience */}
                <div className="absolute top-0 left-0 w-full h-full bg-liquid-light opacity-50" />
                <div className="absolute top-[10%] right-[10%] w-[50vw] h-[50vw] bg-gold/5 rounded-full blur-[150px] z-0" />

                <div className="container max-w-4xl text-center flex flex-col items-center relative z-10 px-6">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, rotate: -15 }}
                        animate={{ scale: 1, opacity: 1, rotate: 0 }}
                        transition={{ duration: 1.5, type: "spring" }}
                        className="w-40 h-40 bg-white/40 backdrop-blur-3xl rounded-[40px] flex items-center justify-center mb-16 shadow-depth border border-white/60 relative group"
                    >
                        <ShoppingBag size={56} className="text-emerald/20 group-hover:text-gold transition-colors duration-1000" />
                        <motion.div
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute -top-4 -right-4 text-gold"
                        >
                            <Sparkles size={32} />
                        </motion.div>
                    </motion.div>
                    <h1 className="text-6xl md:text-8xl font-serif text-emerald mb-10 italic reveal-text">The Collection is Empty</h1>
                    <p className="text-slate/60 italic text-xl leading-relaxed mb-16 max-w-xl font-serif">
                        "Your journey toward radiance awaits. Begin by selecting a ritual calibrated for your skin's narrative."
                    </p>
                    <Link to="/shop" className="btn-primary px-16 py-8 scale-110 glow-gold flex items-center gap-6">
                        Begin Exploration <ArrowRight size={22} />
                    </Link>
                </div>
            </div>

        );
    }

    return (
        <div className="pt-24 md:pt-40 pb-20 md:pb-40 bg-cream min-h-screen relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-[10%] right-[10%] w-[50vw] h-[50vw] bg-gold/5 rounded-full blur-[150px] z-0" />
            <div className="absolute bottom-[10%] left-[10%] w-[40vw] h-[40vw] bg-emerald/5 rounded-full blur-[120px] z-0" />

            <div className="container relative z-10 px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5 }}
                    className="mb-16 md:mb-32 text-center"
                >
                    <span className="subtitle-sm mb-8 md:mb-12 block drop-shadow-sm text-gold">THE SANCTUARY BAG</span>
                    <h1 className="text-5xl sm:text-7xl md:text-9xl font-serif text-emerald italic reveal-text px-4">Your <span className="not-italic font-bold gradient-text-luxury">Selection.</span></h1>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
                    {/* Item List */}
                    <div className="lg:col-span-8 space-y-16">
                        <AnimatePresence mode="popLayout">
                            {cart.map((item) => (
                                <motion.div
                                    layout
                                    key={item.id}
                                    initial={{ opacity: 0, x: -40 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 40 }}
                                    transition={{ duration: 0.8 }}
                                    className="glass-card p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-14 group hover:bg-emerald transition-all duration-700 hover:shadow-depth border-white/40"
                                >
                                    <div className="w-32 h-32 md:w-56 md:h-56 rounded-[30px] md:rounded-[50px] overflow-hidden bg-white/40 flex-shrink-0 relative shadow-premium p-2 md:p-4 border border-white/40">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-[20px] md:rounded-[40px] group-hover:scale-105 transition-transform duration-[2s]" />
                                    </div>

                                    <div className="flex-grow text-center md:text-left space-y-4">
                                        <p className="text-[11px] uppercase tracking-[0.5em] text-gold font-bold transition-colors group-hover:text-champagne/60">{item.category}</p>
                                        <Link to={`/product/${item.id}`}>
                                            <h3 className="text-4xl font-serif text-emerald mb-6 hover:text-gold transition-colors group-hover:text-champagne group-hover:italic">{item.name}</h3>
                                        </Link>
                                        <div className="flex flex-wrap justify-center md:justify-start gap-8 md:gap-12 mt-6 md:mt-10">
                                            <div className="flex items-center gap-6 md:gap-10 bg-white/40 backdrop-blur-3xl px-6 md:px-10 py-2 md:py-4 rounded-full border border-white/60 shadow-premium group-hover:bg-white/10 group-hover:border-white/20">
                                                <button onClick={() => updateQuantity(item.id, -1)} className="text-emerald/40 hover:text-gold transition-colors hover:scale-125 duration-500 group-hover:text-champagne/40 group-hover:hover:text-gold"><Minus size={14} md:size={18} /></button>
                                                <span className="font-light text-xl md:text-2xl min-w-8 md:min-w-10 text-center text-emerald group-hover:text-champagne">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 1)} className="text-emerald/40 hover:text-gold transition-colors hover:scale-125 duration-500 group-hover:text-champagne/40 group-hover:hover:text-gold"><Plus size={14} md:size={18} /></button>
                                            </div>
                                            <p className="text-2xl md:text-3xl font-light text-emerald flex items-center tracking-tighter group-hover:text-champagne">Rs. {item.price * item.quantity}</p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="w-16 h-16 bg-white/40 rounded-full hover:bg-gold hover:text-emerald transition-all duration-700 border border-white/40 flex items-center justify-center shadow-premium group-hover:bg-white/10 group-hover:border-white/20 group-hover:text-gold"
                                    >
                                        <X size={24} />
                                    </button>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        <Link to="/shop" className="inline-flex items-center gap-6 text-[11px] uppercase tracking-[0.5em] font-bold text-slate/30 hover:text-gold transition-all duration-700 mt-16 group ml-4">
                            <MoveLeft size={20} className="group-hover:-translate-x-3 transition-transform duration-700" /> Continue Exploring
                        </Link>
                    </div>

                    {/* Summary Sidebar */}
                    <div className="lg:col-span-4">
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-luxury-dark text-white rounded-[40px] md:rounded-[70px] p-8 md:p-16 shadow-depth border border-white/5 md:sticky md:top-40 overflow-hidden"
                        >
                            <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]" />
                            <div className="relative z-10">
                                <h4 className="subtitle-sm mb-16 block text-gold">THE RITUAL SUMMARY</h4>

                                <div className="space-y-12 mb-16">
                                    <div className="flex justify-between items-center">
                                        <span className="text-champagne/40 tracking-[0.4em] uppercase text-[10px] font-bold">Atelier Subtotal</span>
                                        <span className="text-champagne font-light text-2xl tracking-tighter">Rs. {cartTotal}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-champagne/40 tracking-[0.4em] uppercase text-[10px] font-bold">Exquisite Delivery</span>
                                        <span className="text-gold font-bold tracking-[0.5em] uppercase text-[10px]">Complimentary</span>
                                    </div>
                                    <div className="h-[1px] bg-white/5" />
                                    <div className="flex justify-between items-end">
                                        <span className="text-gold font-bold tracking-[0.4em] uppercase text-[11px] mb-2">Total Reflection</span>
                                        <span className="text-champagne font-serif text-5xl italic tracking-tighter">Rs. {cartTotal}</span>
                                    </div>
                                </div>

                                <Link
                                    to="/checkout"
                                    className="btn-primary w-full !py-8 !text-[11px] glow-gold mb-12 flex items-center justify-center gap-6 scale-105"
                                >
                                    Proceed to Checkout <ArrowRight size={20} />
                                </Link>

                                {/* Trust Pillars */}
                                <div className="space-y-8 pt-12 border-t border-white/5">
                                    <div className="flex items-center gap-6 group">
                                        <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-gold border border-white/5 group-hover:bg-gold group-hover:text-emerald transition-all duration-700 shadow-glow"><ShieldCheck size={24} /></div>
                                        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-champagne/30 leading-relaxed group-hover:text-champagne transition-colors">Secure & Private Checkout Experience</p>
                                    </div>
                                    <div className="flex items-center gap-6 group">
                                        <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-gold border border-white/5 group-hover:bg-gold group-hover:text-emerald transition-all duration-700 shadow-glow"><Sparkles size={24} /></div>
                                        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-champagne/30 leading-relaxed group-hover:text-champagne transition-colors">Complimentary Luxury Samples Included</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default CartPage;
