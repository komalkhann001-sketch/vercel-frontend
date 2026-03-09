import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Auth = ({ type }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const { login, register, user } = useAuth();
    const navigate = useNavigate();
    const isLogin = type === 'login';

    useEffect(() => {
        if (user) {
            navigate('/');
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        let result;
        if (isLogin) {
            result = await login(email, password);
        } else {
            result = await register(name, email, password);
        }

        if (result.success) {
            navigate('/');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center pt-24 md:pt-40 pb-12 md:pb-20 bg-cream relative overflow-hidden px-4 md:px-0">
            {/* Background Motifs */}
            <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-gold/5 rounded-full blur-[150px] z-0" />
            <div className="absolute -bottom-[10%] -right-[10%] w-[40vw] h-[40vw] bg-emerald/5 rounded-full blur-[150px] z-0" />

            <div className="container max-w-7xl relative z-10">
                <div className="glass-card rounded-[40px] md:rounded-[80px] overflow-hidden border-white/40 flex flex-col lg:flex-row min-h-[600px] md:min-h-[800px] shadow-depth">
                    {/* Visual Side */}
                    <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
                        <motion.img
                            initial={{ scale: 1.1 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
                            src={isLogin
                                ? "https://images.unsplash.com/photo-1596462502278-27bfad4595fd?auto=format&fit=crop&q=80&w=1200"
                                : "https://images.unsplash.com/photo-1590156221122-c748e78f2a24?auto=format&fit=crop&q=80&w=1200"
                            }
                            alt="Lumiere visual"
                            className="w-full h-full object-cover grayscale-[0.2]"
                        />
                        <div className="absolute inset-0 bg-emerald/30 backdrop-blur-[2px]" />
                        <div className="absolute inset-0 flex items-center justify-center p-24">
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1.5, delay: 0.5 }}
                                className="bg-white/10 backdrop-blur-3xl p-16 rounded-[60px] border border-white/20 text-center shadow-depth"
                            >
                                <motion.div
                                    animate={{ rotate: [0, 15, -15, 0] }}
                                    transition={{ duration: 5, repeat: Infinity }}
                                    className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mx-auto mb-8 shadow-glow"
                                >
                                    <Sparkles className="text-emerald" size={36} />
                                </motion.div>
                                <h2 className="text-5xl font-serif text-champagne mb-6 italic">
                                    {isLogin ? "Welcome Back" : "Join the Atelier"}
                                </h2>
                                <p className="text-champagne/60 italic max-w-sm mx-auto text-xl leading-relaxed font-serif">
                                    "Your daily ritual of self-care is a promise of future radiance."
                                </p>
                            </motion.div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="w-full lg:w-1/2 p-10 md:p-24 flex flex-col justify-center bg-white/40 backdrop-blur-3xl">
                        <div className="max-w-md mx-auto w-full">
                            <div className="mb-20">
                                <Link to="/" className="subtitle-sm mb-12 block text-gold">LUMIÈRE SKIN</Link>
                                <h1 className="text-4xl md:text-7xl font-serif text-emerald mb-6 italic">
                                    {isLogin ? "Sign In" : "Register"}
                                </h1>
                                <p className="text-lg md:text-xl text-slate/60 font-serif italic leading-relaxed">
                                    {isLogin
                                        ? "Enter your credentials to access your private collection."
                                        : "Become a member of our exclusive skincare sanctuary."
                                    }
                                </p>
                            </div>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-red-500/10 border border-red-500/20 text-red-500 px-6 py-4 rounded-full text-sm italic mb-8"
                                >
                                    {error}
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-10">
                                {!isLogin && (
                                    <div className="space-y-4">
                                        <label className="text-[11px] uppercase tracking-[0.4em] font-bold text-slate/40 px-8">FULL NAME</label>
                                        <div className="relative group/input">
                                            <User className="absolute left-10 top-1/2 -translate-y-1/2 text-gold opacity-50 group-focus-within/input:opacity-100 transition-opacity" size={20} />
                                            <input
                                                type="text"
                                                required
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder="Elena Lumiére"
                                                className="w-full bg-white/40 border border-white/60 rounded-full py-7 pl-20 pr-10 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-base italic text-emerald placeholder:text-slate/20 shadow-premium"
                                            />
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-4">
                                    <label className="text-[11px] uppercase tracking-[0.4em] font-bold text-slate/40 px-8">EMAIL ADDRESS</label>
                                    <div className="relative group/input">
                                        <Mail className="absolute left-10 top-1/2 -translate-y-1/2 text-gold opacity-50 group-focus-within/input:opacity-100 transition-opacity" size={20} />
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="atelier@lumiere.com"
                                            className="w-full bg-white/40 border border-white/60 rounded-full py-7 pl-20 pr-10 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-base italic text-emerald placeholder:text-slate/20 shadow-premium"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex justify-between px-8">
                                        <label className="text-[11px] uppercase tracking-[0.4em] font-bold text-slate/40">PASSWORD</label>
                                        {isLogin && <button type="button" className="text-[10px] uppercase tracking-[0.3em] font-bold text-gold hover:text-emerald transition-colors">Forgot?</button>}
                                    </div>
                                    <div className="relative group/input">
                                        <Lock className="absolute left-10 top-1/2 -translate-y-1/2 text-gold opacity-50 group-focus-within/input:opacity-100 transition-opacity" size={20} />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full bg-white/40 border border-white/60 rounded-full py-7 pl-20 pr-20 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-base text-emerald shadow-premium"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-10 top-1/2 -translate-y-1/2 text-gold opacity-40 hover:opacity-100 transition-opacity px-4 py-2"
                                        >
                                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="btn-primary w-full !py-6 md:!py-8 !text-[10px] md:!text-[11px] scale-105 glow-gold mt-12 md:mt-16"
                                >
                                    {isLogin ? "Enter Atelier" : "Join Club"} <ArrowRight size={20} md:size={22} className="ml-4" />
                                </button>
                            </form>

                            <div className="mt-20 pt-12 border-t border-white/20 text-center">
                                <p className="text-slate/40 text-base italic font-serif">
                                    {isLogin ? "New to our sanctum?" : "Already possess an account?"}
                                    <Link
                                        to={isLogin ? "/signup" : "/login"}
                                        className="ml-6 font-bold text-emerald hover:text-gold uppercase tracking-[0.4em] text-[11px] border-b border-emerald/20 hover:border-gold transition-all duration-500"
                                    >
                                        {isLogin ? "Create Membership" : "Sign In"}
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Auth;
