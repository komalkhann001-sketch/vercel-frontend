import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Heart, ShieldCheck, Leaf, Sparkles, ArrowLeft, ArrowRight, Share2, Star, Loader2 } from 'lucide-react';
import axios from 'axios';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart, toggleWishlist, wishlist } = useShop();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');
    const [relatedProducts, setRelatedProducts] = useState([]);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const { data } = await axios.get(`/api/products/${id}`);
                setProduct(data);

                // Fetch related products (using category)
                const { data: response } = await axios.get('/api/products');
                const productsArray = Array.isArray(response) ? response : response.products || [];
                const related = productsArray.filter(p => p.category === data.category && (p._id || p.id) !== (data._id || data.id)).slice(0, 3);
                setRelatedProducts(related);

                setLoading(false);
            } catch (err) {
                setError(err.response?.data?.message || err.message);
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const isWishlisted = wishlist.some(item => (item._id || item.id) === (product?._id || product?.id));
    const reviewsRef = React.useRef(null);

    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [reviewLoading, setReviewLoading] = useState(false);
    const [reviewError, setReviewError] = useState(null);

    const submitReviewHandler = async (e) => {
        e.preventDefault();
        setReviewLoading(true);
        try {
            await axios.post(`/api/products/${id}/reviews`, { rating, comment });
            setReviewLoading(false);
            setComment('');
            // Refetch product to show new review
            const { data } = await axios.get(`/api/products/${id}`);
            setProduct(data);
        } catch (err) {
            setReviewError(err.response?.data?.message || err.message);
            setReviewLoading(false);
        }
    };

    const scrollToReviews = () => {
        reviewsRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-64 gap-8 bg-cream min-h-screen">
                <Loader2 className="text-gold animate-spin" size={64} />
                <p className="text-2xl font-serif text-slate/40 italic">Revealing your ritual...</p>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="pt-40 pb-20 text-center container min-h-screen flex flex-col items-center justify-center bg-cream">
                <h2 className="text-4xl font-serif text-charcoal mb-8">
                    {error ? "Sanctuary Error" : "Ritual Not Found"}
                </h2>
                {error && <p className="text-slate/40 mb-12 italic">{error}</p>}
                <Link to="/shop" className="text-gold font-bold uppercase tracking-[0.3em] text-xs border-b border-gold pb-2 hover:text-emerald hover:border-emerald transition-all">Back to Collection</Link>
            </div>
        );
    }

    const tabs = [
        { id: 'description', label: 'THE RITUAL', content: product.description },
        { id: 'ingredients', label: 'ESSENCES', content: product.ingredients ? product.ingredients.join(', ') : '' },
        { id: 'usage', label: 'APPLICATION', content: product.usage || '' }
    ];

    return (
        <div className="pt-24 md:pt-40 pb-12 md:pb-20 bg-cream min-h-screen relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-[10%] right-[10%] w-[50vw] h-[50vw] bg-gold/5 rounded-full blur-[150px] z-0" />
            <div className="absolute bottom-[10%] left-[10%] w-[40vw] h-[40vw] bg-emerald/5 rounded-full blur-[120px] z-0" />

            <div className="container relative z-10">
                {/* Navigation Breadcrumb */}
                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex justify-between items-center mb-16 px-6"
                >
                    <Link to="/shop" className="group flex items-center gap-4 text-[11px] uppercase tracking-[0.5em] text-slate/40 hover:text-gold transition-all duration-500 font-bold">
                        <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" /> Back to Collection
                    </Link>
                    <div className="flex gap-6">
                        <button className="w-14 h-14 bg-white/40 backdrop-blur-3xl rounded-full hover:bg-gold hover:text-emerald transition-all duration-700 shadow-premium flex items-center justify-center border border-white/40"><Share2 size={18} className="text-emerald group-hover:text-emerald" /></button>
                        <button onClick={() => toggleWishlist(product)} className={`w-14 h-14 rounded-full shadow-premium transition-all duration-1000 flex items-center justify-center border ${isWishlisted ? 'bg-gold border-gold text-emerald scale-110' : 'bg-white/40 backdrop-blur-3xl border-white/40 text-emerald hover:bg-gold hover:text-emerald'}`}>
                            <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
                        </button>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-40 mb-40 px-6">
                    {/* Visual Presentation */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5 }}
                        className="space-y-12"
                    >
                        <div className="aspect-[4/5] rounded-[50px] md:rounded-[90px] overflow-hidden bg-white/40 backdrop-blur-sm shadow-depth relative p-4 md:p-8 border border-white/40 group">
                            <div className="w-full h-full overflow-hidden rounded-[40px] md:rounded-[65px] relative shadow-premium">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-[4s] ease-out group-hover:scale-105" />
                                <div className="absolute top-6 md:top-12 left-6 md:left-12 floating">
                                    <div className="bg-emerald/80 backdrop-blur-3xl px-6 md:px-10 py-3 md:py-4 rounded-full flex items-center gap-3 md:gap-4 border border-white/20 shadow-depth">
                                        <Sparkles className="text-gold" size={12} md:size={14} />
                                        <p className="text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold text-champagne">Highly Calibrated</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-8">
                            {[product.image, product.image, product.image].map((img, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -10, scale: 1.05 }}
                                    transition={{ duration: 0.7 }}
                                    className="aspect-square rounded-[40px] overflow-hidden bg-white/40 backdrop-blur-3xl shadow-premium border border-white/40 cursor-pointer p-3 group"
                                >
                                    <img src={img} alt="" className="w-full h-full object-cover rounded-[30px] opacity-60 group-hover:opacity-100 transition-opacity duration-1000" />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Curation Details */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.3 }}
                        className="flex flex-col justify-center"
                    >
                        <div className="mb-16">
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="subtitle-sm mb-10 block drop-shadow-sm text-gold"
                            >
                                {product.category} — {product.tagline}
                            </motion.span>
                            <h1 className="text-5xl sm:text-7xl md:text-9xl font-serif text-emerald mb-6 md:mb-8 leading-tight italic reveal-text">{product.name}</h1>
                            <div className="flex flex-wrap items-center gap-6 md:gap-10">
                                <p className="text-4xl md:text-5xl font-light text-emerald tracking-tighter">Rs. {product.price}</p>
                                <div className="h-8 md:h-10 w-[1px] bg-emerald/10 hidden sm:block" />
                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={16}
                                            className={`${i < Math.floor(product.rating || 5) ? 'text-gold fill-gold' : 'text-gold/20'}`}
                                        />
                                    ))}
                                </div>
                                <span
                                    onClick={scrollToReviews}
                                    className="text-[9px] md:text-[11px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-slate/30 font-bold ml-2 cursor-pointer hover:text-gold transition-colors"
                                >
                                    {product.numReviews || 0} REVIEWS
                                </span>
                            </div>
                        </div>

                        <p className="text-slate/60 text-xl leading-relaxed mb-20 italic font-serif">
                            "{product.description || "An orchestral composition of botanical brilliance, designed to transform your skin's texture into liquid silk."}"
                        </p>

                        <div className="space-y-20">
                            {/* Interaction Layer */}
                            <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-10 bg-white/40 backdrop-blur-3xl p-4 md:p-5 rounded-[30px] sm:rounded-full shadow-depth border border-white/60 w-full sm:w-fit sm:min-w-[400px]">
                                <div className="flex items-center gap-8 md:gap-10 px-6 md:px-8 py-3 md:py-4 bg-white/20 rounded-full sm:bg-transparent">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-emerald/40 hover:text-gold transition-colors hover:scale-125 duration-500"><Minus size={20} md:size={22} /></button>
                                    <span className="font-light text-xl md:text-2xl min-w-8 text-center text-emerald">{quantity}</span>
                                    <button onClick={() => setQuantity(quantity + 1)} className="text-emerald/40 hover:text-gold transition-colors hover:scale-125 duration-500"><Plus size={20} md:size={22} /></button>
                                </div>
                                <div className="hidden sm:block h-10 md:h-12 w-[1px] bg-emerald/10" />
                                <button
                                    onClick={() => addToCart(product, quantity)}
                                    className="w-full sm:flex-1 bg-emerald text-champagne py-5 md:py-7 px-10 md:px-16 rounded-full flex items-center justify-center gap-4 md:gap-6 hover:bg-gold hover:text-emerald transition-all duration-700 uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold text-[10px] md:text-[12px] shadow-depth glow-gold scale-105"
                                >
                                    <ShoppingBag size={20} md:size={22} /> Add to Bag
                                </button>
                            </div>

                            {/* Technical Tabs */}
                            <div className="space-y-12">
                                <div className="flex gap-16 border-b border-white/20 pb-6 overflow-x-auto no-scrollbar">
                                    {tabs.map(tab => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`text-[11px] uppercase tracking-[0.5em] font-bold transition-all duration-700 relative whitespace-nowrap ${activeTab === tab.id ? 'text-emerald' : 'text-slate/20 hover:text-slate/40'}`}
                                        >
                                            {tab.label}
                                            {activeTab === tab.id && <motion.div layoutId="tabUnderline" className="absolute -bottom-[26px] left-0 right-0 h-[2px] bg-gold shadow-glow" />}
                                        </button>
                                    ))}
                                </div>
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeTab}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.7 }}
                                        className="text-slate/60 text-lg leading-relaxed italic font-serif"
                                    >
                                        {tabs.find(t => t.id === activeTab).content}
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            {/* Pillars */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-12 border-y border-white/20">
                                <div className="flex items-center gap-6 group">
                                    <div className="w-16 h-16 bg-white/40 backdrop-blur-3xl rounded-[20px] flex items-center justify-center text-gold shadow-premium border border-white/40 group-hover:bg-emerald group-hover:text-gold transition-all duration-700"><Leaf size={24} /></div>
                                    <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-slate/40 group-hover:text-emerald transition-colors">100% PURE</span>
                                </div>
                                <div className="flex items-center gap-6 group">
                                    <div className="w-16 h-16 bg-white/40 backdrop-blur-3xl rounded-[20px] flex items-center justify-center text-gold shadow-premium border border-white/40 group-hover:bg-emerald group-hover:text-gold transition-all duration-700"><ShieldCheck size={24} /></div>
                                    <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-slate/40 group-hover:text-emerald transition-colors">CLINICAL</span>
                                </div>
                                <div className="flex items-center gap-6 group">
                                    <div className="w-16 h-16 bg-white/40 backdrop-blur-3xl rounded-[20px] flex items-center justify-center text-gold shadow-premium border border-white/40 group-hover:bg-emerald group-hover:text-gold transition-all duration-700"><Sparkles size={24} /></div>
                                    <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-slate/40 group-hover:text-emerald transition-colors">ETHEREAL</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Customer Testimonials Section */}
                <section ref={reviewsRef} className="mt-40 pt-20 border-t border-white/20">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 px-6">
                        <div className="max-w-xl">
                            <span className="subtitle-sm mb-6 block text-gold uppercase tracking-[0.4em]">Testimonials</span>
                            <h2 className="text-4xl md:text-6xl font-serif italic text-emerald">Customer <span className="not-italic font-bold">Experiences.</span></h2>
                        </div>
                        <div className="flex items-center gap-4 bg-white/40 backdrop-blur-3xl px-8 py-4 rounded-full border border-white/60 shadow-premium">
                            <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => <Star key={i} size={14} className="text-gold fill-gold" />)}
                            </div>
                            <span className="text-[12px] font-bold text-emerald tracking-[0.2em]">{Number(product.rating || 0).toFixed(1)} / 5.0</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 px-6">
                        {/* Review Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="lg:col-span-1 bg-white/30 backdrop-blur-xl p-10 rounded-[40px] border border-white/40 shadow-premium"
                        >
                            <h3 className="text-2xl font-serif text-emerald mb-8 italic">Share Your Ritual</h3>
                            {reviewError && <p className="text-red-500 mb-4 italic text-sm">{reviewError}</p>}
                            <form onSubmit={submitReviewHandler} className="space-y-8">
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate/40 px-4">Rating</label>
                                    <div className="flex gap-4 px-4">
                                        {[1, 2, 3, 4, 5].map(num => (
                                            <button
                                                key={num}
                                                type="button"
                                                onClick={() => setRating(num)}
                                                className={`transition-all duration-300 ${rating >= num ? 'text-gold' : 'text-slate/20'}`}
                                            >
                                                <Star size={24} fill={rating >= num ? "currentColor" : "none"} />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate/40 px-4">Reflections</label>
                                    <textarea
                                        required
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        placeholder="Tell us about your experience..."
                                        className="w-full bg-white/40 border border-white/60 rounded-[30px] py-6 px-8 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-base italic text-emerald min-h-[150px] shadow-inner"
                                    />
                                </div>
                                <button
                                    disabled={reviewLoading}
                                    type="submit"
                                    className="btn-primary w-full !py-6 !text-[11px] glow-gold flex items-center justify-center gap-4"
                                >
                                    {reviewLoading ? <Loader2 className="animate-spin" /> : <><Sparkles size={16} /> Post Reflection</>}
                                </button>
                            </form>
                        </motion.div>

                        {/* Reviews List */}
                        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-12">
                            {product.reviews && product.reviews.length > 0 ? (
                                product.reviews.map((review, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.8, delay: idx * 0.1 }}
                                        className="bg-white/30 backdrop-blur-xl p-10 rounded-[40px] border border-white/40 shadow-premium group hover:bg-emerald transition-all duration-700"
                                    >
                                        <div className="flex justify-between items-start mb-8">
                                            <div>
                                                <h4 className="text-emerald group-hover:text-gold font-serif text-xl mb-1">{review.name}</h4>
                                                <p className="text-[10px] text-slate/40 group-hover:text-champagne/60 uppercase tracking-widest font-bold">
                                                    {new Date(review.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div className="flex gap-0.5">
                                                {[...Array(review.rating)].map((_, i) => <Star key={i} size={10} className="text-gold fill-gold" />)}
                                            </div>
                                        </div>
                                        <p className="text-slate/60 group-hover:text-champagne/80 italic font-serif leading-relaxed text-lg">"{review.comment}"</p>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="col-span-full py-20 text-center">
                                    <p className="text-2xl font-serif text-slate/30 italic">Be the first to share your narrative.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
                {/* Suggestion Section */}
                {relatedProducts.length > 0 && (
                    <section className="section-padding border-t border-white/20 relative">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12 px-6">
                            <div className="max-w-xl">
                                <span className="subtitle-sm mb-6 md:mb-8 block text-gold">COMPLETE THE RITUAL</span>
                                <h2 className="text-4xl sm:text-6xl md:text-8xl font-serif italic leading-[1.1] text-emerald font-serif">Synergistic <br /> <span className="not-italic font-bold gradient-text-luxury">Pairings.</span></h2>
                            </div>
                            <Link to="/shop" className="group text-[11px] font-bold uppercase tracking-[0.4em] text-slate/30 hover:text-emerald transition-all duration-700 flex items-center gap-4">
                                Explore More <ArrowRight size={16} className="group-hover:translate-x-3 transition-transform duration-700" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 px-6">
                            {relatedProducts.map(p => (
                                <ProductCard key={p._id || p.id} product={p} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>

    );
};

export default ProductDetail;
