import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, X, MessageSquare, Zap, Target, ArrowRight } from 'lucide-react';

const PremiumModal = ({ isOpen, onClose }) => {
    const whatsappUrl = "https://wa.me/541162053677?text=Hola!%20Vengo%20de%20la%20demo%20Coffee%20House.%20Me%20interesa%20la%20consultoría%20de%20Quinta%20India%20Analytics%20para%20mi%20negocio.";

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-[100] transition-all"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-[101] px-4"
                    >
                        <div className="bg-[#fdfbf7] rounded-[40px] overflow-hidden shadow-2xl border border-[#c5a059]/30 relative">
                            {/* Decorative background elements */}
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#c5a059]/10 rounded-full blur-3xl" />
                            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#3d2b1f]/5 rounded-full blur-3xl" />

                            <div className="p-8 md:p-12 relative z-10 text-center">
                                <button
                                    onClick={onClose}
                                    className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 text-slate-400 hover:text-[#3d2b1f] transition-colors"
                                >
                                    <X size={20} />
                                </button>

                                <div className="inline-flex items-center justify-center w-20 h-20 bg-[#3d2b1f] rounded-3xl mb-8 shadow-xl shadow-[#3d2b1f]/20 transform rotate-3">
                                    <Star className="text-[#c5a059]" size={40} fill="#c5a059" />
                                </div>

                                <h2 className="text-3xl md:text-4xl font-black text-[#3d2b1f] leading-tight tracking-tight mb-6">
                                    Eleva tu marca con <span className="text-[#c5a059]">Quinta India</span>
                                </h2>

                                <p className="text-[#3d2b1f]/70 font-medium text-sm md:text-base leading-relaxed mb-10 max-w-sm mx-auto">
                                    No solo creamos sitios web hermosos; diseñamos experiencias de alto rendimiento que atraen clientes y analizan el comportamiento de tu negocio.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 text-left">
                                    <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-slate-100">
                                        <div className="p-2 bg-[#c5a059]/10 rounded-lg text-[#c5a059]">
                                            <Zap size={18} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-wider text-[#c5a059]">Efectividad</p>
                                            <p className="text-xs font-bold text-[#3d2b1f]">Carga Ultra Rápida</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-slate-100">
                                        <div className="p-2 bg-[#c5a059]/10 rounded-lg text-[#c5a059]">
                                            <Target size={18} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-wider text-[#c5a059]">Conversión</p>
                                            <p className="text-xs font-bold text-[#3d2b1f]">Análisis UX Pro</p>
                                        </div>
                                    </div>
                                </div>

                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full py-5 bg-[#3d2b1f] text-white rounded-[24px] font-black text-sm shadow-2xl hover:bg-[#4d3b2f] transition-all transform hover:scale-[1.02] flex items-center justify-center gap-3 uppercase tracking-wider"
                                >
                                    <MessageSquare size={18} />
                                    Hablar con un consultor
                                    <ArrowRight size={18} className="opacity-50" />
                                </a>

                                <p className="mt-6 text-[10px] font-black text-[#c5a059] uppercase tracking-[0.2em]">
                                    Diseño Exclusivo • Quinta India Analytics
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default PremiumModal;
