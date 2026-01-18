import React, { useState, useMemo, useEffect } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import {
    DollarSign, Calendar, TrendingUp,
    Clock, Layout, Download, Award, Lightbulb, CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';
import KpiCard from './KpiCard';

const Dashboard = ({ data }) => {
    const [selectedMonth, setSelectedMonth] = useState('Todos');
    const [isExporting, setIsExporting] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const displayData = useMemo(() => {
        if (!data) return [];
        if (selectedMonth === 'Todos') return data.metricasPorMes || [];

        const filteredBookings = data.rawBookings ? data.rawBookings.filter(b => b.mesAnio === selectedMonth) : [];
        const dailyData = [];
        for (let i = 1; i <= 31; i++) {
            const bookingsOfDay = filteredBookings.filter(b => b.day === i);
            dailyData.push({
                day: i,
                label: `Día ${i}`,
                ingresos: bookingsOfDay.reduce((acc, curr) => acc + curr.ingresos, 0),
                diasReservados: bookingsOfDay.reduce((acc, curr) => acc + curr.dias, 0),
            });
        }
        return dailyData;
    }, [selectedMonth, data]);

    const kpis = useMemo(() => {
        if (!data || !data.metricasPorMes) return { ingresos: 0, conversion: 0, promedioEstancia: 0, proximaOcupacion: 0 };
        const filteredMetrics = selectedMonth === 'Todos' ? data.metricasPorMes : data.metricasPorMes.filter(m => m.mes === selectedMonth);
        if (filteredMetrics.length === 0) return { ingresos: 0, conversion: 0, promedioEstancia: 0, proximaOcupacion: 0 };
        return {
            ingresos: filteredMetrics.reduce((acc, curr) => acc + curr.ingresos, 0),
            conversion: filteredMetrics.reduce((acc, curr) => acc + (curr.consultas || 0), 0) > 0 ? ((filteredMetrics.reduce((acc, curr) => acc + curr.cierres, 0) / filteredMetrics.reduce((acc, curr) => acc + (curr.consultas || 0), 0)) * 100).toFixed(1) : "0",
            promedioEstancia: filteredMetrics.reduce((acc, curr) => acc + curr.cierres, 0) > 0 ? (filteredMetrics.reduce((acc, curr) => acc + curr.diasReservados, 0) / filteredMetrics.reduce((acc, curr) => acc + curr.cierres, 0)).toFixed(1) : "0",
            proximaOcupacion: Math.max(...filteredMetrics.map(m => m.ocupacion || 0))
        };
    }, [selectedMonth, data]);

    const aiInsights = useMemo(() => {
        const insights = [];
        if (!kpis) return insights;
        if (parseFloat(kpis.proximaOcupacion) < 40) {
            insights.push({ title: "Ocupación", text: "Promoción sugerida para días libres.", type: "warning" });
        } else {
            insights.push({ title: "Rendimiento", text: "Alta ocupación. Ajustar tarifas.", type: "success" });
        }
        if (parseFloat(kpis.conversion) < 15) {
            insights.push({ title: "Ventas", text: "Revisar tiempos de respuesta.", type: "danger" });
        }
        return insights;
    }, [kpis]);

    const funnelData = useMemo(() => {
        if (!data || !data.funnel) return [];
        return [
            { value: data.funnel.consulta, name: 'Consulta', fill: '#6366f1' },
            { value: data.funnel.seguimiento, name: 'Seguimiento', fill: '#818cf8' },
            { value: data.funnel.enviada, name: 'Reserva', fill: '#a5b4fc' },
            { value: data.funnel.confirmado, name: 'Confirmado', fill: '#22c55e' },
        ];
    }, [data]);

    const handleExportPDF = async () => {
        setIsExporting(true);
        const { default: html2canvas } = await import('html2canvas');
        const { jsPDF } = await import('jspdf');
        try {
            const element = document.getElementById('dashboard-content');
            const canvas = await html2canvas(element, { scale: 1.5 });
            const imgData = canvas.toDataURL('image/jpeg', 0.9);
            const pdf = new jsPDF('p', 'mm', 'a4');
            pdf.addImage(imgData, 'JPEG', 10, 10, 190, (canvas.height * 190) / canvas.width);
            pdf.save(`Quinta_Analytics.pdf`);
        } catch (error) { console.error(error); }
        finally { setIsExporting(false); }
    };

    if (!isMounted) return null;

    return (
        <div className="space-y-4 md:space-y-8 pb-10 md:pb-20" id="dashboard-content">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/90 backdrop-blur-2xl p-4 md:p-8 rounded-[24px] md:rounded-[40px] shadow-sm border border-slate-200">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-indigo-600 rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0"><Layout className="text-white" size={20} /></div>
                    <div><h1 className="text-xl md:text-3xl font-black text-slate-900 tracking-tighter">Panel <span className="text-indigo-600">Pro</span></h1><p className="text-slate-400 font-bold text-[8px] md:text-[9px] uppercase tracking-widest">SISTEMA INTELIGENTE</p></div>
                </div>
                <div className="flex w-full md:w-auto items-center gap-2">
                    <button onClick={handleExportPDF} disabled={isExporting} className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-3 md:px-6 py-2.5 md:py-3 bg-slate-900 text-white rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-black shadow-xl disabled:opacity-50">
                        {isExporting ? "..." : <Download size={12} />} EXPORTAR
                    </button>
                    <div className="flex-1 md:flex-none flex items-center gap-1.5 bg-indigo-600 px-3 md:px-4 py-2.5 md:py-3 rounded-xl md:rounded-2xl shadow-lg">
                        <Calendar size={12} className="text-white" />
                        <select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} className="bg-transparent border-none text-white text-[9px] md:text-[10px] font-black outline-none w-full">
                            <option value="Todos" className="text-slate-900">TODO</option>
                            {data.meses && data.meses.map(m => <option key={m} value={m} className="text-slate-900">{m}</option>)}
                        </select>
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-6">
                <KpiCard title="Ingresos" value={`$${(kpis.ingresos / 1000).toFixed(0)}k`} desc="Total" icon={<DollarSign size={16} />} color="emerald" delay={0.1} />
                <KpiCard title="Ocupado" value={`${kpis.proximaOcupacion}%`} desc="Tasa" icon={<Calendar size={16} />} color="indigo" delay={0.2} />
                <KpiCard title="Cierres" value={`${kpis.conversion}%`} desc="Ratio" icon={<TrendingUp size={16} />} color="amber" delay={0.3} />
                <KpiCard title="Estadía" value={`${kpis.promedioEstancia}d`} desc="Prom" icon={<Clock size={16} />} color="blue" delay={0.4} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                <div className="lg:col-span-2 bg-white p-4 md:p-8 rounded-[24px] md:rounded-[32px] border border-slate-200 shadow-md">
                    <h3 className="text-sm md:text-xl font-black text-slate-900 mb-6 uppercase">Tendencias</h3>
                    <div className="w-full h-[250px] md:h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            {selectedMonth === 'Todos' ? (
                                <AreaChart data={displayData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="mes" axisLine={false} tickLine={false} fontSize={10} />
                                    <YAxis axisLine={false} tickLine={false} fontSize={10} />
                                    <Tooltip />
                                    <Area type="monotone" dataKey="ingresos" fill="#6366f1" fillOpacity={0.1} stroke="#6366f1" strokeWidth={3} />
                                </AreaChart>
                            ) : (
                                <BarChart data={displayData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={10} />
                                    <YAxis axisLine={false} tickLine={false} fontSize={10} />
                                    <Tooltip />
                                    <Bar dataKey="ingresos" fill="#6366f1" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            )}
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="bg-white p-4 md:p-8 rounded-[24px] md:rounded-[32px] border border-slate-200 shadow-md">
                    <h3 className="text-sm md:text-xl font-black text-slate-800 mb-6 text-center uppercase">Canales</h3>
                    <div className="w-full h-[200px] md:h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={data.fuentes} innerRadius={60} outerRadius={85} paddingAngle={8} dataKey="value" stroke="none">
                                    {data.fuentes.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                        {data.fuentes.map(f => (
                            <div key={f.name} className="flex justify-between items-center p-2 rounded-xl bg-slate-50 text-[9px] font-black"><span className="truncate">{f.name}</span><span className="text-indigo-600 ml-1">{f.value}%</span></div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                <div className="bg-white p-4 md:p-8 rounded-[24px] md:rounded-[32px] border border-slate-200 shadow-md">
                    <h3 className="text-sm md:text-lg font-black text-slate-900 mb-6 uppercase">Conversión</h3>
                    <div className="space-y-3">
                        {funnelData.map((step, i) => (
                            <div key={i}>
                                <div className="flex justify-between text-[9px] font-black mb-1 text-slate-500 uppercase"><span>{step.name}</span><span>{step.value}</span></div>
                                <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${(step.value / funnelData[0].value) * 100}%` }} style={{ backgroundColor: step.fill }} className="h-full rounded-full" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="bg-slate-950 p-4 md:p-8 rounded-[24px] md:rounded-[32px] shadow-2xl text-white relative overflow-hidden">
                    <div className="flex items-center gap-3 mb-6 relative z-10">
                        <div className="p-2 bg-white/10 rounded-xl border border-white/5"><Lightbulb className="text-indigo-400" size={20} /></div>
                        <h3 className="text-lg font-black tracking-tight">Estrategia AI</h3>
                    </div>
                    <div className="space-y-3 relative z-10">
                        {aiInsights.map((insight, i) => (
                            <div key={i} className="flex items-start gap-3 bg-white/5 p-3 rounded-2xl border border-white/5">
                                <CheckCircle2 size={14} className="text-indigo-400 mt-0.5 flex-shrink-0" />
                                <p className="text-[10px] text-slate-300 font-bold leading-relaxed">{insight.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
