"use client";
import React, { useState, useEffect } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { cart, setIsCartOpen } = useCart();

    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Inicio", href: "/" },
        { name: "Nosotros", href: "/#quienes-somos" },
        { name: "Categorías", href: "/categorias", isGold: true },
        { name: "Modelos", href: "/#modelos" },
        { name: "Contacto", href: "/#contacto" },
    ];

    return (
        <header className={`main-header ${isScrolled ? "scrolled" : ""}`} id="header">
            <div className="header-container">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="lg:hidden p-2 text-[#8b5e3c] hover:bg-[#8b5e3c]/5 rounded-full transition-colors"
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                    <div className="logo">
                        <a href="/" className="flex items-center gap-2">
                            <img src="/favicon.png" alt="Zales Logo" className="w-10 h-10 object-contain" />
                            <div className="hidden sm:flex flex-col">
                                <span className="font-['Playfair_Display'] font-black text-xl tracking-tight leading-none text-[#8b5e3c]">ZALES</span>
                                <span className="font-['Poppins'] text-[8px] tracking-[4px] text-[#d4af37] font-bold">COLLECTION</span>
                            </div>
                        </a>
                    </div>
                </div>

                <nav className="hidden lg:block">
                    <ul className="flex list-none gap-[35px] m-0 p-0 font-['Poppins'] text-xs font-semibold uppercase tracking-wider">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className={`${link.isGold ? 'text-[#d4af37] hover:text-[#8b5e3c]' : 'text-[#8b5e3c] hover:text-[#d4af37]'} transition-colors`}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-[15px] sm:gap-[25px]">
                    <div
                        className="relative flex items-center justify-center text-[#d4af37] transition-colors p-[8px] sm:p-[10px] rounded-full bg-[#8b5e3c]/5 cursor-pointer hover:bg-[#d4af37]/20 hover:text-[#8b5e3c]"
                        onClick={() => setIsCartOpen(true)}
                    >
                        <ShoppingCart className="w-4 h-4 sm:w-5 h-5" />
                        <span className="absolute -top-[2px] -right-[2px] bg-[#d4af37] text-white text-[8px] sm:text-[10px] font-extrabold w-3 h-3 sm:w-4 sm:h-4 rounded-full flex items-center justify-center">
                            {cartCount}
                        </span>
                    </div>
                    <a href="#contacto" className="bg-[#d4af37] text-black px-4 sm:px-6 py-2 sm:py-3 rounded-full text-[10px] sm:text-[12px] font-bold tracking-widest transition-all border border-[#d4af37] hover:bg-transparent hover:text-[#d4af37]">
                        COTIZAR
                    </a>
                </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-[#8b5e3c]/10 shadow-xl z-50 overflow-hidden"
                    >
                        <ul className="flex flex-col p-6 gap-4 font-['Poppins'] text-sm font-bold uppercase tracking-widest">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        onClick={() => setIsMenuOpen(false)}
                                        className={`block py-2 ${link.isGold ? 'text-[#d4af37]' : 'text-[#8b5e3c]'} border-b border-transparent hover:border-[#d4af37] transition-all`}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
