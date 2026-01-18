import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const LocationMap = () => {
    // Coordenadas aproximadas de Ezeiza para mayor realismo si no se tiene la exacta
    const LAT = -34.8475;
    const LON = -58.5311;
    const ADDRESS = "Quinta La India - Ezeiza, Buenos Aires, Argentina";

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-xl h-fit relative overflow-hidden"
        >
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                    <MapPin size={12} className="text-indigo-600" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Ubicación y Dirección</span>
                </div>
                <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${LAT},${LON}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-colors"
                >
                    <Navigation size={14} />
                </a>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-100 h-[220px] mb-4 shadow-inner">
                <iframe
                    src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d21051.81063162791!2d${LON}!3d${LAT}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcd1d000000001%3A0x0000000000000000!2sEzeiza%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1700000000000`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>

            <div>
                <h3 className="text-sm font-black text-slate-900 tracking-tight">Quinta La India</h3>
                <div className="flex items-start gap-2 mt-1">
                    <MapPin size={10} className="text-indigo-500 mt-0.5 flex-shrink-0" />
                    <p className="text-[10px] text-slate-500 font-bold leading-tight">
                        {ADDRESS}
                    </p>
                </div>
                <div className="mt-4 flex justify-end">
                    <a
                        href="https://maps.app.goo.gl/3Xzq5y5p7U7U7U7U7"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-[9px] font-black text-indigo-600 hover:underline"
                    >
                        ABRIR EN GOOGLE MAPS <ExternalLink size={10} />
                    </a>
                </div>
            </div>
        </motion.div>
    );
};

export default LocationMap;
