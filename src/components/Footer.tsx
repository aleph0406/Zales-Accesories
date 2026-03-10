import React from "react";
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, Send } from "lucide-react";

export default function Footer() {
    return (
        <footer id="contacto" className="bg-white pt-24 pb-12 border-t border-[#8b5e3c]/10 font-['Poppins']">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Marca */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
                        <div className="logo">
                            <a href="/" className="flex items-center gap-3">
                                <img src="/favicon.png" alt="Zales Logo" className="w-12 h-12 object-contain" />
                                <div className="flex flex-col">
                                    <span className="text-xl font-['Playfair_Display'] font-black tracking-widest text-[#8b5e3c] leading-none">ZALES</span>
                                    <span className="text-[8px] tracking-[4px] text-[#d4af37] font-bold">COLLECTION</span>
                                </div>
                            </a>
                        </div>
                        <p className="text-[#8b5e3c]/60 text-sm leading-relaxed max-w-xs font-light">
                            Elevando la joyería a una expresión de arte personal. Cada pieza es una promesa de elegancia y calidad eterna.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 border border-[#8b5e3c]/10 rounded-full flex items-center justify-center text-[#8b5e3c]/40 hover:text-[#d4af37] hover:border-[#d4af37] transition-all">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 border border-[#8b5e3c]/10 rounded-full flex items-center justify-center text-[#8b5e3c]/40 hover:text-[#d4af37] hover:border-[#d4af37] transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 border border-[#8b5e3c]/10 rounded-full flex items-center justify-center text-[#8b5e3c]/40 hover:text-[#d4af37] hover:border-[#d4af37] transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Enlaces */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6 lg:ml-12">
                        <h4 className="text-[#8b5e3c] font-semibold text-xs tracking-widest uppercase">Explorar</h4>
                        <ul className="space-y-4">
                            <li><a href="/categorias" className="text-[#8b5e3c]/60 hover:text-[#d4af37] text-sm transition-colors">Colecciones 2026</a></li>
                            <li><a href="#catalogo" className="text-[#8b5e3c]/60 hover:text-[#d4af37] text-sm transition-colors">Últimos Encargos</a></li>
                            <li><a href="#modelos" className="text-[#8b5e3c]/60 hover:text-[#d4af37] text-sm transition-colors">Galería de Estilo</a></li>
                            <li><a href="#encarga" className="text-[#8b5e3c]/60 hover:text-[#d4af37] text-sm transition-colors">Personalizados</a></li>
                        </ul>
                    </div>

                    {/* Contacto */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
                        <h4 className="text-[#8b5e3c] font-semibold text-xs tracking-widest uppercase">Atención</h4>
                        <ul className="space-y-4">
                            <li className="flex flex-col items-center md:items-start gap-2">
                                <div className="flex items-center gap-3">
                                    <MapPin className="w-4 h-4 text-[#d4af37] shrink-0" />
                                    <span className="text-[#8b5e3c]/60 text-sm">CCCT de Caracas. Av. La Estancia</span>
                                </div>
                                <span className="text-[#8b5e3c]/60 text-sm md:ml-7">con calle Ernesto Blohm. Piso 1, local 55A-6.</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                                <a href="https://wa.me/584120000000" target="_blank" rel="noopener noreferrer" className="text-[#8b5e3c]/60 hover:text-[#d4af37] text-sm transition-colors">+58 412-0000000</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-[#d4af37] shrink-0" />
                                <span className="text-[#8b5e3c]/60 text-sm">info@zalescollection.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
                        <h4 className="text-[#8b5e3c] font-semibold text-xs tracking-widest uppercase">Newsletter</h4>
                        <p className="text-[#8b5e3c]/60 text-xs leading-relaxed max-w-[200px]">Lanzamientos exclusivos y tendencias en alta joyería.</p>
                        <div className="flex w-full max-w-[280px]">
                            <input type="email" placeholder="Tu correo" className="bg-[#8b5e3c]/5 border border-[#8b5e3c]/10 rounded-l-lg px-4 py-3 text-sm text-[#8b5e3c] focus:outline-none focus:border-[#d4af37] w-full transition-colors" />
                            <button className="bg-[#8b5e3c]/10 hover:bg-[#8b5e3c]/20 border-y border-r border-[#8b5e3c]/10 rounded-r-lg px-4 transition-colors">
                                <Send className="w-4 h-4 text-[#d4af37]" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-[#8b5e3c]/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-[#8b5e3c]/40 font-medium tracking-[0.2em] uppercase text-center md:text-left">
                    <p>&copy; 2026 ZALES COLLECTION. TODOS LOS DERECHOS RESERVADOS.</p>
                    <p>DESARROLLADO POR <a href="https://github.com/aleph0406" target="_blank" rel="noopener noreferrer" className="text-[#d4af37] hover:text-[#8b5e3c] transition-colors uppercase">Ing. Alehna Echarry</a></p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-[#d4af37] transition-colors">Privacidad</a>
                        <a href="#" className="hover:text-[#d4af37] transition-colors">Términos</a>
                    </div>
                </div>
            </div>
            {/* Floating WhatsApp Button */}
            <a
                href="https://wa.me/584120000000"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-8 right-8 z-[9999] flex items-center gap-3 bg-[#d4af37] text-black font-bold text-xs tracking-widest uppercase px-5 py-4 rounded-full shadow-[0_8px_30px_rgba(212,175,55,0.4)] hover:bg-[#8b5e3c] hover:text-white hover:shadow-[0_8px_30px_rgba(139,94,60,0.4)] transition-all duration-300 group"
                aria-label="Contactar por WhatsApp"
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span className="hidden sm:inline">WhatsApp</span>
            </a>
        </footer>
    );
}
