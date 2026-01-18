import React, { useState, useEffect, Suspense, lazy } from 'react';
import ExcelUploader from './ExcelUploader';
import KpiCard from './KpiCard';
import { processExcelData } from '../../utils/dataParser';
import { LayoutDashboard, PlusCircle, AlertCircle, Info, ArrowRight, Sparkles, Star } from 'lucide-react';
import PremiumModal from './PremiumModal';

const Dashboard = lazy(() => import('./Dashboard'));

const exampleData = {
  meses: ['Ene', 'Feb', 'Mar'],
  metricasPorMes: [
    { mes: 'Ene', ingresos: 1850000, diasReservados: 26, consultas: 40, cierres: 8, ocupacion: 84, totalMes: 100 },
    { mes: 'Feb', ingresos: 600000, diasReservados: 10, consultas: 15, cierres: 3, ocupacion: 35, totalMes: 100 },
    { mes: 'Mar', ingresos: 300000, diasReservados: 5, consultas: 10, cierres: 1, ocupacion: 16, totalMes: 100 },
  ],
  fuentes: [
    { name: 'Instagram', value: 45, color: '#E1306C' },
    { name: 'Facebook', value: 25, color: '#1877F2' },
    { name: 'WhatsApp', value: 30, color: '#25D366' },
  ]
};

function App() {
  const [dashboardData, setDashboardData] = useState(exampleData);
  const [hasData, setHasData] = useState(true);
  const [showUploader, setShowUploader] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [error, setError] = useState(null);
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleDataLoaded = (rawData) => {
    try {
      const processed = processExcelData(rawData);
      if (processed && processed.metricasPorMes.length > 0) {
        setDashboardData(processed);
        setHasData(true);
        setShowUploader(false);
      }
    } catch (err) {
      console.error(err);
      setError("Error procesando el archivo Excel.");
    }
  };

  if (!isMounted) return null;

  return (
    <div className="min-h-[50vh] text-slate-950 font-sans pb-4">
      <main className="relative z-10 max-w-7xl mx-auto px-4 py-4 md:py-8">

        {/* Hero Section - Mobile Optimized */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="lg:col-span-2 bg-gradient-to-br from-slate-900 to-indigo-950 p-6 md:p-10 rounded-[32px] md:rounded-[40px] text-white shadow-2xl relative overflow-hidden flex flex-col justify-center">
            <div className="absolute top-0 right-0 w-64 md:w-80 h-64 md:h-80 bg-indigo-500/20 blur-[80px] md:blur-[100px] rounded-full -mr-10 -mt-10" />
            <div className="relative z-10 text-center md:text-left">
              <div className="flex items-center gap-2 mb-4 bg-white/10 w-fit px-4 py-1.5 rounded-full border border-white/10 mx-auto md:mx-0">
                <Sparkles size={12} className="text-indigo-400" />
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-indigo-300">Inteligencia de Negocio</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-black tracking-tighter leading-[1] mb-4">
                Control Total de tu <span className="text-indigo-400 italic">Quinta</span>
              </h1>
              <p className="text-slate-400 font-bold text-xs md:text-sm max-w-md leading-relaxed mb-6 mx-auto md:mx-0">
                Visualiza el rendimiento y optimiza tus ventas. Sube tus reportes para actualizar las métricas en tiempo real.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <button
                  onClick={() => setShowUploader(!showUploader)}
                  className="bg-white text-slate-950 px-6 py-3.5 rounded-2xl font-black text-xs hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-xl"
                >
                  {showUploader ? "CERRAR VENTANA" : "CARGAR NUEVO REPORTE"} <ArrowRight size={14} className={showUploader ? "rotate-90 transition-transform" : ""} />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Info - Mobile Optimized */}
          <div className="bg-white p-6 rounded-[32px] md:rounded-[40px] border border-slate-200 shadow-xl flex flex-col justify-between hidden md:flex">
            <div>
              <div className="bg-indigo-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-100">
                <LayoutDashboard className="text-white" size={24} />
              </div>
              <h2 className="text-xl font-black text-slate-900 tracking-tighter mb-2">Análisis de Datos</h2>
              <p className="text-slate-500 font-bold text-xs leading-relaxed">
                Actualmente visualizando <span className="text-indigo-600 font-black">Datos de Muestra</span>. Carga tu Excel para ver datos propios.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-400">
                <Info size={14} />
              </div>
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Demo Activa</span>
            </div>
          </div>
        </div>

        {showUploader && (
          <div className="mb-8">
            <ExcelUploader onDataLoaded={handleDataLoaded} />
          </div>
        )}

        <Suspense fallback={<div className="p-10 text-center font-black text-slate-400 uppercase tracking-widest text-[9px] animate-pulse">Iniciando Dashboard...</div>}>
          <Dashboard data={dashboardData} isInitialState={true} />
        </Suspense>

        <div className="mt-20 pt-8 border-t border-slate-200 text-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] opacity-40">
            Desarrollado por Quinta India Analytics
          </p>
        </div>
      </main>

      {/* Floating Marketing Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsPremiumModalOpen(true)}
        className="fixed bottom-6 right-6 z-[90] bg-[#3d2b1f] text-white pl-4 pr-6 py-4 rounded-full shadow-2xl flex items-center gap-3 border border-[#c5a059]/30 group"
      >
        <div className="w-10 h-10 bg-[#c5a059] rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
          <Star size={18} fill="white" className="text-white" />
        </div>
        <div className="text-left">
          <p className="text-[8px] font-black uppercase tracking-widest text-[#c5a059] leading-none mb-1">Crecimiento pro</p>
          <p className="text-xs font-black uppercase tracking-tight leading-none">Obtén una web premium</p>
        </div>
      </motion.button>

      <PremiumModal isOpen={isPremiumModalOpen} onClose={() => setIsPremiumModalOpen(false)} />
    </div>
  );
}

export default App;
