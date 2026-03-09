import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, ArrowUp, Sparkles, MapPin, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer className="bg-luxury-dark pt-24 md:pt-40 pb-12 md:pb-20 relative overflow-hidden border-t border-white/5">


            <div className="container relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 lg:gap-32 mb-32">
                    {/* Brand Sanctuary */}
                    <div className="lg:col-span-12 xl:col-span-5 space-y-10 text-center xl:text-left">
                        <Link to="/" className="inline-block group mx-auto xl:ml-0">
                            <h2 className="text-4xl md:text-6xl font-serif tracking-[0.4em] uppercase transition-all duration-1000 group-hover:tracking-[0.6em] gradient-text-luxury inline-block">Lumière</h2>
                            <div className="h-[1px] w-12 bg-gold/40 mt-3 group-hover:w-full transition-all duration-1000" />
                        </Link>

                        <p className="text-lg md:text-xl text-champagne/60 font-serif italic max-w-md leading-relaxed mx-auto xl:ml-0 px-4 md:px-0">
                            "Transforming the daily necessity of skincare into a sacred ritual of self-reverence. Architected in Paris, harvested globally."
                        </p>

                        <div className="space-y-6 md:space-y-8 pt-8 md:pt-10 flex flex-col items-center xl:items-start">
                            <div className="flex items-center gap-6 md:gap-8 group">
                                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/5 flex items-center justify-center text-champagne border border-white/10 group-hover:bg-gold group-hover:text-emerald transition-all duration-700 shadow-glow">
                                    <MapPin size={18} md:size={20} />
                                </div>
                                <span className="text-[10px] md:text-[11px] font-bold tracking-[0.3em] md:tracking-[0.4em] uppercase text-champagne/40 group-hover:text-champagne transition-colors">42 Boulevard of Radiance, Paris</span>
                            </div>
                            <div className="flex items-center gap-6 md:gap-8 group">
                                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/5 flex items-center justify-center text-champagne border border-white/10 group-hover:bg-gold group-hover:text-emerald transition-all duration-700 shadow-glow">
                                    <Mail size={18} md:size={20} />
                                </div>
                                <span className="text-[10px] md:text-[11px] font-bold tracking-[0.3em] md:tracking-[0.4em] uppercase text-champagne/40 group-hover:text-champagne transition-colors">atelier@lumiere.skin</span>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <div className="lg:col-span-12 xl:col-span-7 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-20">
                        <div className="space-y-12">
                            <h4 className="subtitle-sm !text-gold">Atelier</h4>
                            <ul className="space-y-6">
                                {['Collection', 'Our Process', 'Ethos', 'Locations'].map(item => (
                                    <li key={item}>
                                        <Link to="/shop" className="text-base italic font-serif text-champagne/40 hover:text-gold transition-all hover:pl-3">
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-8 md:space-y-12">
                            <h4 className="subtitle-sm !text-gold">Experience</h4>
                            <ul className="space-y-4 md:space-y-6">
                                {['Ritual Finder', 'Club', 'Sustainability', 'Gifting'].map(item => (
                                    <li key={item}>
                                        <Link to="/" className="text-sm md:text-base italic font-serif text-champagne/40 hover:text-gold transition-all hover:pl-3">
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-12 col-span-2 lg:col-span-1">
                            <h4 className="subtitle-sm !text-gold mb-8">Connect</h4>
                            <div className="flex gap-4 md:gap-6 pt-2">
                                {[Instagram, Twitter, Facebook].map((Icon, idx) => (
                                    <a key={idx} href="#" className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/10 flex items-center justify-center text-champagne hover:bg-gold hover:text-emerald hover:border-gold transition-all duration-700 shadow-glow">
                                        <Icon size={18} md:size={20} />
                                    </a>
                                ))}
                            </div>
                            <div className="pt-8 md:pt-10 bg-white/5 p-8 md:p-10 rounded-[30px] md:rounded-[40px] border border-white/10 glow-gold backdrop-blur-sm mt-8">
                                <Sparkles className="text-gold mb-4 animate-pulse" size={20} md:size={24} />
                                <p className="text-[9px] md:text-[11px] font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase leading-relaxed text-champagne">Concierge Available <br /> 24/7 For Members</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Architectural Bar */}
                <div className="pt-12 md:pt-20 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-10">
                    <p className="text-[9px] md:subtitle-sm !text-champagne/20 text-center md:text-left">
                        © 2026 LUMIÈRE SKIN. Engineered by Artisan Ethics.
                    </p>

                    <div className="flex items-center gap-10 md:gap-16">
                        <div className="flex gap-8 md:gap-10 text-[9px] md:text-[10px] font-bold tracking-[0.3em] md:tracking-[0.4em] uppercase text-champagne/30">
                            <a href="#" className="hover:text-gold transition-colors">Privacy</a>
                            <a href="#" className="hover:text-gold transition-colors">Terms</a>
                        </div>
                        <button
                            onClick={scrollToTop}
                            className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gold text-emerald flex items-center justify-center hover:bg-champagne transition-all duration-1000 group shadow-depth glow-gold"
                        >
                            <ArrowUp size={20} md:size={24} className="group-hover:-translate-y-2 transition-transform duration-700" />
                        </button>
                    </div>
                </div>
            </div>
        </footer>

    );
};


export default Footer;
