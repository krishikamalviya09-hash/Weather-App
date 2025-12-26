import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning, CloudFog } from 'lucide-react';

const Forecast = ({ forecast }) => {
    if (!forecast || !forecast.daily) return null;

    const { time, weather_code, temperature_2m_max, temperature_2m_min } = forecast.daily;

    const getIcon = (code) => {
        if (code === 0 || code === 1) return <Sun className="w-8 h-8 text-amber-500 drop-shadow-sm" />;
        if (code === 2 || code === 3) return <Cloud className="w-8 h-8 text-blue-400 drop-shadow-sm" />;
        if (code === 45 || code === 48) return <CloudFog className="w-8 h-8 text-blue-300" />;
        if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return <CloudRain className="w-8 h-8 text-blue-500" />;
        if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return <CloudSnow className="w-8 h-8 text-sky-300" />;
        if (code >= 95) return <CloudLightning className="w-8 h-8 text-indigo-500" />;
        return <Cloud className="w-8 h-8 text-blue-400" />;
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
            className="w-full bg-white/60 backdrop-blur-2xl rounded-[2.5rem] p-8 border border-white/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] h-full min-h-[500px] flex flex-col"
        >
            <div className="flex items-center justify-between mb-8 pl-2">
                <h3 className="text-2xl font-black text-slate-800 tracking-tight">7-Day Forecast</h3>
                <span className="px-3 py-1 bg-blue-50 rounded-full text-xs font-bold text-blue-400 uppercase tracking-widest">Upcoming</span>
            </div>

            <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                {time.map((date, index) => {
                    if (index === 0) return null; // Skip today
                    const dateObj = new Date(date);
                    const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
                    const shortDate = dateObj.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });

                    return (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{ scale: 1.03, backgroundColor: "rgba(255, 255, 255, 0.6)" }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ delay: 0.1 * index }}
                            key={date}
                            className="flex items-center justify-between bg-white/40 p-4 rounded-3xl shadow-sm border border-white/50 group cursor-pointer"
                        >
                            <div className="flex flex-col w-24">
                                <span className="font-bold text-slate-700 text-lg group-hover:text-blue-700 transition-colors">{dayName}</span>
                                <span className="text-xs font-semibold text-slate-400">{shortDate}</span>
                            </div>

                            <div className="flex items-center justify-center flex-1">
                                <motion.div
                                    whileHover={{ rotate: 10, scale: 1.1 }}
                                    className="bg-white/80 p-2 rounded-2xl shadow-sm group-hover:shadow-md transition-shadow"
                                >
                                    {getIcon(weather_code[index])}
                                </motion.div>
                            </div>

                            <div className="flex gap-4 items-center justify-end min-w-[6rem]">
                                <div className="text-right">
                                    <span className="block text-2xl font-bold text-slate-800">{Math.round(temperature_2m_max[index])}°</span>
                                    <span className="block text-xs font-semibold text-slate-400 text-right">High</span>
                                </div>
                                <div className="w-px h-8 bg-slate-200"></div>
                                <div className="text-right">
                                    <span className="block text-xl font-semibold text-slate-500">{Math.round(temperature_2m_min[index])}°</span>
                                    <span className="block text-xs font-semibold text-slate-300 text-right">Low</span>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
};

export default Forecast;
