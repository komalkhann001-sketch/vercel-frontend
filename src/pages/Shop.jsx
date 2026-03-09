import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, ChevronDown, Loader2 } from 'lucide-react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeType, setActiveType] = useState('all');
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const { data } = await axios.get('/api/products');
                // Handle both array (old) and object (new paginated) responses
                if (Array.isArray(data)) {
                    setProducts(data);
                } else if (data.products) {
                    setProducts(data.products);
                }
                setLoading(false);
            } catch (err) {
                setError(err.response?.data?.message || err.message);
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const skinTypes = ['all', 'dry', 'oily', 'sensitive', 'acne-prone'];
    const categories = ['all', 'Serums', 'Cleansers', 'Moisturizers', 'Toners', 'Eye Care', 'Masks'];

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesType = activeType === 'all' || (product.skinType && product.skinType.includes(activeType));
            const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.category.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesType && matchesCategory && matchesSearch;
        });
    }, [activeType, activeCategory, searchQuery, products]);

    return (
        <div className="pt-24 md:pt-40 pb-20 md:pb-32 bg-cream min-h-screen px-4 md:px-0">
            <div className="container overflow-hidden">
                {/* Header */}
                <div className="text-center mb-32 max-w-5xl mx-auto pt-16">
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="subtitle-sm mb-10 text-gold drop-shadow-sm"
                    >
                        THE LUMIÈRE ATELIER COLLECTION
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="text-5xl sm:text-7xl md:text-9xl lg:text-[11rem] font-serif font-light mb-10 md:mb-16 italic leading-[0.9] text-emerald"
                    >
                        Handpicked <br /> <span className="not-italic font-bold tracking-tighter gradient-text-luxury">Esoteric.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-lg md:text-2xl lg:text-3xl font-serif text-slate/60 italic leading-relaxed max-w-3xl mx-auto px-4"
                    >
                        "A meticulously curated gallery of botanical rituals, designed to honor the unique narrative of your skin."
                    </motion.p>
                </div>

                {/* Filter Sanctuary */}
                <div className="glass-card p-8 md:p-12 lg:p-20 mb-16 md:mb-32 relative overflow-hidden group border-white/40">
                    <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                    <div className="relative z-10 flex flex-col xl:flex-row justify-between items-start xl:items-end gap-12 md:gap-20">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 w-full xl:w-auto">
                            {/* Skin Type Filter */}
                            <div className="space-y-10">
                                <span className="subtitle-sm !text-[9px] opacity-40 px-2 shrink-0">Skin Concern</span>
                                <div className="flex flex-wrap gap-5">
                                    {skinTypes.map(type => (
                                        <button
                                            key={type}
                                            onClick={() => setActiveType(type)}
                                            className={`px-10 py-4 rounded-pill text-[10px] uppercase tracking-[0.4em] font-bold transition-all duration-700 border ${activeType === type ? 'bg-emerald text-champagne border-emerald shadow-depth -translate-y-1 glow-gold' : 'bg-white/40 text-slate/40 border-white hover:border-gold hover:text-gold'}`}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Category Filter */}
                            <div className="space-y-10">
                                <span className="subtitle-sm !text-[9px] opacity-40 px-2 shrink-0">The Ritual Type</span>
                                <div className="flex flex-wrap gap-5">
                                    {categories.map(cat => (
                                        <button
                                            key={cat}
                                            onClick={() => setActiveCategory(cat)}
                                            className={`px-10 py-4 rounded-pill text-[10px] uppercase tracking-[0.4em] font-bold transition-all duration-700 border ${activeCategory === cat ? 'bg-emerald text-champagne border-emerald shadow-depth -translate-y-1 glow-gold' : 'bg-white/40 text-slate/40 border-white hover:border-gold hover:text-gold'}`}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="relative w-full xl:w-[450px] group/search">
                            <Search className="absolute left-10 top-1/2 -translate-y-1/2 text-gold opacity-40 group-focus-within/search:opacity-100 transition-opacity" size={18} />
                            <input
                                type="text"
                                placeholder="Find a ritual..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/40 backdrop-blur-3xl border border-white/50 rounded-pill py-8 pl-20 pr-12 outline-none text-[11px] tracking-widest font-bold uppercase focus:ring-1 focus:ring-gold/30 transition-all placeholder:text-slate/30 placeholder:italic placeholder:font-normal placeholder:capitalize text-emerald"
                            />
                        </div>
                    </div>
                </div>

                {/* Results Info */}
                <div className="mb-12 md:mb-24 flex flex-col sm:flex-row justify-between items-center px-4 md:px-10 gap-6">
                    <div className="flex items-center gap-4 md:gap-8">
                        <div className="h-[1px] w-12 md:w-16 bg-gold/30" />
                        <p className="subtitle-sm !text-[10px] !text-emerald/60">
                            {filteredProducts.length} RITUALS ARCHITECTED
                        </p>
                    </div>
                    <div className="flex items-center gap-6 cursor-pointer hover:text-emerald transition-all group">
                        <span className="subtitle-sm !text-[10px] !text-slate/40 group-hover:text-emerald transition-colors">Sort by Relevance</span>
                        <ChevronDown size={16} className="text-slate/30 group-hover:text-emerald transition-colors" />
                    </div>
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-64 gap-8">
                        <Loader2 className="text-gold animate-spin" size={48} />
                        <p className="text-xl font-serif text-slate/40 italic">Curating your collection...</p>
                    </div>
                ) : error ? (
                    <div className="py-64 text-center">
                        <h3 className="text-4xl font-serif text-red-500/60 italic mb-8">Unable to reveal our sanctuary.</h3>
                        <p className="text-slate/40 mb-12 italic">{error}</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-12 md:gap-x-20 gap-y-16 md:gap-y-40">
                        <AnimatePresence mode='popLayout'>
                            {filteredProducts.map(product => (
                                <ProductCard key={product._id || product.id} product={product} />
                            ))}
                        </AnimatePresence>
                    </div>
                )}

                {!loading && filteredProducts.length === 0 && !error && (
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="py-64 text-center"
                    >
                        <h3 className="text-6xl font-serif text-slate/30 italic mb-16">No rituals found in this atelier view.</h3>
                        <button
                            onClick={() => { setActiveType('all'); setActiveCategory('all'); setSearchQuery(''); }}
                            className="btn-primary !px-20 scale-110"
                        >
                            Reset Atelier Search
                        </button>
                    </motion.div>
                )}
            </div>
        </div>

    );
};

export default Shop;
