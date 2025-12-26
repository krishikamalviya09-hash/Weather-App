import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Wind, Droplets, Thermometer, CloudFog } from 'lucide-react';
import { getWeatherCodeLabel } from '../services/weatherService';

const WeatherCard = ({ weather, location }) => {
    if (!weather || !location) return null;

    const { current } = weather;
    const weatherCode = current.weather_code;

    const getIcon = (code) => {
        if (code === 0 || code === 1) return <Sun className="w-28 h-28 text-amber-500 drop-shadow-[0_10px_15px_rgba(245,158,11,0.3)] filter" />;
        if (code === 2 || code === 3) return <Cloud className="w-28 h-28 text-blue-400 drop-shadow-[0_10px_15px_rgba(96,165,250,0.3)] filter" />;
        if (code === 45 || code === 48) return <CloudFog className="w-28 h-28 text-blue-300 drop-shadow-md" />;
        if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return <CloudRain className="w-28 h-28 text-blue-600 drop-shadow-[0_10px_15px_rgba(37,99,235,0.3)]" />;
        if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return <CloudSnow className="w-28 h-28 text-sky-300 drop-shadow-[0_10px_15px_rgba(125,211,252,0.3)]" />;
        if (code >= 95) return <CloudLightning className="w-28 h-28 text-indigo-600 drop-shadow-[0_10px_15px_rgba(79,70,229,0.3)]" />;
        return <Cloud className="w-28 h-28 text-blue-400" />;
    };

    return (
        <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ y: -5, boxShadow: "0 30px 60px -12px rgba(50, 50, 93, 0.25)" }}
            transition={{ type: "spring", stiffness: 90, damping: 20 }}
            className="bg-white/60 backdrop-blur-2xl rounded-[2.5rem] p-10 text-blue-900 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] w-full mx-auto border border-white/80 relative overflow-hidden group hover:shadow-[0_30px_70px_-15px_rgba(59,130,246,0.15)] transition-shadow duration-500"
        >
            {/* Decorative gradient blob */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl group-hover:bg-blue-400/20 transition-colors duration-500"></div>

            <div className="flex flex-col items-center relative z-10">
                <div className="flex flex-col items-center mb-6">
                    <h2 className="text-3xl font-black tracking-tight text-center text-slate-800 mb-1">{location.name}</h2>
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-blue-100/50 rounded-full text-xs font-bold uppercase tracking-wider text-blue-700 border border-blue-200/50">{location.country}</span>
                    </div>
                    <p className="text-lg font-medium text-slate-500 mt-4 bg-white/40 px-4 py-1 rounded-xl">{new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
                </div>

                <motion.div
                    animate={{ y: [0, -15, 0], rotate: [0, 2, -2, 0] }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{
                        y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
                        rotate: { repeat: Infinity, duration: 6, ease: "easeInOut" }
                    }}
                    className="my-6 cursor-pointer"
                >
                    {getIcon(weatherCode)}
                </motion.div>

                <div className="flex flex-col items-center mb-8">
                    <div className="text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-slate-700 to-slate-900 drop-shadow-sm">
                        {Math.round(current.temperature_2m)}°
                    </div>
                    <div className="text-2xl font-bold text-blue-600 mt-2 bg-blue-50/50 px-6 py-2 rounded-2xl border border-blue-100/50">
                        {getWeatherCodeLabel(weatherCode)}
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-3 w-full">
                    <StatsCard
                        icon={<Wind className="w-5 h-5 text-blue-500" />}
                        label="Wind"
                        value={`${current.wind_speed_10m} km/h`}
                    />
                    <StatsCard
                        icon={<Droplets className="w-5 h-5 text-blue-500" />}
                        label="Humidity"
                        value={`${current.relative_humidity_2m}%`}
                    />
                    <StatsCard
                        icon={<Thermometer className="w-5 h-5 text-blue-500" />}
                        label="Feels Like"
                        value={`${Math.round(current.apparent_temperature)}°`}
                    />
                </div>
            </div>
        </motion.div>
    );
};

const StatsCard = ({ icon, label, value }) => (
    <div className="flex flex-col items-center bg-white/50 p-4 rounded-3xl border border-white/60 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 hover:bg-white/80 group cursor-default">
        <div className="bg-blue-50 p-2 rounded-full mb-2 group-hover:bg-blue-100 transition-colors">
            {icon}
        </div>
        <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-1">{label}</span>
        <span className="text-sm font-bold text-slate-800 text-center">{value}</span>
    </div>
);

export default WeatherCard;
