import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, MessageSquare, ArrowRight, ShieldCheck, Sparkles, ChevronDown } from 'lucide-react';

const Contact = () => {
    return (
        <div className="pt-24 md:pt-40 pb-20 md:pb-40 bg-cream min-h-screen relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-[10%] right-[10%] w-[50vw] h-[50vw] bg-gold/5 rounded-full blur-[150px] z-0" />
            <div className="absolute bottom-[10%] left-[10%] w-[40vw] h-[40vw] bg-emerald/5 rounded-full blur-[120px] z-0" />

            <div className="container relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-16 md:mb-32 px-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="mb-8"
                    >
                        <span className="subtitle-sm mb-6 md:mb-10 block drop-shadow-sm">ATELIER CORRESPONDENCE</span>
                        <h1 className="text-5xl sm:text-7xl md:text-9xl font-serif text-emerald mb-8 md:mb-12 italic reveal-text">Inquiry <span className="not-italic font-bold gradient-text-luxury">Sanctuary.</span></h1>
                        <p className="text-lg md:text-2xl text-slate/60 italic max-w-2xl mx-auto leading-relaxed font-serif">
                            "Whether seeking a bespoke ritual consultation or a brand partnership, our concierge is here to assist with clinical devotion."
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
                    {/* Inquiry Form */}
                    <div className="lg:col-span-12 xl:col-span-8">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2 }}
                            className="glass-card p-8 md:p-12 lg:p-24 border-white/40"
                        >
                            <form className="space-y-14">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
                                    <div className="space-y-4 md:space-y-6">
                                        <label className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] font-bold text-slate/40 px-6 md:px-8">FULL NAME</label>
                                        <input type="text" placeholder="Elena Lumiére" className="w-full bg-white/40 backdrop-blur-3xl border border-white/60 rounded-full py-8 md:py-10 px-10 md:px-14 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-sm md:text-base italic text-emerald placeholder:text-slate/20" />
                                    </div>
                                    <div className="space-y-4 md:space-y-6">
                                        <label className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] font-bold text-slate/40 px-6 md:px-8">EMAIL ADDRESS</label>
                                        <input type="email" placeholder="con@lumierehaus.com" className="w-full bg-white/40 backdrop-blur-3xl border border-white/60 rounded-full py-8 md:py-10 px-10 md:px-14 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-sm md:text-base italic text-emerald placeholder:text-slate/20" />
                                    </div>
                                    <div className="md:col-span-2 space-y-4 md:space-y-6">
                                        <label className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] font-bold text-slate/40 px-6 md:px-8">INQUIRY TYPE</label>
                                        <div className="relative group">
                                            <select className="w-full bg-white/40 backdrop-blur-3xl border border-white/60 rounded-full py-8 md:py-10 px-10 md:px-14 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-sm md:text-base italic text-emerald appearance-none cursor-pointer">
                                                <option>Bespoke Ritual Consultation</option>
                                                <option>Order Assistance</option>
                                                <option>Press & Partnerships</option>
                                                <option>Other Inquiries</option>
                                            </select>
                                            <ChevronDown className="absolute right-8 md:right-10 top-1/2 -translate-y-1/2 text-gold opacity-50 group-hover:opacity-100 transition-opacity" size={18} />
                                        </div>
                                    </div>
                                    <div className="md:col-span-2 space-y-4 md:space-y-6">
                                        <label className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] font-bold text-slate/40 px-6 md:px-8">MESSAGE</label>
                                        <textarea rows="6" placeholder="How may we assist in your skincare journey?" className="w-full bg-white/40 backdrop-blur-3xl border border-white/60 rounded-[30px] md:rounded-[45px] py-10 md:py-12 px-10 md:px-14 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-sm md:text-base italic text-emerald resize-none placeholder:text-slate/20"></textarea>
                                    </div>
                                </div>

                                <div className="flex flex-col md:flex-row items-center justify-between gap-12 pt-12 border-t border-white/20">
                                    <div className="flex items-center gap-6 text-gold">
                                        <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center text-gold">
                                            <ShieldCheck size={20} />
                                        </div>
                                        <span className="text-[10px] uppercase tracking-widest font-bold text-gold opacity-60">Privacy Encrypted</span>
                                    </div>
                                    <button type="submit" className="btn-primary w-full md:w-auto px-24 py-10 glow-gold scale-105">
                                        Submit Inquiry <ArrowRight size={20} className="ml-4" />
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>

                    {/* Contact Details Side */}
                    <div className="lg:col-span-12 xl:col-span-4 space-y-16">
                        {[
                            { icon: <MapPin />, title: "The Atelier", detail: "Boulevard of Botanics, 42 Paris, France" },
                            { icon: <Mail />, title: "Correspondence", detail: "concierge@lumierehaus.com" },
                            { icon: <Phone />, title: "Direct Line", detail: "+33 (0) 1 42 68 50 00" },
                            { icon: <Clock />, title: "Concierge Hours", detail: "Mon - Fri: 09:00 - 18:00 (GMT+1)" },
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 40 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.15, duration: 1 }}
                                className="glass-card p-6 md:p-10 flex flex-col sm:flex-row items-center gap-6 sm:gap-10 group hover:bg-emerald transition-all duration-700 hover:shadow-depth border-white/40"
                            >
                                <div className="w-16 h-16 md:w-20 md:h-20 bg-cream rounded-[25px] md:rounded-3xl flex items-center justify-center text-gold border border-white shadow-premium group-hover:scale-110 group-hover:bg-gold group-hover:text-emerald transition-all duration-700">
                                    {item.icon}
                                </div>
                                <div className="space-y-2 text-center sm:text-left">
                                    <h4 className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold text-slate/40 group-hover:text-champagne/60 transition-colors">{item.title}</h4>
                                    <p className="font-serif text-xl md:text-2xl text-emerald group-hover:text-champagne transition-colors">{item.detail}</p>
                                </div>
                            </motion.div>
                        ))}

                        <div className="bg-luxury-dark text-white p-8 md:p-14 rounded-[40px] md:rounded-[70px] relative overflow-hidden group border border-white/5 shadow-depth">
                            <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]" />
                            <div className="absolute top-0 right-0 p-8 md:p-12 opacity-5 group-hover:opacity-10 transition-opacity"><MessageSquare size={120} md:size={160} /></div>
                            <div className="relative z-10 text-center sm:text-left">
                                <motion.div
                                    animate={{ rotate: [0, 15, -15, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-white/5 flex items-center justify-center text-gold mb-8 md:mb-12 shadow-glow mx-auto sm:ml-0"
                                >
                                    <Sparkles size={24} md:size={32} />
                                </motion.div>
                                <h4 className="text-3xl md:text-4xl font-serif mb-4 md:mb-6 italic">Urgent Consultation?</h4>
                                <p className="text-champagne/40 text-sm md:text-base leading-relaxed mb-10 md:mb-12 italic px-4 sm:px-0">"Our emergency ritual concierge is available 24/7 for established members."</p>
                                <button className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] md:tracking-[0.5em] font-bold text-gold border-b border-gold/40 pb-4 hover:text-white hover:border-white transition-all duration-700">Direct Message Concierge</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Contact;
