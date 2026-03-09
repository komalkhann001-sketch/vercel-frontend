import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Plus, Sparkles, Star } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const ProductCard = ({ product }) => {
    const { addToCart, toggleWishlist, wishlist } = useShop();
    const isWishlisted = wishlist.some(item => (item._id || item.id) === (product._id || product.id));

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative"
        >
            {/* Image Curation */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[40px] md:rounded-[80px] bg-white/40 backdrop-blur-sm group-hover:shadow-depth transition-all duration-1000 p-3 md:p-5 border border-white/40">
                <div className="w-full h-full overflow-hidden rounded-[30px] md:rounded-[65px] relative shadow-premium group-hover:shadow-none transition-shadow">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-[3.5s] ease-out group-hover:scale-105"
                    />

                    {/* Floating Badge */}
                    <div className="absolute top-6 md:top-10 left-6 md:left-10 floating">
                        <div className="bg-emerald/80 backdrop-blur-xl px-4 md:px-10 py-1.5 md:py-4 rounded-full flex items-center gap-2 md:gap-4 border border-white/10 shadow-depth">
                            <Sparkles size={10} md:size={14} className="text-gold" />
                            <span className="text-[8px] md:text-[10px] font-bold tracking-[0.2em] md:tracking-[0.4em] uppercase text-champagne">Atelier Grade</span>
                        </div>
                    </div>

                    {/* Quick Add Actions */}
                    <div className="absolute inset-x-4 md:inset-x-6 lg:inset-x-12 bottom-6 md:bottom-10 lg:bottom-12 flex gap-3 md:gap-4 lg:translate-y-32 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 transition-all duration-1000 ease-premium">
                        <button
                            onClick={() => addToCart(product)}
                            className="flex-1 bg-emerald text-champagne rounded-full py-4 md:py-5 lg:py-7 flex items-center justify-center gap-3 md:gap-4 shadow-depth hover:bg-gold hover:text-emerald transition-all duration-700 text-[8px] md:text-[10px] lg:text-[11px] uppercase tracking-[0.1em] md:tracking-[0.3em] font-bold relative overflow-hidden group/btn glow-gold whitespace-nowrap"
                        >
                            <ShoppingBag size={14} md:size={16} lg:size={18} />
                            <span>Add to bag</span>
                        </button>
                        <button
                            onClick={() => toggleWishlist(product)}
                            className={`w-10 h-10 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full flex items-center justify-center transition-all duration-1000 border ${isWishlisted ? 'bg-gold border-gold text-emerald shadow-depth scale-110' : 'bg-white/90 backdrop-blur-2xl border-white/50 text-emerald hover:scale-110 hover:border-gold hover:text-gold'}`}
                        >
                            <Heart size={16} md:size={18} lg:size={22} fill={isWishlisted ? "currentColor" : "none"} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Information Architectural Layout */}
            <div className="mt-8 md:mt-14 px-4 md:px-10 text-center">
                <div className="flex items-center justify-center gap-4 md:gap-8 mb-4 md:mb-8 opacity-40">
                    <div className="h-[1px] w-8 md:w-12 bg-emerald/20" />
                    <span className="text-[8px] md:text-[10px] font-bold text-gold uppercase tracking-[0.3em] md:tracking-[0.5em]">{product.category}</span>
                    <div className="h-[1px] w-8 md:w-12 bg-emerald/20" />
                </div>

                <Link to={`/product/${product._id || product.id}`} className="block">
                    <h3 className="text-2xl md:text-5xl font-serif text-emerald mb-2 md:mb-4 hover:text-gold transition-all duration-1000 leading-[1.1] font-light group-hover:italic group-hover:tracking-wider">
                        {product.name}
                    </h3>
                </Link>

                {/* Reviews Section */}
                <div className="flex items-center justify-center gap-2 md:gap-3 mb-4 md:mb-6">
                    <div className="flex items-center gap-0.5 md:gap-1">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={12}
                                className={`${i < Math.floor(product.rating || 5) ? 'text-gold fill-gold' : 'text-gold/20'}`}
                            />
                        ))}
                    </div>
                    <span className="text-[10px] md:text-[12px] font-serif italic text-slate/60">
                        ({product.reviews || 0} reviews)
                    </span>
                </div>

                <div className="flex flex-col items-center gap-2 md:gap-5">
                    <p className="text-xs md:text-base text-slate/40 font-serif italic mb-1 md:mb-3 opacity-60 group-hover:opacity-100 transition-opacity duration-1000">{product.tagline || 'Essential Ritual'}</p>
                    <div className="flex items-baseline gap-2 md:gap-4">
                        <span className="text-[8px] md:text-[11px] text-slate/30 uppercase tracking-[0.3em] md:tracking-[0.5em] font-bold">Essence</span>
                        <p className="text-xl md:text-4xl font-light tracking-tighter text-emerald">Rs. {product.price}</p>
                    </div>
                </div>

                {/* Aesthetic Detail */}
                <div className="mt-14 overflow-hidden h-[1px] w-32 mx-auto bg-gold/20 relative">
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        transition={{ duration: 2, delay: 0.5 }}
                        className="absolute inset-0 bg-gold origin-left"
                    />
                </div>
            </div>
        </motion.div>

    );
};


export default ProductCard;
