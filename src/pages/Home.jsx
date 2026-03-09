import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Droplets, Leaf, Shield, Play } from 'lucide-react';
import axios from 'axios';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import RoutineRecommender from '../components/RoutineRecommender';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);

    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
    const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get('/api/products');
                const productsArray = Array.isArray(data) ? data : data.products || [];
                setFeaturedProducts(productsArray.slice(0, 3));
                setLoadingProducts(false);
            } catch (error) {
                console.error('Error fetching featured products:', error);
                setLoadingProducts(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="overflow-x-hidden bg-cream">
            {/* HERITAGE HERO SECTION */}
            <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-charcoal">
                {/* DYNAMIC LUXURY BACKGROUND */}
                <motion.div style={{ y: y1, opacity, scale }} className="absolute inset-x-0 top-0 h-[110%] z-0">

                    {/* 1. Animated Mesh Gradient (Backup & Depth) */}
                    <div className="absolute inset-0 bg-[#0A0C0A]">
                        <motion.div
                            animate={{
                                background: [
                                    'radial-gradient(circle at 20% 20%, #1A2E26 0%, transparent 50%)',
                                    'radial-gradient(circle at 80% 80%, #1A2E26 0%, transparent 50%)',
                                    'radial-gradient(circle at 20% 20%, #1A2E26 0%, transparent 50%)',
                                ]
                            }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 opacity-40"
                        />
                    </div>

                    {/* 2. Hero Video with better visibility */}
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover brightness-[0.5] contrast-[1.15] mix-blend-screen"
                    >
                        <source src="https://player.vimeo.com/external/494252666.sd.mp4?s=bc34fa793444400cf545df9e0483842f1a6f81e6&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
                    </video>

                    {/* 3. Deep Vignette & Texture */}
                    <div className="absolute inset-0 bg-gradient-to-b from-charcoal/90 via-transparent to-charcoal z-10" />
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] opacity-[0.05] z-10" />

                    {/* 4. Luxury Floating Elements (Geometric Skincare UI) */}
                    <div className="absolute inset-0 z-20 pointer-events-none">
                        {/* Golden Ring */}
                        <motion.div
                            animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                            className="absolute top-[10%] left-[5%] w-[200px] h-[200px] md:w-[400px] md:h-[400px] border border-gold/10 rounded-full"
                        />
                        {/* Emerald Glow */}
                        <motion.div
                            animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
                            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute bottom-[20%] right-[10%] w-[150px] h-[150px] md:w-[300px] md:h-[300px] bg-emerald/10 rounded-full blur-[40px] md:blur-[80px]"
                        />
                    </div>

                    {/* 5. Shimmering "Essence" Particles */}
                    {[...Array(30)].map((_, i) => (
                        <motion.div
                            key={`p-${i}`}
                            initial={{
                                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 2000),
                                y: Math.random() * 1000,
                                opacity: 0
                            }}
                            animate={{
                                y: [0, -400],
                                x: [0, (Math.random() - 0.5) * 200],
                                opacity: [0, 0.5, 0]
                            }}
                            transition={{
                                duration: 5 + Math.random() * 15,
                                repeat: Infinity,
                                delay: Math.random() * 10,
                                ease: i % 2 === 0 ? "easeInOut" : "linear"
                            }}
                            className="absolute w-[1.5px] h-[1.5px] bg-gold/40 rounded-full blur-[0.5px] z-30"
                        />
                    ))}
                </motion.div>

                <div className="container relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-5xl mx-auto"
                    >
                        <motion.span
                            initial={{ letterSpacing: "1.2em", opacity: 0 }}
                            animate={{ letterSpacing: "0.8em", opacity: 1 }}
                            transition={{ duration: 2.5 }}
                            className="text-[8px] md:subtitle-sm !text-champagne mb-8 md:mb-12 block drop-shadow-lg tracking-[0.3em] md:!tracking-[0.8em] px-4"
                        >
                            ESTABLISHED IN THE HEART OF PROVENCE
                        </motion.span>
                        <h1 className="text-4xl sm:text-7xl md:text-[8rem] lg:text-[10rem] xl:text-[12rem] leading-[0.9] md:leading-[0.8] mb-8 md:mb-12 tracking-tighter reveal-text">
                            <span className="block italic font-light text-white/95">Pure.</span>
                            <span className="block font-bold gradient-text-luxury">LUMINEUX.</span>
                        </h1>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mt-8 md:mt-20 px-6">
                            <Link to="/shop" className="btn-primary group !py-5 md:!py-8 !px-10 md:!px-24 scale-100 md:scale-110 glow-gold w-full md:w-auto !text-[9px] md:!text-[10px]">
                                Explore the Collection
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Floating Architectural Accents */}
                <div className="absolute bottom-20 left-20 hidden xl:block">
                    <div className="flex items-center gap-8 text-champagne/40">
                        <div className="h-[1px] w-24 bg-champagne/30" />
                        <span className="text-[10px] font-bold tracking-[0.5em] uppercase">Ethically Sourced</span>
                    </div>
                </div>
            </section>

            {/* CURATED PROMISE */}
            <section className="bg-ivory py-24 md:py-40 border-y border-sand/30 relative">
                <div className="container">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-16">
                        {[
                            { icon: <Leaf size={20} md:size={24} />, label: "BIOLOGICAL PURITY", sub: "100% Organic Extracts" },
                            { icon: <Droplets size={20} md:size={24} />, label: "CELLULAR HYDRATION", sub: "Lipid Delivery System" },
                            { icon: <Sparkles size={20} md:size={24} />, label: "ETHEREAL GLOW", sub: "Luminous Molecular Finish" },
                            { icon: <Shield size={20} md:size={24} />, label: "CLINICAL DEVOTION", sub: "Dermatologically Balanced" },
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1, duration: 1 }}
                                viewport={{ once: true }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="text-gold mb-6 md:mb-10 opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all duration-1000 ease-premium">{item.icon}</div>
                                <h4 className="text-[8px] md:subtitle-sm mb-4 md:mb-6 text-emerald font-bold tracking-[0.2em] md:tracking-[0.4em]">{item.label}</h4>
                                <p className="text-[10px] md:text-[12px] text-slate/60 italic font-serif leading-relaxed max-w-[120px] md:max-w-[150px]">{item.sub}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* GALLERY ATELIER */}
            <section className="section-padding bg-cream relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-gold/5 rounded-full blur-[180px] -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-emerald/5 rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2" />

                <div className="container">
                    <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 md:mb-32 gap-10 md:gap-12 text-center md:text-left">
                        <div className="max-w-3xl">
                            <span className="subtitle-sm mb-6 md:mb-8 block">The Collection</span>
                            <h2 className="text-5xl sm:text-6xl md:text-9xl italic leading-[1.1] text-emerald font-serif">Handpicked <br /> <span className="not-italic font-bold gradient-text-luxury">Essences.</span></h2>
                        </div>
                        <Link to="/shop" className="btn-outline !px-8 !py-4 md:!px-12 md:!py-6 w-full md:w-auto">View All Rituals</Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* THE PHILOSOPHY NARRATIVE */}
            <section className="section-padding bg-luxury-dark text-white relative overflow-hidden">


                {/* Decorative Background Elements */}
                <div className="absolute top-1/4 left-10 opacity-20 floating">
                    <Leaf size={80} md:size={140} className="text-gold rotate-45" />
                </div>
                <div className="absolute bottom-1/4 right-20 opacity-20 floating" style={{ animationDelay: '3s' }}>
                    <Sparkles size={60} md:size={120} className="text-champagne" />
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-emerald/10 rounded-full blur-[200px] pointer-events-none" />

                <div className="container relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
                        <div className="order-2 lg:order-1 px-4 md:px-0">
                            <div className="relative group max-w-md mx-auto lg:ml-0">
                                <div className="image-reveal aspect-[4/5] border-[1px] border-white/5 p-4 bg-white/5 backdrop-blur-sm">
                                    <video
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="w-full h-full object-cover rounded-[40px] grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000"
                                    >
                                        <source src="public/videos/60a891182d1288c921aff1f3f64b0f60_720w.mp4" type="video/mp4" />
                                    </video>
                                </div>
                                {/* Floating Badge */}
                                <motion.div
                                    animate={{ y: [0, -15, 0] }}
                                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 w-32 h-32 md:w-44 md:h-44 rounded-full bg-gold p-6 md:p-10 flex flex-col items-center justify-center text-center shadow-depth border border-white/20"
                                >
                                    <Sparkles className="text-emerald mb-2 md:mb-3" size={18} />
                                    <span className="text-[8px] md:text-[9px] font-bold tracking-[0.3em] leading-tight uppercase text-emerald">Small Batch <br /> Integrity</span>
                                </motion.div>
                            </div>
                        </div>

                        <div className="order-1 lg:order-2 px-6 md:px-0 text-center lg:text-left">
                            <div className="max-w-xl mx-auto lg:mx-0">
                                <span className="subtitle-sm mb-6 md:mb-8 block text-champagne">Our Philosophy</span>
                                <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 md:mb-12 italic leading-[1.2] text-white">Skin <br /> <span className="text-stroke font-bold not-italic text-gold">Conscious.</span></h2>
                                <p className="text-base md:text-lg text-white/60 font-serif italic mb-12 md:mb-16 leading-relaxed px-4 md:px-0">
                                    "We treat skincare as a sacred architectural project. Every molecule is placed with intention, ensuring your biology's deepest needs are met with pure, botanical elegance."
                                </p>

                                <div className="grid grid-cols-2 gap-8 md:gap-12">
                                    <div className="flex flex-col items-center lg:items-start space-y-4 md:space-y-6 group">
                                        <div className="w-12 h-12 md:w-16 md:h-16 rounded-[15px] md:rounded-[20px] bg-white/5 flex items-center justify-center text-champagne group-hover:bg-gold group-hover:text-emerald transition-all duration-700 glow-emerald">
                                            <Leaf size={18} md:size={22} />
                                        </div>
                                        <div>
                                            <h5 className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold text-white mb-2">Botanical Honesty</h5>
                                            <p className="text-[10px] md:text-[12px] text-white/40 italic leading-relaxed">No synthetic fillers. Pure vital energy.</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-center lg:items-start space-y-4 md:space-y-6 group">
                                        <div className="w-12 h-12 md:w-16 md:h-16 rounded-[15px] md:rounded-[20px] bg-white/5 flex items-center justify-center text-champagne group-hover:bg-gold group-hover:text-emerald transition-all duration-700 glow-emerald">
                                            <Shield size={18} md:size={22} />
                                        </div>
                                        <div>
                                            <h5 className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold text-white mb-2">Clinical Devotion</h5>
                                            <p className="text-[10px] md:text-[12px] text-white/40 italic leading-relaxed">Molecularly balanced absorption.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* BE-SPOKE RITUALS SECTION */}
            <div className="bg-beige/50 py-20 relative overflow-hidden">

                <RoutineRecommender />
            </div>

            {/* THE ATELIER CLUB */}
            <section className="section-padding bg-ivory relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

                <div className="container">
                    <div className="max-w-5xl mx-auto text-center relative z-10">
                        <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[11rem] font-bold mb-10 md:mb-16 tracking-tighter leading-[0.9] text-emerald">Join the <br /><span className="italic font-normal text-gold">Inner Circle.</span></h2>
                        <p className="text-slate/60 italic text-lg md:text-2xl font-serif mb-12 md:mb-24 max-w-2xl mx-auto px-4">
                            "Subscribe to receive access to seasonal rituals and limited-edition essences from our atelier."
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 md:gap-8 justify-center items-center px-6">
                            <div className="relative w-full sm:w-[450px] group">
                                <input
                                    type="email"
                                    placeholder="YOUR EMAIL ATELIER"
                                    className="bg-cream/80 backdrop-blur-sm px-8 md:px-14 py-6 md:py-10 rounded-full border border-gold/20 w-full text-[9px] md:text-[11px] tracking-[0.3em] md:tracking-[0.5em] uppercase focus:outline-none focus:border-gold transition-all duration-1000 placeholder:opacity-30 text-emerald"
                                />
                                <div className="absolute inset-0 rounded-full border border-gold/40 scale-105 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-1000 pointer-events-none" />
                            </div>
                            <button className="btn-primary w-full sm:w-auto px-12 md:px-20 py-6 md:py-10 glow-emerald shadow-premium">Subscribe</button>
                        </div>
                    </div>
                </div>

                {/* Decorative Bottom Texture */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
            </section>
        </div>


    );
};

export default Home;
