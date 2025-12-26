import React from 'react';
import { motion } from 'framer-motion';

const WeatherOverlay = ({ weatherCode, isDay }) => {
    if (weatherCode === undefined) return null;

    // Rain: Codes 51-67, 80-82, 95-99
    const isRainy = (weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82) || (weatherCode >= 95);

    // Snow: Codes 71-77, 85-86
    const isSnowy = (weatherCode >= 71 && weatherCode <= 77) || (weatherCode >= 85 && weatherCode <= 86);

    // Cloudy: Codes 2, 3, 45, 48
    const isCloudy = weatherCode === 2 || weatherCode === 3 || weatherCode === 45 || weatherCode === 48;

    if (isRainy) return <RainOverlay />;
    if (isSnowy) return <SnowOverlay />;
    if (isCloudy) return <CloudOverlay />;

    return null;
};

const RainOverlay = () => {
    // Create drops
    const drops = Array.from({ length: 100 });
    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {drops.map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ y: -20, x: Math.random() * window.innerWidth }}
                    animate={{ y: window.innerHeight + 20 }}
                    transition={{
                        duration: Math.random() * 1 + 0.5,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 2
                    }}
                    className="absolute w-[2px] h-[15px] bg-blue-300/60 rounded-full"
                    style={{ left: Math.random() * 100 + '%' }}
                />
            ))}
        </div>
    );
};

const SnowOverlay = () => {
    const flakes = Array.from({ length: 50 });
    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {flakes.map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ y: -20, x: Math.random() * window.innerWidth }}
                    animate={{
                        y: window.innerHeight + 20,
                        x: Math.random() * window.innerWidth + (Math.random() - 0.5) * 100
                    }}
                    transition={{
                        duration: Math.random() * 5 + 3,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 5
                    }}
                    className="absolute w-2 h-2 bg-white/80 rounded-full blur-[1px]"
                    style={{ left: Math.random() * 100 + '%' }}
                />
            ))}
        </div>
    );
};

const CloudOverlay = () => {
    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            <motion.div
                initial={{ x: "-10%" }}
                animate={{ x: "110%" }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute top-10 left-0 w-[500px] h-[200px] bg-white/10 blur-[100px] rounded-full"
            />
            <motion.div
                initial={{ x: "-10%" }}
                animate={{ x: "110%" }}
                transition={{ duration: 80, repeat: Infinity, ease: "linear", delay: 10 }}
                className="absolute top-40 right-20 w-[600px] h-[250px] bg-white/5 blur-[80px] rounded-full"
            />
        </div>
    )
}

export default WeatherOverlay;
