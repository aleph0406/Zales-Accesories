"use client";
import React, { useState } from "react";
import { MoveLeft, MoveRight } from "lucide-react";

const carouselCards = [
    { img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800", title: "Anillo Roseline" },
    { img: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800", title: "Charms Premium" },
    { img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800", title: "Anillo Hibiscus II", badge: "Anillos" },
    { img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800", title: "Argollas Chubby" },
    { img: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&q=80&w=800", title: "Esencia Dorada" },
];

export default function Hero() {
    const [currentIndex, setCurrentIndex] = useState(2);

    const move = (direction: number) => {
        let newIndex = currentIndex + direction;
        if (newIndex < 0) newIndex = 0;
        if (newIndex >= carouselCards.length) newIndex = carouselCards.length - 1;
        setCurrentIndex(newIndex);
    };

    const moveValue = (currentIndex - 2) * -150;

    return (
        <div className="main-wrapper" id="catalogo">
            <div className="w-full px-6 mb-16">
                <img src="/banner-colecciones.png" alt="Colecciones Banner" className="w-full h-auto max-h-[600px] object-cover rounded-[40px] shadow-2xl" />
            </div>
            <header className="header-section w-[90%] max-w-[1200px] mb-[30px] font-['Poppins']">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-8 text-center md:text-left">
                    <h2 className="text-[1.8rem] md:text-[2.2rem] font-extrabold uppercase leading-tight mb-4 md:mb-0 text-[#8b5e3c]">Mira nuestros<br className="hidden md:block" /> últimos encargos</h2>
                    <p className="max-w-[350px] text-[0.85rem] md:text-[0.9rem] text-[#8b5e3c]/70 leading-relaxed md:text-right">Probamos un diseño vanguardista para mostrar nuestras nuevas piezas, logrando una experiencia visual distinta a todo lo anterior.</p>
                </div>
                <div className="flex flex-col items-center justify-center gap-6 md:gap-10">
                    <p className="max-w-[260px] text-[0.75rem] md:text-[0.8rem] italic text-[#8b5e3c]/60 border-l-0 md:border-l-2 border-[#d4af37] md:pl-[15px] text-center md:text-left border-b-2 md:border-b-0 pb-4 md:pb-0">Zales combina lo majestic con lo simple para crear piezas tan únicas como tu esencia.</p>
                    <h1 className="text-[clamp(2.5rem,12vw,8rem)] font-black m-0 tracking-[-2px] md:tracking-[-4px] leading-none text-center text-[#d4af37] px-4">CATÁLOGO 2026</h1>
                </div>
            </header>

            <main className="carousel-container">
                <div className="carousel-track" style={{ transform: `translateX(${moveValue}px)` }}>
                    {carouselCards.map((card, index) => (
                        <div
                            key={index}
                            className={`card ${index === currentIndex ? 'active' : ''}`}
                            onClick={() => setCurrentIndex(index)}
                        >
                            {card.badge && <span className="absolute top-[30px] left-[30px] bg-[#d4af37]/10 backdrop-blur-md px-4 py-2 rounded-[20px] text-[0.7rem] border border-[#d4af37]/20 text-[#8b5e3c] font-bold">{card.badge}</span>}
                            <img src={card.img} alt={card.title} />
                            <div className="absolute bottom-[30px] left-[30px] pointer-events-none">
                                <h3 className="text-[0.8rem] font-bold uppercase tracking-[2px] text-white bg-black/40 px-3 py-1 rounded-md">{card.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <div className="flex gap-5 mt-10">
                <button className="nav-btn flex items-center justify-center w-14 h-14 rounded-full border border-[#d4af37]/30 bg-white text-[#d4af37] text-2xl cursor-pointer transition-all hover:bg-[#8b5e3c] hover:text-white hover:border-transparent shadow-lg" onClick={() => move(-1)}>
                    <MoveLeft className="w-5 h-5" />
                </button>
                <button className="nav-btn flex items-center justify-center w-14 h-14 rounded-full border border-[#d4af37]/30 bg-white text-[#d4af37] text-2xl cursor-pointer transition-all hover:bg-[#8b5e3c] hover:text-white hover:border-transparent shadow-lg" onClick={() => move(1)}>
                    <MoveRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
