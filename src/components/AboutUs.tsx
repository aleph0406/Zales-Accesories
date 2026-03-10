import React from "react";
import { Crown, Sparkles, Eye } from "lucide-react";

export default function AboutUs() {
    return (
        <section id="quienes-somos" className="relative py-24 font-['Poppins'] overflow-visible">
            {/* Background Banner Effect */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/banner-galeria-4.png"
                    className="w-full h-full object-cover"
                    alt="Background"
                />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <span className="text-[#d4af37] font-medium tracking-[0.5em] uppercase text-xs mb-4 block">La Herencia de la Excelencia</span>
                    <h2 className="text-5xl md:text-7xl font-['Playfair_Display'] font-bold text-white mb-6">Nuestra Esencia</h2>
                    <div className="w-24 h-1 bg-[#d4af37] mx-auto"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-12">
                    {/* Quienes Somos */}
                    <div className="bg-white/10 backdrop-blur-md p-10 border border-white/10 rounded-2xl hover:border-[#d4af37]/50 transition-all group">
                        <div className="mb-6 text-[#d4af37] group-hover:scale-110 transition-transform">
                            <Crown className="w-12 h-12" />
                        </div>
                        <h3 className="text-2xl font-['Playfair_Display'] font-bold text-[#d4af37] mb-4 italic">¿Quiénes Somos?</h3>
                        <p className="text-white/70 leading-relaxed font-light">
                            Somos una boutique de alta joyería dedicada a capturar la belleza eterna en piezas únicas. Con años de tradición y un ojo puesto en el diseño contemporáneo, elevamos el concepto de lujo personal.
                        </p>
                    </div>

                    {/* Misión */}
                    <div className="bg-white/10 backdrop-blur-md p-10 border border-white/10 rounded-2xl hover:border-[#d4af37]/50 transition-all group">
                        <div className="mb-6 text-[#d4af37] group-hover:scale-110 transition-transform">
                            <Sparkles className="w-12 h-12" />
                        </div>
                        <h3 className="text-2xl font-['Playfair_Display'] font-bold text-[#d4af37] mb-4 italic">Misión</h3>
                        <p className="text-black leading-relaxed font-semibold">
                            Nuestra misión es crear joyas que trasciendan generaciones, combinando artesanía experta con materiales de la más alta pureza para celebrar los momentos más significativos de la vida.
                        </p>
                    </div>

                    {/* Visión */}
                    <div className="bg-white/10 backdrop-blur-md p-10 border border-white/10 rounded-2xl hover:border-[#d4af37]/50 transition-all group">
                        <div className="mb-6 text-[#d4af37] group-hover:scale-110 transition-transform">
                            <Eye className="w-12 h-12" />
                        </div>
                        <h3 className="text-2xl font-['Playfair_Display'] font-bold text-[#d4af37] mb-4 italic">Visión</h3>
                        <p className="text-white/70 leading-relaxed font-light">
                            Aspiramos a ser el referente global de la joyería de autor, donde la innovación y la elegancia se encuentren para definir el estándar del lujo sostenible y la distinción artesanal.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
