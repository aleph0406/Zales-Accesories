"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

export interface Product {
    tag: string;
    title: string;
    usd: string;
    img: string;
}

export interface CartItem extends Product {
    quantity: number;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (title: string) => void;
    updateQuantity: (title: string, quantity: number) => void;
    clearCart: () => void;
    isCartOpen: boolean;
    setIsCartOpen: (isOpen: boolean) => void;
    totalUsd: number;
    totalBs: number;
    bcvRate: number;
    isCheckingOut: boolean;
    setIsCheckingOut: (isChecking: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [bcvRate, setBcvRate] = useState(433.17); // BCV rate fallback (09/03/2026)
    const [bcvSource, setBcvSource] = useState("fallback");

    useEffect(() => {
        const fetchBcv = async () => {
            try {
                // Use internal Next.js API route to avoid CORS issues
                const response = await fetch("/api/bcv");
                if (!response.ok) throw new Error("API route failed");
                const data = await response.json();
                if (data?.rate) {
                    setBcvRate(data.rate);
                    setBcvSource(data.source || "bcv");
                }
            } catch (error) {
                console.warn("Using static fallback BCV rate");
                setBcvRate(64.50);
            }
        };

        fetchBcv();
        // Refresh every 30 minutes while the tab is open
        const interval = setInterval(fetchBcv, 30 * 60 * 1000);
        return () => clearInterval(interval);
    }, []);

    const addToCart = (product: Product) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.title === product.title);
            if (existing) {
                return prev.map((item) =>
                    item.title === product.title ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (title: string) => {
        setCart((prev) => prev.filter((item) => item.title !== title));
    };

    const updateQuantity = (title: string, quantity: number) => {
        if (quantity < 1) return;
        setCart((prev) =>
            prev.map((item) => (item.title === title ? { ...item, quantity } : item))
        );
    };

    const clearCart = () => setCart([]);

    const sanitizePrice = (price: string) => {
        // Handling strings like "3.500" as 3500
        return parseFloat(price.replace(/\./g, "").replace(",", "."));
    };

    const totalUsdValue = cart.reduce((acc, item) => acc + sanitizePrice(item.usd) * item.quantity, 0);
    const totalBsValue = totalUsdValue * bcvRate;

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                isCartOpen,
                setIsCartOpen,
                totalUsd: totalUsdValue,
                totalBs: totalBsValue,
                bcvRate,
                isCheckingOut,
                setIsCheckingOut,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used within a CartProvider");
    return context;
};
