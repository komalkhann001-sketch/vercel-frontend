import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2, ShoppingBag, Wind } from 'lucide-react';
import { products } from '../data/products';
import { useShop } from '../context/ShopContext';

const RoutineRecommender = () => {
    const [selectedType, setSelectedType] = useState(null);
    const { addToCart } = useShop();

    const skinTypes = [
        { id: 'dry', name: 'Alabaster / Dry', desc: 'Seeking comfort and deep cellular lipid restoration.' },
        { id: 'oily', name: 'Radiant / Oily', desc: 'Seeking balance and refined molecular equilibrium.' },
        { id: 'sensitive', name: 'Fragile / Sensitive', desc: 'Seeking calm and neuro-botanical stabilization.' },
        { id: 'acne-prone', name: 'Active / Acne', desc: 'Seeking clarity and biological detoxification.' },
    ];

    const recommendations = useMemo(() => {
        if (!selectedType) return [];
        return products.filter(p =>
            (Array.isArray(p.skinType) ? p.skinType.includes(selectedType) : p.skinType === selectedType) ||
            p.skinType === 'all'
        ).slice(0, 3);
    }, [selectedType]);

    return (
        <section className="section-padding bg-luxury-dark text-white relative overflow-hidden">
            {/* Visual Accents - Deep Luxury Style */}
            <div className="absolute top-0 right-0 p-20 opacity-10 pointer-events-none">
                <Wind size={400} className="text-gold" />
            </div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="container relative z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                        {/* Consultation Side */}
                        <div className="lg:col-span-5 px-4 md:px-0 text-center lg:text-left">
                            <span className="text-gold text-[10px] uppercase tracking-[0.4em] md:tracking-[0.5em] font-bold mb-6 md:mb-8 block">THE DIGITAL CONCIERGE</span>
                            <h2 className="text-5xl sm:text-6xl md:text-7xl mb-8 md:mb-12 italic leading-tight text-white">Bespoke <br /> <span className="not-italic font-bold gradient-text-luxury">Rituals.</span></h2>
                            <p className="text-champagne/60 font-serif italic text-lg md:text-xl mb-12 md:mb-16 max-w-md mx-auto lg:mx-0">
                                "Allow us to calibrate a selection of botanical essences tailored to your skin's unique biological narrative."
                            </p>

                            <div className="space-y-4 md:space-y-6">
                                {skinTypes.map((type) => (
                                    <button
                                        key={type.id}
                                        onClick={() => setSelectedType(type.id)}
                                        className={`w-full text-left p-6 md:p-8 rounded-[25px] md:rounded-[30px] transition-all duration-500 flex items-center justify-between group border ${selectedType === type.id
                                            ? 'bg-gold text-emerald border-gold shadow-depth translate-x-0 md:translate-x-4'
                                            : 'bg-white/5 border-white/10 text-champagne hover:bg-white/10 hover:border-gold/30 hover:shadow-premium'
                                            }`}
                                    >
                                        <div className="flex-1 pr-4">
                                            <h4 className={`text-base md:text-lg font-bold uppercase tracking-widest mb-1 md:mb-2 ${selectedType === type.id ? 'text-emerald' : 'text-white'}`}>{type.name}</h4>
                                            <p className={`text-[9px] md:text-[10px] italic font-serif ${selectedType === type.id ? 'text-emerald/60' : 'text-champagne/40'}`}>{type.desc}</p>
                                        </div>
                                        <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all ${selectedType === type.id ? 'bg-emerald text-champagne scale-110' : 'bg-gold/10 text-gold opacity-0 group-hover:opacity-100'}`}>
                                            <ArrowRight size={18} md:size={20} />
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Results Side */}
                        <div className="lg:col-span-7 flex flex-col justify-center">
                            <AnimatePresence mode="wait">
                                {!selectedType ? (
                                    <motion.div
                                        key="empty"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 1.05 }}
                                        className="h-full bg-emerald/10 backdrop-blur-xl border border-white/5 rounded-[60px] flex flex-col items-center justify-center p-20 text-center relative overflow-hidden shadow-depth"
                                    >
                                        {/* Digital Analysis Animation Elements - GOLD & EMERALD */}
                                        <div className="absolute inset-0 pointer-events-none overflow-hidden">
                                            {/* Rotating Scan Ring */}
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-[0.5px] border-gold/10 rounded-full border-dashed"
                                            />
                                            <motion.div
                                                animate={{ rotate: -360 }}
                                                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border-[0.5px] border-emerald/20 rounded-full"
                                            />

                                            {/* Glowing Pulse Orbs */}
                                            <motion.div
                                                animate={{
                                                    scale: [1, 1.5, 1],
                                                    opacity: [0.1, 0.2, 0.1]
                                                }}
                                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                                className="absolute -top-20 -right-20 w-96 h-96 bg-gold rounded-full blur-[120px]"
                                            />
                                            <motion.div
                                                animate={{
                                                    scale: [1, 1.4, 1],
                                                    opacity: [0.05, 0.15, 0.05]
                                                }}
                                                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                                className="absolute -bottom-20 -left-20 w-[450px] h-[450px] bg-emerald rounded-full blur-[140px]"
                                            />
                                        </div>

                                        <div className="relative z-10 px-6">
                                            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-luxury-dark border border-white/10 shadow-depth flex items-center justify-center mb-8 md:mb-10 mx-auto relative group overflow-hidden">
                                                <div className="absolute inset-0 bg-gold/10 animate-pulse" />
                                                <Sparkles size={28} md:size={32} className="text-gold relative z-10" />
                                            </div>
                                            <h3 className="text-3xl md:text-4xl font-serif italic mb-6 text-white tracking-wide">Awaiting Analysis</h3>
                                            <div className="flex items-center justify-center gap-4 mb-4">
                                                <div className="h-[1px] w-8 md:w-12 bg-gold/30" />
                                                <p className="text-gold text-[9px] md:text-[10px] tracking-[0.4em] md:tracking-[0.5em] uppercase font-bold">digital calibration</p>
                                                <div className="h-[1px] w-8 md:w-12 bg-gold/30" />
                                            </div>
                                            <p className="text-champagne/40 text-[9px] md:text-[10px] tracking-[0.2em] md:tracking-[0.3em] uppercase font-medium max-w-xs mx-auto leading-relaxed">Select your skin nature from the left panel to reveal your architectural ritual</p>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="results"
                                        initial={{ opacity: 0, x: 50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -50 }}
                                        className="space-y-10"
                                    >
                                        <div className="flex items-center gap-6 mb-12">
                                            <div className="h-[1px] flex-grow bg-white/10" />
                                            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-gold whitespace-nowrap">Your Recommended Essence Set</span>
                                            <div className="h-[1px] flex-grow bg-white/10" />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                            {recommendations.map((p, idx) => (
                                                <motion.div
                                                    key={p.id}
                                                    initial={{ opacity: 0, y: 30 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: idx * 0.1 }}
                                                    className="bg-emerald/5 border border-white/5 rounded-[40px] p-6 shadow-premium group relative hover:shadow-depth transition-all duration-700"
                                                >
                                                    <div className="aspect-square rounded-[30px] overflow-hidden mb-6 relative">
                                                        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" />
                                                        <div className="absolute inset-0 bg-emerald/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                    </div>
                                                    <h4 className="text-xs font-bold tracking-widest uppercase mb-2 text-white">{p.name}</h4>
                                                    <p className="text-xl font-serif italic mb-6 text-gold">${p.price}</p>
                                                    <button
                                                        onClick={() => addToCart(p)}
                                                        className="w-full py-5 rounded-full bg-white/5 border border-white/10 hover:bg-gold hover:text-emerald hover:border-gold transition-all duration-500 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-widest"
                                                    >
                                                        <ShoppingBag size={14} /> Add to Bag
                                                    </button>
                                                </motion.div>
                                            ))}
                                        </div>

                                        <div className="bg-emerald text-white p-8 md:p-12 rounded-[40px] md:rounded-[50px] shadow-depth flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10 mt-8 md:mt-12 relative overflow-hidden group border border-white/10">
                                            <div className="absolute inset-0 bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-0" />
                                            <div className="relative z-10 text-center md:text-left">
                                                <h5 className="text-2xl md:text-3xl font-serif italic mb-2 group-hover:text-emerald transition-colors font-serif">The Complete Ritual</h5>
                                                <p className="text-[9px] md:text-[10px] tracking-[0.2em] uppercase font-bold text-champagne/40 group-hover:text-emerald/60 transition-colors">Exclusive Atelier Set Experience</p>
                                            </div>
                                            <button className="relative z-10 w-full md:w-auto px-10 md:px-12 py-5 md:py-6 rounded-full bg-white text-emerald shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-4 text-[10px] md:text-[11px] font-bold uppercase tracking-widest">
                                                Acquire All Rituals <ArrowRight size={16} />
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RoutineRecommender;
