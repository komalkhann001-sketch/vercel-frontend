import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useShop();

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="fixed inset-0 bg-charcoal/30 backdrop-blur-sm z-[100]"
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-white z-[101] shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 md:p-8 border-b border-beige flex justify-between items-center">
                            <h2 className="text-lg md:text-xl font-serif tracking-[0.2em] md:tracking-widest uppercase">Your Bag</h2>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="p-2 hover:bg-beige rounded-full transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 md:space-y-8">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                                    <div className="p-6 bg-beige rounded-full">
                                        <ShoppingBag size={48} className="text-olive" />
                                    </div>
                                    <p className="text-gray-500 font-serif text-lg italic">Your bag is as empty as a morning mist.</p>
                                    <button
                                        onClick={() => setIsCartOpen(false)}
                                        className="px-8 py-3 bg-charcoal text-white rounded-full hover:bg-olive transition-colors uppercase tracking-widest text-xs"
                                    >
                                        Start Shopping
                                    </button>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <div key={item._id || item.id} className="flex gap-4">
                                        <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden bg-beige flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div className="flex justify-between">
                                                <div>
                                                    <h3 className="font-serif text-charcoal">{item.name}</h3>
                                                    <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">{item.category}</p>
                                                </div>
                                                <p className="font-medium">Rs. {item.price}</p>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <div className="flex items-center bg-beige rounded-full px-2 md:px-3 py-1 scale-90 -ml-2">
                                                    <button onClick={() => updateQuantity(item._id || item.id, -1)} className="p-1"><Minus size={12} md:size={14} /></button>
                                                    <span className="px-3 md:px-4 text-xs md:text-sm">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item._id || item.id, 1)} className="p-1"><Plus size={12} md:size={14} /></button>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item._id || item.id)}
                                                    className="text-xs decoration-gray-300 underline underline-offset-4 text-gray-400 hover:text-charcoal"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-6 md:p-8 border-t border-beige space-y-4 md:space-y-6">
                                <div className="flex justify-between text-lg md:text-xl font-serif">
                                    <span>Subtotal</span>
                                    <span>Rs. {cartTotal.toFixed(2)}</span>
                                </div>
                                <p className="text-xs text-center text-gray-400 uppercase tracking-widest">
                                    Shipping and taxes calculated at checkout
                                </p>
                                <Link
                                    to="/checkout"
                                    onClick={() => setIsCartOpen(false)}
                                    className="w-full bg-charcoal text-white py-4 md:py-5 rounded-full flex items-center justify-center gap-3 hover:bg-olive transition-colors uppercase tracking-widest font-semibold text-xs md:text-sm"
                                >
                                    Checkout <ArrowRight size={16} md:size={18} />
                                </Link>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default Cart;
