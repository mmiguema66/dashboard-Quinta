import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer, MapPin, CalendarDays } from 'lucide-react';
import { motion } from 'framer-motion';

const WeatherCard = () => {
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState([]);
    const [loading, setLoading] = useState(true);

    const LAT = -34.8475;
    const LON = -58.5311;

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const response = await fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
                );
                const data = await response.json();
                setWeather(data.current);

                const daily = data.daily;
                const dailyForecast = daily.time.map((time, index) => ({
                    date: new Date(time).toLocaleDateString('es-ES', { weekday: 'short' }),
                    dayNum: new Date(time).getDate(),
                    max: Math.round(daily.temperature_2m_max[index]),
                    min: Math.round(daily.temperature_2m_min[index]),
                    code: daily.weather_code[index]
                }));
                setForecast(dailyForecast);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching weather:", error);
                setLoading(false);
            }
        };

        fetchWeather();
    }, []);

    const getWeatherIcon = (code, size = 48) => {
        if (code === 0) return <Sun className="text-amber-400" size={size} />;
        if (code <= 3) return <Cloud className="text-slate-300" size={size} />;
        if (code >= 51) return <CloudRain className="text-blue-300" size={size} />;
        return <Sun className="text-amber-400" size={size} />;
    };

    if (loading) {
        return (
            <div className="bg-slate-900 p-6 rounded-[32px] h-[350px] flex items-center justify-center">
                <div className="animate-pulse text-slate-500 font-black text-[9px] uppercase tracking-widest">Calculando Clima...</div>
            </div>
        );
    }

    if (!weather) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-slate-900 p-5 md:p-6 rounded-[32px] shadow-2xl text-white h-fit relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-[40px] rounded-full -mr-10 -mt-10" />

            <div className="relative z-10">
                <div className="flex justify-between items-center mb-5">
                    <div className="flex items-center gap-2">
                        <MapPin size={10} className="text-indigo-400" />
                        <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400">Pronóstico Ezeiza</span>
                    </div>
                    <div className="px-2 py-0.5 bg-white/5 rounded-full border border-white/5 text-[8px] font-black text-indigo-300">LIVE</div>
                </div>

                <div className="flex items-center gap-4 mb-6 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <div className="p-2.5 bg-white/5 rounded-xl border border-white/10">
                        {getWeatherIcon(weather.weather_code, 28)}
                    </div>
                    <div>
                        <div className="flex items-start gap-0.5">
                            <span className="text-4xl font-black tracking-tighter italic">
                                {Math.round(weather.temperature_2m)}°
                            </span>
                            <span className="text-indigo-400 font-black text-[10px] pt-1">C</span>
                        </div>
                        <p className="text-[9px] font-bold text-slate-400 mt-0.5">Sensa: {Math.round(weather.apparent_temperature)}°</p>
                    </div>
                    <div className="ml-auto divide-x divide-white/10 flex">
                        <div className="px-3 text-center">
                            <Droplets size={12} className="text-blue-400 mx-auto mb-1" />
                            <p className="text-[8px] font-black">{weather.relative_humidity_2m}%</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 mb-3">
                    <CalendarDays size={10} className="text-indigo-400" />
                    <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 font-sans">Semana Próxima</span>
                </div>

                {/* Scroll Horizontal en Mobile */}
                <div className="flex md:grid md:grid-cols-7 gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
                    {forecast.map((day, i) => (
                        <div key={i} className={`flex-shrink-0 w-16 md:w-auto flex flex-col items-center p-2 rounded-xl border ${i === 0 ? 'bg-indigo-600/20 border-indigo-500/30' : 'bg-white/5 border-white/5'}`}>
                            <span className="text-[7px] font-black text-slate-400 uppercase mb-0.5">{day.date}</span>
                            <span className="text-[9px] font-black text-white mb-2">{day.dayNum}</span>
                            {getWeatherIcon(day.code, 14)}
                            <div className="mt-2 text-center">
                                <p className="text-[9px] font-black leading-none">{day.max}°</p>
                                <p className="text-[7px] font-bold text-slate-500">{day.min}°</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[7px] font-black text-slate-500 uppercase tracking-widest">
                <span>API Real-Time</span>
                <Thermometer size={10} />
            </div>
        </motion.div>
    );
};

export default WeatherCard;
