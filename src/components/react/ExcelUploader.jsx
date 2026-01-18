import React, { useCallback, useRef, useState, useEffect } from 'react';
import { Upload } from 'lucide-react';
import { motion } from 'framer-motion';

const ExcelUploader = ({ onDataLoaded }) => {
    const fileInputRef = useRef(null);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const handleFileUpload = useCallback((e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (evt) => {
            try {
                const XLSX = await import('xlsx');
                const bstr = evt.target.result;
                const wb = XLSX.read(bstr, { type: 'binary' });

                const allSheetsData = {};
                wb.SheetNames.forEach(name => {
                    allSheetsData[name] = XLSX.utils.sheet_to_json(wb.Sheets[name], { header: 1 });
                });

                onDataLoaded(allSheetsData);
            } catch (err) {
                console.error("Error al leer el archivo:", err);
                alert("No se pudo leer el archivo. Asegúrate de que sea un Excel válido.");
            }
        };
        reader.readAsBinaryString(file);
    }, [onDataLoaded]);

    const handleClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    if (!isMounted) return null;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/90 backdrop-blur-xl border border-white/80 p-6 rounded-[32px] shadow-2xl shadow-indigo-500/10 mb-8 max-w-lg mx-auto"
        >
            <div
                onClick={handleClick}
                className="flex flex-col items-center justify-center border-2 border-dashed border-indigo-200 rounded-[28px] p-8 hover:border-indigo-500 hover:bg-indigo-50/30 transition-all group cursor-pointer relative"
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    accept=".xlsx, .xls, .csv"
                    onChange={handleFileUpload}
                    className="hidden"
                />
                <div className="bg-indigo-600 p-4 rounded-3xl mb-4 shadow-xl shadow-indigo-200 group-hover:scale-110 transition-transform">
                    <Upload className="text-white" size={32} />
                </div>
                <h3 className="text-lg font-black text-slate-900 leading-tight">Cargar Reporte de Quinta</h3>
                <p className="text-sm font-bold text-slate-400 mt-2 text-center px-4">
                    Selecciona tu Excel.
                </p>
                <div className="mt-6 px-4 py-2 bg-white rounded-full text-[10px] font-black text-indigo-600 uppercase tracking-widest border border-indigo-100 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    Haga clic aquí para subir
                </div>
            </div>
        </motion.div>
    );
};

export default ExcelUploader;
