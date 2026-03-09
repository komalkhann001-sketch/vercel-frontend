import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    // Load from localStorage
    useEffect(() => {
        const savedCart = localStorage.getItem('lumiere_cart');
        const savedWishlist = localStorage.getItem('lumiere_wishlist');
        if (savedCart) setCart(JSON.parse(savedCart));
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    }, []);

    // Save to localStorage
    useEffect(() => {
        localStorage.setItem('lumiere_cart', JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        localStorage.setItem('lumiere_wishlist', JSON.stringify(wishlist));
    }, [wishlist]);

    const addToCart = (product, quantity = 1) => {
        const productId = product._id || product.id;
        setCart(prev => {
            const existing = prev.find(item => (item._id || item.id) === productId);
            if (existing) {
                return prev.map(item =>
                    (item._id || item.id) === productId ? { ...item, quantity: item.quantity + quantity } : item
                );
            }
            return [...prev, { ...product, quantity }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (productId) => {
        setCart(prev => prev.filter(item => (item._id || item.id) !== productId));
    };

    const updateQuantity = (productId, delta) => {
        setCart(prev => prev.map(item => {
            if ((item._id || item.id) === productId) {
                const newQty = Math.max(1, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        }));
    };

    const toggleWishlist = (product) => {
        const productId = product._id || product.id;
        setWishlist(prev => {
            const isWishlisted = prev.find(item => (item._id || item.id) === productId);
            if (isWishlisted) {
                return prev.filter(item => (item._id || item.id) !== productId);
            }
            return [...prev, product];
        });
    };

    const createOrder = async (orderData) => {
        try {
            const { data } = await axios.post('/api/orders', orderData);
            return data;
        } catch (error) {
            throw error.response?.data?.message || error.message;
        }
    };

    const clearCart = () => {
        setCart([]);
        localStorage.removeItem('lumiere_cart');
    };

    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    const value = {
        cart,
        wishlist,
        isCartOpen,
        loading,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        createOrder,
        clearCart,
        cartTotal,
        cartCount
    };

    return (
        <ShopContext.Provider value={value}>
            {children}
        </ShopContext.Provider>
    );
};
