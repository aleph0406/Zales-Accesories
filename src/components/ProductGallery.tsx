"use client";
import React from "react";
import { ZoomIn, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

import { productsData } from "@/utils/products";

interface ProductGalleryProps {
    onOpenLightbox: (imgUrl: string) => void;
}

export default function ProductGallery({ onOpenLightbox }: ProductGalleryProps) {
    const { addToCart, bcvRate } = useCart();

    const formatBs = (usd: string) => {
        const val = parseFloat(usd.replace(/\./g, "").replace(",", "."));
        return (val * bcvRate).toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };

    return (
        <section className="models-gallery-section" id="modelos">
            <div className="models-background">
                <img src="https://images.unsplash.com/photo-1517841908767-f4e918c5e608?q=80&w=800&auto=format&fit=crop" alt="Model 1 BW" className="opacity-10" />
                <img src="https://images.unsplash.com/photo-1529626465618-a87892aed0d6?q=80&w=800&auto=format&fit=crop" alt="Model 2 BW" className="opacity-10" />
                <img src="https://images.unsplash.com/photo-1620803623630-f6551d7bfd19?q=80&w=800&auto=format&fit=crop" alt="Model 3 BW" className="opacity-10" />
            </div>
            <div className="models-content">
                <h2 className="text-[3.5rem] font-['Playfair_Display'] text-center mb-[60px] text-[#8b5e3c]">Nuestra Colección de Alta Joyería</h2>
                <div className="product-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[20px] md:gap-[30px] justify-items-center">
                    {productsData.map((product, index) => (
                        <div key={index} className="product-item bg-white rounded-[15px] overflow-hidden shadow-[0_8px_25px_rgba(139,94,60,0.05)] transition-all hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(139,94,60,0.12)] flex flex-col h-full border border-[#f0e8e0]">
                            <div
                                className="product-img-container w-full h-[280px] overflow-hidden cursor-zoom-in relative group"
                                onClick={() => onOpenLightbox(product.img)}
                            >
                                <img src={product.img} alt={product.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-[#8b5e3c]/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <ZoomIn className="text-[#d4af37] w-8 h-8" />
                                </div>
                            </div>
                            <div className="product-details p-5 flex flex-col justify-between flex-grow">
                                <div>
                                    <span className="bg-[#d4af37] text-white px-3 py-1 rounded-[5px] text-[0.75rem] font-semibold inline-block mb-[10px]">{product.tag}</span>
                                    <h3 className="product-title font-['Playfair_Display'] text-[1.15rem] text-[#8b5e3c] mb-[10px] leading-[1.3]">{product.title}</h3>
                                </div>
                                <div>
                                    <div className="flex flex-col mb-4">
                                        <span className="price-usd font-bold text-[#d4af37] text-[1.2rem]">${product.usd}</span>
                                        <span className="price-bs text-[#8b5e3c]/50 text-[0.85rem] font-medium">Bs. {formatBs(product.usd)}</span>
                                    </div>
                                    <button
                                        className="btn-add-cart w-full bg-white border border-[#d4af37] text-[#d4af37] p-[10px] rounded-[8px] text-[0.8rem] font-bold cursor-pointer transition-all flex items-center justify-center gap-2 hover:bg-[#8b5e3c] hover:text-white group hover:border-[#8b5e3c]"
                                        onClick={() => addToCart(product)}
                                    >
                                        <ShoppingBag className="w-4 h-4 transition-transform group-hover:scale-125" />
                                        AÑADIR AL CARRITO
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
