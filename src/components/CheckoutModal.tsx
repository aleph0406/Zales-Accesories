"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft, CreditCard, ShoppingBag, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";

// Validation for ID Number
const validateId = (type: string, id: string) => {
    if (type === "V") {
        return /^V-\d{6,8}$/.test(id);
    }
    // Generic validation for others
    return id.length > 5;
};

export default function CheckoutModal() {
    const {
        cart,
        totalUsd,
        totalBs,
        bcvRate,
        isCheckingOut,
        setIsCheckingOut,
        clearCart
    } = useCart();

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        idType: "V",
        idNumber: "V-",
    });

    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        // Auto-formatting for Cédula V-
        if (name === "idNumber" && formData.idType === "V") {
            if (!value.startsWith("V-")) {
                setFormData({ ...formData, idNumber: "V-" + value.replace(/[^0-9]/g, "") });
                return;
            }
        }

        setFormData({ ...formData, [name]: value });
    };

    const handleIdTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const type = e.target.value;
        setFormData({
            ...formData,
            idType: type,
            idNumber: type === "V" ? "V-" : ""
        });
    };

    const isFormValid =
        formData.firstName.length > 2 &&
        formData.lastName.length > 2 &&
        validateId(formData.idType, formData.idNumber);

    const handleOrderSuccess = (details: any) => {
        setIsSuccess(true);
        setTimeout(() => {
            clearCart();
            setIsCheckingOut(false);
        }, 5000);
    };

    const isPaypalReady = true;

    return (
        <AnimatePresence>
            {isCheckingOut && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[5000]"
                        onClick={() => setIsCheckingOut(false)}
                    />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="fixed inset-0 z-[5001] flex items-center justify-center p-4 md:p-8 pointer-events-none"
                    >
                        <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl relative pointer-events-auto font-['Poppins'] border border-[#8b5e3c]/10 flex flex-col md:flex-row">

                            <button
                                onClick={() => setIsCheckingOut(false)}
                                className="absolute top-6 right-6 p-2 hover:bg-[#8b5e3c]/5 rounded-full transition-colors text-[#d4af37] z-10"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            {/* Contenido Principal */}
                            <div className="flex-1 p-8 md:p-12">
                                {isSuccess ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="h-full flex flex-col items-center justify-center text-center space-y-6"
                                    >
                                        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-500">
                                            <CheckCircle2 className="w-12 h-12" />
                                        </div>
                                        <h2 className="text-3xl font-['Playfair_Display'] font-bold text-black">¡Pedido Exitoso!</h2>
                                        <p className="text-[#4a2c16]">Gracias, {formData.firstName}. Tu pago ha sido procesado. Te contactaremos vía email.</p>
                                        <p className="text-[#d4af37] text-sm font-bold uppercase tracking-widest animate-pulse">Cerrando en segundos...</p>
                                    </motion.div>
                                ) : (
                                    <div className="space-y-12">
                                        <div className="text-center md:text-left">
                                            <h2 className="text-4xl font-['Playfair_Display'] font-bold text-black mb-2">Checkout de Lujo</h2>
                                            <div className="w-16 h-1 bg-[#d4af37] mb-4 mx-auto md:mx-0"></div>
                                            <p className="text-black/80 italic font-medium">Complete los detalles para procesar su orden exclusiva.</p>
                                        </div>

                                        <div className="space-y-8">
                                            <div className="space-y-6">
                                                <h3 className="text-sm font-bold tracking-widest text-[#d4af37] uppercase flex items-center gap-2">
                                                    <span className="w-8 h-[1px] bg-[#d4af37]"></span> Información Personal
                                                </h3>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div className="space-y-2">
                                                        <label className="text-[11px] font-bold text-black uppercase tracking-widest px-1">Nombre</label>
                                                        <input
                                                            type="text"
                                                            name="firstName"
                                                            value={formData.firstName}
                                                            onChange={handleInputChange}
                                                            placeholder="Ej: Juan"
                                                            className="w-full bg-white border-2 border-black/10 rounded-xl px-4 py-3 text-black placeholder-black/30 focus:outline-none focus:border-black transition-all"
                                                        />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-[11px] font-bold text-black uppercase tracking-widest px-1">Apellido</label>
                                                        <input
                                                            type="text"
                                                            name="lastName"
                                                            value={formData.lastName}
                                                            onChange={handleInputChange}
                                                            placeholder="Ej: Pérez"
                                                            className="w-full bg-white border-2 border-black/10 rounded-xl px-4 py-3 text-black placeholder-black/30 focus:outline-none focus:border-black transition-all"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div className="space-y-2">
                                                        <label className="text-[11px] font-bold text-black uppercase tracking-widest px-1">Tipo de ID</label>
                                                        <select
                                                            name="idType"
                                                            value={formData.idType}
                                                            onChange={handleIdTypeChange}
                                                            className="w-full bg-white border-2 border-black/10 rounded-xl px-4 py-3 text-black focus:outline-none focus:border-black transition-all appearance-none"
                                                        >
                                                            <option value="V">Venezolano (V)</option>
                                                            <option value="E">Extranjero (E)</option>
                                                            <option value="P">Pasaporte (P)</option>
                                                            <option value="RIF">RIF (RIF)</option>
                                                        </select>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-[11px] font-bold text-black uppercase tracking-widest px-1">Número de ID</label>
                                                        <input
                                                            type="text"
                                                            name="idNumber"
                                                            value={formData.idNumber}
                                                            onChange={handleInputChange}
                                                            placeholder={formData.idType === "V" ? "V-12345678" : "Número oficial"}
                                                            className="w-full bg-white border-2 border-black/10 rounded-xl px-4 py-3 text-black placeholder-black/30 focus:outline-none focus:border-black transition-all"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-6">
                                                <h3 className="text-sm font-bold tracking-widest text-[#d4af37] uppercase flex items-center gap-2">
                                                    <span className="w-8 h-[1px] bg-[#d4af37]"></span> Método de Pago
                                                </h3>

                                                {/* Accepted cards indicator */}
                                                <div className="flex items-center gap-2 mt-1 mb-4">
                                                    <span className="text-[10px] text-black/50 uppercase tracking-widest font-bold">Aceptamos:</span>
                                                    {["VISA", "MC", "DÉBITO", "CRÉDITO"].map((card) => (
                                                        <span key={card} className="text-[9px] font-black border border-black/20 rounded px-2 py-0.5 text-black/60 bg-black/5 tracking-wider">{card}</span>
                                                    ))}
                                                </div>

                                                <div className="min-h-[150px]">
                                                    {isPaypalReady ? (
                                                        <div className={!isFormValid ? "opacity-30 pointer-events-none filter grayscale" : "animate-in fade-in zoom-in duration-500"}>
                                                            <PayPalScriptProvider options={{
                                                                clientId: "test",
                                                                currency: "USD",
                                                            }}>
                                                                <PayPalButtons
                                                                    style={{ layout: "vertical", shape: "pill", label: "pay", color: "gold" }}
                                                                    createOrder={(_data, actions) => {
                                                                        return actions.order.create({
                                                                            intent: "CAPTURE",
                                                                            purchase_units: [{
                                                                                amount: {
                                                                                    value: totalUsd.toFixed(2),
                                                                                    currency_code: "USD"
                                                                                },
                                                                                description: `Compra Zales - ${formData.firstName} ${formData.lastName}`
                                                                            }]
                                                                        });
                                                                    }}
                                                                    onApprove={async (_data, actions) => {
                                                                        if (actions.order) {
                                                                            const details = await actions.order.capture();
                                                                            handleOrderSuccess(details);
                                                                        }
                                                                    }}
                                                                    onError={(err) => {
                                                                        console.error("PayPal Error:", err);
                                                                        setError("Error al procesar el pago. Intenta nuevamente.");
                                                                    }}
                                                                />
                                                            </PayPalScriptProvider>
                                                            {!isFormValid && (
                                                                <p className="text-center text-[11px] text-black font-bold mt-2 uppercase tracking-widest">Completa tus datos para habilitar el pago</p>
                                                            )}
                                                            {error && (
                                                                <p className="text-center text-[11px] text-red-500 font-bold mt-2">{error}</p>
                                                            )}
                                                        </div>
                                                    ) : (
                                                        <div className="flex flex-col items-center justify-center p-12 gap-2 text-[#d4af37]/50">
                                                            <div className="w-8 h-8 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spin"></div>
                                                            <span className="text-xs uppercase tracking-widest font-bold">Cargando pasarela...</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Lateral: Resumen */}
                            <div className="w-full md:w-[350px] bg-[#fdfaf5] p-8 md:p-12 border-l border-[#8b5e3c]/10 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-sm font-bold tracking-widest text-[#d4af37] uppercase mb-8">Tu Pedido</h3>
                                    <div className="space-y-6 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                                        {cart.map((item) => (
                                            <div key={item.title} className="flex gap-4">
                                                <div className="w-16 h-16 bg-white rounded-lg overflow-hidden border border-[#8b5e3c]/10 shrink-0">
                                                    <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="text-black text-[13px] font-bold leading-tight">{item.title}</h4>
                                                    <p className="text-[#8b5e3c] text-[11px] font-bold mt-1">x{item.quantity} — ${item.usd}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-8 pt-8 border-t border-[#8b5e3c]/10 space-y-4">
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-black text-[11px] uppercase tracking-widest font-bold">
                                            <span>Subtotal</span>
                                            <span>${totalUsd.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-[#8b5e3c] text-[11px] font-bold">
                                            <span>Tasa BCV</span>
                                            <span>{bcvRate.toLocaleString()} Bs/$</span>
                                        </div>
                                    </div>

                                    <div className="bg-[#8b5e3c] p-5 rounded-2xl text-white shadow-xl shadow-[#8b5e3c]/10">
                                        <div className="flex justify-between items-center mb-1 text-[10px] font-bold uppercase tracking-widest opacity-60">
                                            <span>Total USD</span>
                                            <span>${totalUsd.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-xl font-['Playfair_Display'] font-bold">
                                            <span>Total Bs.</span>
                                            <span>{totalBs}</span>
                                        </div>
                                    </div>

                                    <p className="text-[9px] text-[#8b5e3c]/30 text-center italic uppercase leading-tight">
                                        * Envío asegurado y certificado de autenticidad incluido
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
