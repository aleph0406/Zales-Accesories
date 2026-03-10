"use client";
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import CheckoutModal from "@/components/CheckoutModal";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { productsData } from "@/utils/products";
import { ShoppingBag } from "lucide-react";

const categories = [
    {
        title: "Pulseras",
        tag: "Pulsera",
        banner: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1200",
        description: "Brazaletes y pulseras que definen tu estilo y elegancia.",
    },
    {
        title: "Anillos",
        tag: "Anillo",
        banner: "/anillos.png",
        description: "Elegancia y distinción en cada detalle para tus manos.",
    },
    {
        title: "Collares",
        tag: "Collar",
        banner: "/collares.png",
        description: "Piezas únicas que realzan la belleza de tu cuello.",
    },
    {
        title: "Zarcillos",
        tag: "Zarcillos",
        banner: "/zarcillos.png",
        description: "Destellos de luz que enmarcan tu rostro con sofisticación.",
    },
    {
        title: "Alianzas",
        tag: "Alianzas",
        banner: "/Alianzas.png",
        description: "Símbolos eternos de compromiso y amor incondicional.",
    },
    {
        title: "Charms Pandora",
        tag: ["Charms Pandora", "Charm Pandora"],
        banner: "/Joyería Personalizada.png",
        description: "Personaliza tu historia con piezas llenas de significado.",
    },
    {
        title: "Joyeria de Caballero",
        tag: "Joyería de Caballero",
        banner: "https://i.pinimg.com/736x/e7/c4/0e/e7c40e9666734b0924a2788f8b372949.jpg",
        description: "Distinción y carácter en accesorios diseñados para el hombre moderno.",
    },
    {
        title: "Relojes de Caballero",
        tag: "Relojes de Caballero",
        banner: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=1200",
        description: "Maestría en el tiempo. Relojes clásicos y de lujo para cada ocasión.",
    },
    {
        title: "Luxury Sunglasses",
        tag: "Luxury Sunglasses",
        banner: "https://i.pinimg.com/1200x/21/6e/54/216e542987a84a20f351f55d3d847b97.jpg",
        description: "Protección con estilo. Lentes de sol de las marcas más exclusivas.",
    }
];

const galleryImages = [
    "banner-galeria",
    "banner-galeria-1",
    "banner-galeria-2",
    "banner-galeria-3",
    "banner-galeria-4"
];

export default function CategoriasPage() {
    const { addToCart, bcvRate } = useCart();

    const formatBs = (usd: string) => {
        const val = parseFloat(usd.replace(/\./g, "").replace(",", "."));
        return (val * bcvRate).toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };

    const getCategoryProducts = (catTag: string | string[]) => {
        const tags = Array.isArray(catTag) ? catTag : [catTag];
        return productsData.filter(p => tags.includes(p.tag)).slice(0, 4);
    };

    return (
        <main className="min-h-screen bg-white font-['Poppins']">
            <Header />

            {/* Hero Section simple */}
            <div className="pt-40 pb-16 px-6 text-center bg-[#fdfaf5]">
                <h1 className="text-5xl md:text-7xl font-['Playfair_Display'] font-bold text-[#8b5e3c] mb-6">Nuestras Colecciones</h1>
                <p className="text-[#8b5e3c]/60 max-w-2xl mx-auto italic">Explora la excelencia en cada detalle. Piezas diseñadas para perdurar en el tiempo.</p>
                <div className="w-24 h-1 bg-[#d4af37] mx-auto mt-8"></div>
            </div>

            {/* Categorías */}
            <div className="container mx-auto px-6 py-20 space-y-32">
                {categories.map((cat, idx) => (
                    <section key={idx} className="category-section">
                        {/* Banner de Categoría */}
                        <div className="relative h-[300px] md:h-[450px] rounded-[30px] overflow-hidden mb-16 shadow-2xl group">
                            <img src={cat.banner} alt={cat.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <h2 className="text-6xl md:text-8xl font-['Playfair_Display'] font-bold text-white drop-shadow-[0_5px_15px_rgba(139,94,60,0.5)] uppercase tracking-tighter text-center">{cat.title}</h2>
                            </div>
                        </div>

                        {/* Grid de Productos (4 items) */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
                            {getCategoryProducts(cat.tag).map((product, pIdx) => (
                                <div key={pIdx} className="product-card bg-white rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(139,94,60,0.05)] border border-[#fdfaf5] transition-all hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(139,94,60,0.12)] group flex flex-col h-full">
                                    <div className="h-[350px] overflow-hidden relative shrink-0">
                                        <img src={product.img} alt={product.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                        <div className="absolute top-4 right-4 bg-[#8b5e3c] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">{product.tag}</div>
                                    </div>
                                    <div className="p-8 text-center flex flex-col justify-between flex-grow">
                                        <div>
                                            <h3 className="text-xl font-['Playfair_Display'] font-bold text-[#8b5e3c] mb-3">{product.title}</h3>
                                            <div className="flex flex-col items-center mb-6">
                                                <span className="text-[#d4af37] text-2xl font-bold">${product.usd}</span>
                                                <span className="text-[#8b5e3c]/40 text-sm font-medium">Bs. {formatBs(product.usd)}</span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => addToCart(product)}
                                            className="w-full bg-[#fdfaf5] border-2 border-[#8b5e3c]/20 hover:bg-[#8b5e3c] hover:border-[#8b5e3c] hover:text-white text-[#8b5e3c] py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-xs mt-auto"
                                        >
                                            <ShoppingBag className="w-4 h-4" />
                                            Añadir al Carrito
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>

            {/* Luxury Gallery Section */}
            <section className="luxury-gallery bg-[#fdfaf5] py-24 overflow-hidden border-y border-[#8b5e3c]/5">
                <div className="text-center mb-16 px-6">
                    <span className="text-[#d4af37] font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Instagram Experience</span>
                    <h2 className="text-4xl md:text-6xl font-['Playfair_Display'] font-bold text-[#8b5e3c]">Galería Exclusiva</h2>
                </div>

                <div className="gallery-container relative w-full overflow-hidden">
                    <div className="gallery-track flex gap-8 animate-scroll w-max">
                        {/* Duplicate images for infinite effect */}
                        {[...galleryImages, ...galleryImages, ...galleryImages].map((img, i) => {
                            const captions = [
                                "El lujo que mereces",
                                "Joyas que cuentan historias",
                                "Arte eterno en tus manos",
                                "Momentos que perduran",
                                "Tu esencia, hecha joya"
                            ];
                            return (
                                <div key={i} className="banner relative min-w-[300px] h-[450px] rounded-[20px] overflow-hidden shadow-xl group border-4 border-white shrink-0">
                                    <img src={`/${img}.png`} alt={`Gallery ${i}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#8b5e3c]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                                        <span className="text-white font-['Playfair_Display'] italic text-2xl">{captions[i % 5]}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <style jsx>{`
                    .gallery-container {
                        mask-image: linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%);
                        -webkit-mask-image: linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%);
                    }
                    .animate-scroll {
                        animation: scrollGallery 40s linear infinite;
                    }
                    .gallery-track:hover {
                        animation-play-state: paused;
                    }
                    @keyframes scrollGallery {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(calc(-33.33% - 1rem)); } 
                    }
                `}</style>
            </section>

            <Footer />

            {/* Integrations */}
            <CartDrawer />
            <CheckoutModal />
        </main>
    );
}
