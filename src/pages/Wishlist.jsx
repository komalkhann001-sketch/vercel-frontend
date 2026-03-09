import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, ArrowRight, MoveLeft, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
    const { wishlist } = useShop();

    if (wishlist.length === 0) {
        return (
            <div className="pt-24 md:pt-40 pb-20 bg-cream min-h-screen relative overflow-hidden">
                {/* Background Ambience */}
                <div className="absolute top-0 left-0 w-full h-full bg-liquid-light opacity-50" />
                <div className="absolute top-[10%] right-[10%] w-[50vw] h-[50vw] bg-gold/5 rounded-full blur-[150px] z-0" />

                <div className="container max-w-4xl text-center flex flex-col items-center relative z-10 px-6">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, rotate: 15 }}
                        animate={{ scale: 1, opacity: 1, rotate: 0 }}
                        transition={{ duration: 1.5, type: "spring" }}
                        className="w-40 h-40 bg-white/40 backdrop-blur-3xl rounded-[40px] flex items-center justify-center mb-16 shadow-depth border border-white/60 relative group"
                    >
                        <Heart size={56} className="text-emerald/20 group-hover:text-gold transition-colors duration-1000" />
                        <motion.div
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute -top-4 -right-4 text-gold"
                        >
                            <Sparkles size={32} />
                        </motion.div>
                    </motion.div>
                    <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif text-emerald mb-8 md:mb-10 italic reveal-text px-4">Your Favorites Gallery is Pure</h1>
                    <p className="text-lg md:text-xl text-slate/60 italic leading-relaxed mb-12 md:mb-16 max-w-xl font-serif px-6">
                        "An empty gallery is a canvas for new rituals. Explore our collection to find your next skin obsession."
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
                    className="mb-16 md:mb-32 text-center max-w-4xl mx-auto px-4"
                >
                    <div className="flex items-center justify-center gap-6 md:gap-10 mb-8 md:mb-12">
                        <div className="h-[1px] w-12 md:w-20 bg-gold/30" />
                        <span className="subtitle-sm text-gold">THE PRIVATE GALLERY</span>
                        <div className="h-[1px] w-12 md:w-20 bg-gold/30" />
                    </div>
                    <h1 className="text-5xl sm:text-7xl md:text-9xl font-serif text-emerald italic mb-8 md:mb-10 reveal-text leading-tight">Your <span className="not-italic font-bold gradient-text-luxury">Handpicked</span> Rituals.</h1>
                    <p className="text-lg md:text-2xl text-slate/40 italic font-serif max-w-2xl mx-auto">"A curated collection dedicated to your unique skin narrative."</p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 md:gap-y-24 mb-24 md:mb-40 px-4 md:px-0">
                    <AnimatePresence mode='popLayout'>
                        {wishlist.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </AnimatePresence>
                </div>

                <div className="pt-16 md:pt-24 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-10 md:gap-12 px-6 md:px-0">
                    <Link to="/shop" className="group flex items-center gap-4 md:gap-6 text-[10px] md:text-[11px] uppercase tracking-[0.4em] md:tracking-[0.5em] font-bold text-slate/30 hover:text-gold transition-all duration-700">
                        <MoveLeft size={18} md:size={20} className="group-hover:-translate-x-3 transition-transform duration-700" /> Back to Collection
                    </Link>
                    <div className="flex items-center gap-6 md:gap-8 bg-white/40 backdrop-blur-3xl px-8 md:px-12 py-4 md:py-6 rounded-[25px] md:rounded-[30px] shadow-premium border border-white/40 group hover:bg-emerald transition-all duration-700">
                        <Sparkles className="text-gold glow-gold group-hover:scale-125 transition-transform duration-700" size={20} md:size={24} />
                        <p className="text-[9px] md:text-[11px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold text-emerald group-hover:text-champagne transition-colors">Highly Curated Selection — {wishlist.length} Rituals</p>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Wishlist;
