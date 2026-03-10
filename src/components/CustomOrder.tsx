import React from "react";
import { Gem, Clock } from "lucide-react";

export default function CustomOrder() {
    return (
        <section className="py-24 bg-[#d4af37] relative overflow-hidden font-['Poppins']" id="encarga">
            {/* Decoración de fondo */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37] opacity-5 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#d4af37] opacity-5 rounded-full blur-[120px]"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Texto e Info */}
                    <div className="space-y-8">
                        <div>
                            <span className="text-black font-medium tracking-[0.3em] uppercase text-sm mb-4 block">Exclusividad Artesanal</span>
                            <h2 className="text-5xl md:text-6xl font-['Playfair_Display'] font-bold leading-tight mb-6 text-white">Pedidos <span className="italic">Personalizados</span></h2>
                            <p className="text-black text-lg leading-relaxed max-w-xl font-medium">
                                ¿Tienes una visión única? Transformamos tus deseos en una joya eterna. Nuestro equipo de maestros artesanos trabajará contigo para crear una pieza que capture tu esencia.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-8 py-8 border-y border-white/20">
                            <div className="space-y-2">
                                <h4 className="text-black font-bold flex items-center gap-2">
                                    <Gem className="w-5 h-5 text-[#fdfaf5]" /> Materiales
                                </h4>
                                <p className="text-black text-sm">Oro 18K, Platino y gemas certificadas de alta pureza.</p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="text-black font-bold flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-[#fdfaf5]" /> Tiempos
                                </h4>
                                <p className="text-black text-sm">Proceso artesanal de 15 a 30 días hábiles.</p>
                            </div>
                        </div>

                        <a href="https://wa.me/584120000000" className="inline-flex items-center gap-3 text-black hover:opacity-70 transition-colors font-bold group uppercase tracking-widest text-sm border-b-2 border-black pb-1">
                            CONTACTO DIRECTO POR WHATSAPP
                            <span className="group-hover:translate-x-2 transition-transform">→</span>
                        </a>
                    </div>

                    {/* Formulario Elegante */}
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-[#d4af37] to-[#8b5e3c] rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                        <div className="relative bg-white border border-black/10 p-10 md:p-12 rounded-3xl shadow-2xl">
                            <h3 className="text-2xl font-['Playfair_Display'] font-bold mb-8 text-center italic text-black">Cuéntanos tu visión</h3>
                            <form className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold tracking-widest text-black uppercase ml-1">Nombre</label>
                                        <input type="text" placeholder="Ej. Isabella Rossi" className="w-full bg-black/5 border border-black/10 rounded-xl px-4 py-4 text-black placeholder-black focus:outline-none focus:border-black transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold tracking-widest text-black uppercase ml-1">WhatsApp</label>
                                        <input type="tel" placeholder="+58 4..." className="w-full bg-black/5 border border-black/10 rounded-xl px-4 py-4 text-black placeholder-black focus:outline-none focus:border-black transition-colors" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold tracking-widest text-black uppercase ml-1">Pieza de interés</label>
                                    <select className="w-full bg-black/5 border border-black/10 rounded-xl px-4 py-4 text-black focus:outline-none focus:border-black transition-colors appearance-none cursor-pointer">
                                        <option value="">Selecciona una opción</option>
                                        <option>Anillo de Compromiso</option>
                                        <option>Collar de Gala</option>
                                        <option>Pulsera Especial</option>
                                        <option>Diseño desde Cero</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold tracking-widest text-black uppercase ml-1">Descripción del sueño</label>
                                    <textarea rows={3} placeholder="Describe los detalles, piedras o metales que deseas..." className="w-full bg-black/5 border border-black/10 rounded-xl px-4 py-4 text-black placeholder-black focus:outline-none focus:border-black transition-colors resize-none"></textarea>
                                </div>
                                <button type="submit" className="w-full bg-black hover:bg-[#2a1b0c] text-white font-bold py-5 rounded-xl transition-all shadow-lg shadow-black/20 uppercase tracking-widest text-xs">
                                    Enviar Solicitud Exclusiva
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
