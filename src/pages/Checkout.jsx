import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, CreditCard, Truck, CheckCircle2, ChevronRight, ArrowLeft, ArrowRight, Sparkles, ShoppingBag, Loader2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
    const { cart, cartTotal, clearCart, createOrder } = useShop();
    const { user } = useAuth();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    // Form states
    const [shippingData, setShippingData] = useState({
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        postalCode: '',
        country: 'Pakistan'
    });

    useEffect(() => {
        if (!user && step !== 4) {
            navigate('/login?redirect=checkout');
        }
    }, [user, navigate, step]);

    const handleNext = () => setStep(step + 1);

    const handlePlaceOrder = async () => {
        try {
            setLoading(true);
            setError(null);

            const orderItems = cart.map(item => ({
                name: item.name,
                qty: item.quantity,
                image: item.image,
                price: item.price,
                product: item._id || item.id
            }));

            await createOrder({
                orderItems,
                shippingAddress: {
                    address: shippingData.address,
                    city: shippingData.city,
                    postalCode: shippingData.postalCode,
                    country: shippingData.country
                },
                paymentMethod: 'Credit Card', // Static for now as per UI
                itemsPrice: cartTotal,
                shippingPrice: 0,
                taxPrice: 0,
                totalPrice: cartTotal
            });

            setStep(4);
            clearCart();
            setLoading(false);
        } catch (err) {
            setError(err);
            setLoading(false);
        }
    };

    if (cart.length === 0 && step !== 4) {
        return (
            <div className="pt-24 md:pt-40 pb-20 bg-cream min-h-screen text-center container flex flex-col items-center justify-center px-6">
                <ShoppingBag size={48} md:size={64} className="text-gray-200 mb-8 md:mb-10" />
                <h2 className="text-3xl md:text-4xl font-serif text-charcoal mb-6 md:mb-8">The Collection is Pure</h2>
                <Link to="/shop" className="text-olive font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs border-b border-olive pb-2">Back to Collection</Link>
            </div>
        );
    }

    const steps = [
        { id: 1, label: 'Delivery Sanctuary', icon: <Truck size={18} /> },
        { id: 2, label: 'Payment Method', icon: <CreditCard size={18} /> },
        { id: 3, label: 'Final Reflection', icon: <ShieldCheck size={18} /> }
    ];

    if (step === 4) {
        return (
            <div className="pt-24 md:pt-40 pb-20 bg-cream min-h-screen flex items-center relative overflow-hidden">
                {/* Background Ambience */}
                <div className="absolute top-0 left-0 w-full h-full bg-liquid-light opacity-50" />
                <div className="absolute top-[10%] right-[10%] w-[50vw] h-[50vw] bg-gold/5 rounded-full blur-[150px] z-0" />

                <div className="container max-w-4xl text-center relative z-10 px-6">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0, rotate: -15 }}
                        animate={{ scale: 1, opacity: 1, rotate: 0 }}
                        transition={{ duration: 1.5, type: "spring" }}
                        className="w-40 h-40 bg-white/40 backdrop-blur-3xl rounded-[40px] flex items-center justify-center mx-auto mb-16 shadow-depth border border-white/60 relative group"
                    >
                        <CheckCircle2 size={64} className="text-gold glow-gold" />
                        <motion.div
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute -top-6 -right-6 text-emerald"
                        >
                            <Sparkles size={40} />
                        </motion.div>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl sm:text-7xl md:text-9xl font-serif text-emerald mb-8 md:mb-10 italic reveal-text"
                    >
                        Radiance Awaits.
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="text-lg md:text-2xl text-slate/60 italic leading-relaxed mb-16 md:mb-20 max-w-2xl mx-auto font-serif"
                    >
                        "Your rituals are being prepared in our atelier. A confirmation of your skincare sanctuary journey has been dispatched."
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 }}
                    >
                        <Link to="/" className="btn-primary px-16 py-8 scale-110 glow-gold">
                            Return to Atelier
                        </Link>
                    </motion.div>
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
                {/* Visual Progress Bar */}
                <div className="max-w-4xl mx-auto mb-16 md:mb-32">
                    <div className="flex justify-between items-center relative">
                        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-emerald/10 z-0" />
                        {steps.map((s, idx) => (
                            <div key={s.id} className="relative z-10 flex flex-col items-center gap-4 md:gap-6">
                                <motion.div
                                    initial={false}
                                    animate={{
                                        backgroundColor: step >= s.id ? "#1B3C35" : "#FFFFFF",
                                        borderColor: step >= s.id ? "#D4AF37" : "rgba(255,255,255,0.4)",
                                        color: step >= s.id ? "#F5F5DC" : "#1B3C35"
                                    }}
                                    className={`w-12 h-12 md:w-16 md:h-16 rounded-[15px] md:rounded-[20px] flex items-center justify-center border transition-all duration-700 shadow-premium`}
                                >
                                    {step > s.id ? <CheckCircle2 size={20} md:size={26} className="text-gold" /> : React.cloneElement(s.icon, { size: 18 })}
                                </motion.div>
                                <span className={`text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold ${step >= s.id ? 'text-emerald' : 'text-slate/20 transition-colors duration-700'} text-center px-1`}>{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
                    {/* Main Checkout Flow */}
                    <div className="lg:col-span-7 glass-card p-8 md:p-12 lg:p-24 shadow-depth border-white/40">
                        {error && (
                            <div className="mb-10 p-6 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 italic font-serif">
                                {error}
                            </div>
                        )}
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0, x: -40 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 40 }}
                                    transition={{ duration: 0.8 }}
                                    className="space-y-16"
                                >
                                    <div className="space-y-4">
                                        <span className="subtitle-sm text-gold">STEP ONE</span>
                                        <h2 className="text-6xl font-serif text-emerald italic">Delivery Sanctuary</h2>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                                        <div className="space-y-4 md:space-y-6">
                                            <label className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] md:tracking-[0.5em] font-bold text-slate/40 px-6 md:px-8">FIRST NAME</label>
                                            <input
                                                type="text"
                                                required
                                                value={shippingData.firstName}
                                                onChange={(e) => setShippingData({ ...shippingData, firstName: e.target.value })}
                                                placeholder="Elena"
                                                className="w-full bg-white/40 border border-white/60 rounded-full py-6 md:py-7 px-8 md:px-10 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-sm md:text-base italic text-emerald shadow-premium"
                                            />
                                        </div>
                                        <div className="space-y-6">
                                            <label className="text-[11px] uppercase tracking-[0.5em] font-bold text-slate/40 px-8">LAST NAME</label>
                                            <input
                                                type="text"
                                                required
                                                value={shippingData.lastName}
                                                onChange={(e) => setShippingData({ ...shippingData, lastName: e.target.value })}
                                                placeholder="Lumiére"
                                                className="w-full bg-white/40 border border-white/60 rounded-full py-7 px-10 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-base italic text-emerald shadow-premium"
                                            />
                                        </div>
                                        <div className="md:col-span-2 space-y-6">
                                            <label className="text-[11px] uppercase tracking-[0.5em] font-bold text-slate/40 px-8">STREET ADDRESS</label>
                                            <input
                                                type="text"
                                                required
                                                value={shippingData.address}
                                                onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                                                placeholder="Boulevard of Radiance, 42"
                                                className="w-full bg-white/40 border border-white/60 rounded-full py-7 px-10 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-base italic text-emerald shadow-premium"
                                            />
                                        </div>
                                        <div className="space-y-6">
                                            <label className="text-[11px] uppercase tracking-[0.5em] font-bold text-slate/40 px-8">CITY</label>
                                            <input
                                                type="text"
                                                required
                                                value={shippingData.city}
                                                onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                                                placeholder="Paris"
                                                className="w-full bg-white/40 border border-white/60 rounded-full py-7 px-10 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-base italic text-emerald shadow-premium"
                                            />
                                        </div>
                                        <div className="space-y-4 md:space-y-6">
                                            <label className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] md:tracking-[0.5em] font-bold text-slate/40 px-6 md:px-8">POSTAL CODE</label>
                                            <input
                                                type="text"
                                                required
                                                value={shippingData.postalCode}
                                                onChange={(e) => setShippingData({ ...shippingData, postalCode: e.target.value })}
                                                placeholder="75001"
                                                className="w-full bg-white/40 border border-white/60 rounded-full py-6 md:py-7 px-8 md:px-10 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-sm md:text-base italic text-emerald shadow-premium"
                                            />
                                        </div>
                                    </div>
                                    <button
                                        disabled={!shippingData.firstName || !shippingData.address || !shippingData.city}
                                        onClick={handleNext}
                                        className="btn-primary w-full !py-6 md:!py-8 !text-[10px] md:!text-[11px] scale-105 glow-gold mt-12 md:mt-20 disabled:opacity-50"
                                    >
                                        Continue to Payment <ArrowRight size={20} md:size={22} className="ml-4" />
                                    </button>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, x: -40 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 40 }}
                                    transition={{ duration: 0.8 }}
                                    className="space-y-16"
                                >
                                    <div className="flex items-center gap-10">
                                        <button onClick={() => setStep(1)} className="w-14 h-14 bg-white/40 backdrop-blur-3xl rounded-full hover:bg-gold hover:text-emerald transition-all duration-700 flex items-center justify-center border border-white/60 shadow-premium"><ArrowLeft size={20} /></button>
                                        <div className="space-y-2">
                                            <span className="subtitle-sm text-gold">STEP TWO</span>
                                            <h2 className="text-6xl font-serif text-emerald italic">Payment Method</h2>
                                        </div>
                                    </div>
                                    <div className="bg-emerald p-8 md:p-14 rounded-[40px] md:rounded-[70px] border border-white/10 relative overflow-hidden group shadow-depth">
                                        <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]" />
                                        <div className="absolute top-0 right-0 p-10 text-gold/10 group-hover:text-gold/20 transition-all duration-1000 scale-150"><ShieldCheck size={140} /></div>
                                        <div className="relative z-10 space-y-12">
                                            <div className="space-y-6">
                                                <label className="text-[11px] uppercase tracking-[0.5em] font-bold text-champagne/40 px-10">CARD NUMBER</label>
                                                <input type="text" placeholder="•••• •••• •••• ••••" className="w-full bg-white/10 border border-white/20 rounded-full py-7 px-10 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-lg text-champagne placeholder:text-white/20 tracking-widest" />
                                            </div>
                                            <div className="grid grid-cols-2 gap-10">
                                                <div className="space-y-6">
                                                    <label className="text-[11px] uppercase tracking-[0.5em] font-bold text-champagne/40 px-10">EXPIRY</label>
                                                    <input type="text" placeholder="MM/YY" className="w-full bg-white/10 border border-white/20 rounded-full py-7 px-10 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-lg text-champagne placeholder:text-white/20" />
                                                </div>
                                                <div className="space-y-6">
                                                    <label className="text-[11px] uppercase tracking-[0.5em] font-bold text-champagne/40 px-10">CVC</label>
                                                    <input type="text" placeholder="•••" className="w-full bg-white/10 border border-white/20 rounded-full py-7 px-10 outline-none focus:ring-1 focus:ring-gold/30 transition-all text-lg text-champagne placeholder:text-white/20" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <button onClick={handleNext} className="btn-primary w-full !py-6 md:!py-8 !text-[10px] md:!text-[11px] scale-105 glow-gold mt-12 md:mt-20">
                                        Review Order <ArrowRight size={20} md:size={22} className="ml-4" />
                                    </button>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div
                                    key="step3"
                                    initial={{ opacity: 0, x: -40 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 40 }}
                                    transition={{ duration: 0.8 }}
                                    className="space-y-16"
                                >
                                    <div className="flex items-center gap-10">
                                        <button onClick={() => setStep(2)} className="w-14 h-14 bg-white/40 backdrop-blur-3xl rounded-full hover:bg-gold hover:text-emerald transition-all duration-700 flex items-center justify-center border border-white/60 shadow-premium"><ArrowLeft size={20} /></button>
                                        <div className="space-y-2">
                                            <span className="subtitle-sm text-gold">STEP THREE</span>
                                            <h2 className="text-6xl font-serif text-emerald italic">Final Reflection</h2>
                                        </div>
                                    </div>
                                    <div className="space-y-12 text-center sm:text-left">
                                        <div className="p-8 md:p-14 border-2 border-emerald/10 border-dashed rounded-[40px] md:rounded-[70px] bg-emerald/5 transition-all duration-1000 hover:border-gold/30 hover:bg-gold/5 group">
                                            <p className="text-slate/40 italic text-center mb-8 md:mb-10 text-lg md:text-xl font-serif group-hover:text-emerald transition-colors">"By placing this order, you initiate the cultivation of your skin's botanical sanctuary."</p>
                                            <div className="flex justify-between items-end text-emerald">
                                                <span className="text-[12px] uppercase tracking-[0.6em] font-bold mb-3 text-gold">TOTAL TO FACILITATE</span>
                                                <span className="text-6xl font-serif tracking-tighter italic">Rs. {cartTotal}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-8 text-gold bg-emerald p-10 rounded-[40px] border border-white/10 shadow-depth floating">
                                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shadow-glow"><ShieldCheck size={32} /></div>
                                            <div className="space-y-1">
                                                <p className="text-[12px] uppercase tracking-[0.4em] font-bold text-champagne">Encrypted & Secure</p>
                                                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-champagne/40">Transaction Guarantee</p>
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        disabled={loading}
                                        onClick={handlePlaceOrder}
                                        className="btn-primary w-full !py-8 md:!py-10 !text-[11px] md:!text-[13px] scale-105 glow-gold mt-12 md:mt-20 flex items-center justify-center gap-4 md:gap-6"
                                    >
                                        {loading ? <Loader2 className="animate-spin" /> : <><Sparkles size={20} md:size={24} /> Confirm & Cultivate Ritual</>}
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="lg:col-span-12 xl:col-span-5 space-y-12 md:sticky md:top-40">
                        <div className="bg-luxury-dark text-white rounded-[40px] md:rounded-[70px] p-8 md:p-16 shadow-depth border border-white/5 overflow-hidden">
                            <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]" />
                            <div className="relative z-10">
                                <h4 className="subtitle-sm mb-16 block text-gold">THE BAG REFLECTION</h4>
                                <div className="space-y-12 max-h-[500px] overflow-y-auto pr-6 custom-scrollbar">
                                    {cart.map(item => (
                                        <div key={item._id || item.id} className="flex gap-10 items-center group">
                                            <div className="w-28 h-28 rounded-[35px] overflow-hidden bg-white/5 flex-shrink-0 relative border border-white/10 shadow-premium p-2 hover:border-gold transition-colors duration-700">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-[30px]" />
                                            </div>
                                            <div className="flex-grow space-y-4">
                                                <h5 className="font-serif text-2xl text-champagne group-hover:text-gold transition-colors duration-700">{item.name}</h5>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-[10px] text-champagne/30 font-bold uppercase tracking-[0.4em]">QTY: {item.quantity}</span>
                                                    <span className="text-xl font-light text-champagne tracking-tighter">Rs. {item.price * item.quantity}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-16 pt-12 border-t border-white/5 space-y-8">
                                    <div className="flex justify-between items-end">
                                        <span className="text-[12px] uppercase tracking-[0.5em] text-gold font-bold mb-2">Total Reflection</span>
                                        <span className="text-5xl font-serif text-champagne italic tracking-tighter">Rs. {cartTotal}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Checkout;
