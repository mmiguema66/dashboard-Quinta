import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle } from 'lucide-react';

const KpiCard = ({ title, value, desc, icon, color, delay = 0, tooltip }) => {
    const [showTooltip, setShowTooltip] = useState(false);

    const colorSchemes = {
        indigo: {
            bg: 'bg-indigo-600',
            lightBg: 'bg-indigo-50',
            text: 'text-indigo-600',
            border: 'border-indigo-200',
            shadow: 'shadow-indigo-100'
        },
        emerald: {
            bg: 'bg-emerald-600',
            lightBg: 'bg-emerald-50',
            text: 'text-emerald-600',
            border: 'border-emerald-200',
            shadow: 'shadow-emerald-100'
        },
        amber: {
            bg: 'bg-amber-600',
            lightBg: 'bg-amber-50',
            text: 'text-amber-600',
            border: 'border-amber-200',
            shadow: 'shadow-amber-100'
        },
        blue: {
            bg: 'bg-blue-600',
            lightBg: 'bg-blue-50',
            text: 'text-blue-600',
            border: 'border-blue-200',
            shadow: 'shadow-blue-100'
        }
    };

    const scheme = colorSchemes[color] || colorSchemes.indigo;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay, duration: 0.5, type: 'spring' }}
            whileHover={{ y: -5 }}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            className={`relative bg-white p-4 md:p-7 rounded-[24px] md:rounded-[40px] border-2 ${scheme.border} flex items-center gap-3 md:gap-6 shadow-md hover:shadow-xl transition-all cursor-default group`}
        >
            <div className={`p-3 md:p-5 rounded-xl md:rounded-2xl ${scheme.bg} text-white shadow-lg ${scheme.shadow} group-hover:scale-110 transition-transform flex-shrink-0`}>
                {icon}
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 md:mb-1.5">
                    <p className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none truncate">{title}</p>
                    <HelpCircle size={10} className="text-slate-300 hidden md:block" />
                </div>
                <h4 className="text-lg md:text-3xl font-black text-slate-900 leading-none mb-1 md:mb-1.5 tracking-tighter truncate">{value}</h4>
                <p className="text-[9px] md:text-[11px] text-slate-500 font-bold leading-none">{desc}</p>
            </div>

            <AnimatePresence>
                {showTooltip && tooltip && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 p-4 bg-slate-900 text-white text-[11px] font-medium rounded-2xl shadow-2xl pointer-events-none"
                    >
                        {tooltip}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-900" />
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default KpiCard;
