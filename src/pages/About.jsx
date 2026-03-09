import React from 'react';
import { motion } from 'framer-motion';
import { Award, Leaf, Users, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className="overflow-hidden bg-cream">
            {/* Narrative Hero */}
            <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1590156221122-c748e78f2a24?auto=format&fit=crop&q=80&w=2000"
                        alt=""
                        className="w-full h-full object-cover brightness-[0.6] opacity-30 grayscale-[0.3]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-charcoal/20 via-cream/40 to-cream" />
                </div>

                <div className="container relative z-10 text-center max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="mb-12"
                    >
                        <span className="subtitle-sm mb-6 md:mb-10 block drop-shadow-sm">THE ARCHITECTURE OF BEAUTY</span>
                        <h1 className="text-5xl sm:text-7xl md:text-[11rem] font-serif text-emerald mb-8 md:mb-12 leading-[0.9] italic reveal-text">Beyond <br /><span className="not-italic font-bold gradient-text-luxury">Skincare.</span></h1>
                        <p className="text-lg sm:text-xl md:text-3xl text-slate/70 italic max-w-3xl mx-auto leading-relaxed font-serif px-4">
                            "LUMIÈRE SKIN was born from a singular obsession: to reconcile clinical precision with the ethereal poetry of the botanical world."
                        </p>
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, 20, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="w-[1px] h-32 bg-gold/40 mx-auto mt-24 shadow-glow"
                    />
                </div>
            </section>

            {/* The Origin Story */}
            <section className="section-padding bg-ivory relative border-y border-sand/30">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2 }}
                            className="relative px-6 md:px-0"
                        >
                            <div className="aspect-[3/4] rounded-[60px] md:rounded-[100px] overflow-hidden shadow-depth border-[10px] md:border-[20px] border-white/40 backdrop-blur-sm">
                                <img
                                    src="/images2/Lovies.png"
                                    alt="Founder"
                                    className="w-full h-full object-cover grayscale-[0.1] hover:grayscale-0 transition-all duration-1000"
                                />
                            </div>
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -bottom-6 -right-6 md:-bottom-12 md:-right-12 w-48 h-48 md:w-72 md:h-72 bg-emerald rounded-full flex items-center justify-center p-8 md:p-14 text-white shadow-depth z-20 border border-white/10"
                            >
                                <p className="text-[9px] md:text-[11px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold text-center leading-relaxed text-white">Crafted with clinical devotion since 2018</p>
                            </motion.div>
                        </motion.div>

                        <div className="space-y-8 md:space-y-14 px-4 md:px-0">
                            <span className="subtitle-sm">OUR ORIGIN</span>
                            <h2 className="text-4xl sm:text-6xl md:text-8xl font-serif text-emerald leading-[1.1] italic">A Sanctuary <br /><span className="not-italic font-bold text-gold">for the Senses.</span></h2>
                            <div className="space-y-6 md:space-y-10 text-slate/70 text-lg md:text-xl leading-relaxed font-serif">
                                <p>
                                    We believe that skincare is an act of defiance against the acceleration of modern life. Each formula is a curated edit of the world's most vital botanical essences, calibrated in our atelier to deliver results that are both instantaneous and eternal.
                                </p>
                                <p className="italic text-emerald/80 font-bold border-l-2 border-gold/30 pl-8">
                                    "Our mission is to transform the daily necessity of hygiene into a sacred ritual of self-reverence."
                                </p>
                            </div>
                            <div className="pt-10 grid grid-cols-2 gap-16">
                                <div className="space-y-4 md:space-y-6 group">
                                    <h4 className="text-4xl md:text-6xl font-serif text-emerald group-hover:text-gold transition-colors duration-500">98%</h4>
                                    <p className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold text-slate/40 group-hover:text-slate/60">Botanical Integrity</p>
                                </div>
                                <div className="space-y-4 md:space-y-6 group">
                                    <h4 className="text-4xl md:text-6xl font-serif text-emerald group-hover:text-gold transition-colors duration-500">100%</h4>
                                    <p className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold text-slate/40 group-hover:text-slate/60">Solar Powered Atelier</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="section-padding bg-cream relative">
                <div className="container">
                    <div className="text-center max-w-4xl mx-auto mb-16 md:mb-32 px-4">
                        <span className="subtitle-sm mb-6 md:mb-8 block">PHILOSOPHY</span>
                        <h2 className="text-4xl sm:text-6xl md:text-8xl font-serif text-emerald mb-6 md:mb-10 italic">The Tenets of <span className="not-italic font-bold text-gold">Lumière.</span></h2>
                        <p className="text-slate/60 font-serif italic text-xl md:text-2xl">The architectural pillars that define every molecule we craft.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
                        {[
                            { icon: <Award className="text-gold" size={28} />, title: "Clinical Excellence", desc: "Every formula undergoes rigorous clinical mapping to ensure efficacy without compromising the skin's delicate ecosystem." },
                            { icon: <Leaf className="text-gold" size={28} />, title: "Botanical Honesty", desc: "We source our essences from sustainable micro-climates where the plants energy is at its most potent peak." },
                            { icon: <Sparkles className="text-gold" size={28} />, title: "Sensory Alchemy", desc: "Our products are designed to engage all senses, using aromatic profiles that stabilize the nervous system." },
                        ].map((value, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2, duration: 1 }}
                                className="glass-card p-20 text-center group hover:bg-emerald transition-all duration-700 hover:shadow-depth"
                            >
                                <div className="w-24 h-24 bg-cream rounded-full flex items-center justify-center mx-auto mb-12 group-hover:scale-110 group-hover:bg-gold transition-all duration-700 shadow-premium">{value.icon}</div>
                                <h4 className="text-3xl font-serif text-emerald mb-8 group-hover:text-champagne transition-colors">{value.title}</h4>
                                <p className="text-slate/50 text-base leading-relaxed italic group-hover:text-champagne/60 transition-colors">{value.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Manifesto Call to Action */}
            <section className="py-52 bg-luxury-dark text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]" />
                <div className="container max-w-5xl text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5 }}
                        className="space-y-8 md:space-y-16"
                    >
                        <h2 className="text-5xl sm:text-7xl md:text-[10rem] font-serif text-white leading-none italic">Begin Your <br /><span className="not-italic font-bold gradient-text-luxury">Radiance.</span></h2>
                        <p className="text-champagne/60 text-xl md:text-3xl font-serif italic max-w-3xl mx-auto leading-relaxed px-4">
                            "Experience the convergence of nature and science. Experience LUMIÈRE SKIN."
                        </p>
                        <Link to="/shop" className="btn-primary inline-flex !px-16 md:!px-24 !py-8 md:!py-10 glow-gold md:scale-110">
                            Explore the Collection <ArrowRight size={20} className="ml-4" />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>

    );
};

export default About;
