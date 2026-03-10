"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag, CreditCard, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
    const {
        cart,
        isCartOpen,
        setIsCartOpen,
        removeFromCart,
        updateQuantity,
        totalUsd,
        totalBs,
        setIsCheckingOut
    } = useCart();

    const handleCheckout = () => {
        setIsCheckingOut(true);
        setIsCartOpen(false);
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[3000]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-white shadow-[-10px_0_50px_rgba(139,94,60,0.15)] z-[3001] flex flex-col font-['Poppins']"
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-[#8b5e3c]/10 flex items-center justify-between">
                            <h2 className="text-2xl font-['Playfair_Display'] font-bold text-[#8b5e3c]">Tu Selección</h2>
                            <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-[#8b5e3c]/5 rounded-full transition-colors text-[#d4af37]">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-8 space-y-8">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <div className="w-20 h-20 bg-[#8b5e3c]/5 rounded-full flex items-center justify-center text-[#d4af37]/30">
                                        <ShoppingBag className="w-10 h-10" />
                                    </div>
                                    <p className="text-[#8b5e3c]/60 italic">Tu bolsa está vacía actualmente.</p>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <div key={item.title} className="flex gap-6 group">
                                        <div className="w-24 h-24 bg-[#8b5e3c]/5 rounded-xl overflow-hidden shadow-sm border border-[#8b5e3c]/5">
                                            <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="font-['Playfair_Display'] font-bold text-[#8b5e3c] text-lg leading-tight mb-1">{item.title}</h3>
                                                    <p className="text-[#d4af37] text-sm font-bold">${item.usd}</p>
                                                </div>
                                                <button onClick={() => removeFromCart(item.title)} className="text-[#8b5e3c]/30 hover:text-red-400 transition-colors">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <div className="flex items-center gap-4 bg-[#8b5e3c]/5 w-fit p-1 rounded-lg">
                                                <button
                                                    onClick={() => updateQuantity(item.title, item.quantity - 1)}
                                                    className="w-8 h-8 flex items-center justify-center text-[#d4af37] hover:bg-white rounded-md transition-colors shadow-sm"
                                                >
                                                    <Minus className="w-3 h-3" />
                                                </button>
                                                <span className="text-[#8b5e3c] font-bold text-sm w-4 text-center">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.title, item.quantity + 1)}
                                                    className="w-8 h-8 flex items-center justify-center text-[#d4af37] hover:bg-white rounded-md transition-colors shadow-sm"
                                                >
                                                    <Plus className="w-3 h-3" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer del Carrito */}
                        {cart.length > 0 && (
                            <div className="p-8 bg-[#fdfaf5] border-t border-[#8b5e3c]/10 space-y-6">
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#8b5e3c]/40 text-sm uppercase tracking-widest font-bold">Total estimado</span>
                                        <span className="text-2xl font-['Playfair_Display'] font-bold text-[#8b5e3c]">${totalUsd.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[#d4af37]/60 text-xs font-medium">Equivalente en Bolívares</span>
                                        <span className="text-[#d4af37] font-bold">Bs. {totalBs}</span>
                                    </div>
                                </div>
                                <button
                                    onClick={handleCheckout}
                                    className="w-full bg-[#8b5e3c] hover:bg-[#d4af37] text-white py-5 rounded-2xl font-bold tracking-[0.2em] transition-all transform hover:scale-[1.02] shadow-xl shadow-[#8b5e3c]/20 flex items-center justify-center gap-2"
                                >
                                    <CreditCard className="w-5 h-5" />
                                    FORMALIZAR PEDIDO
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
