import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

const SearchBar = ({ onSearch }) => {
    const [city, setCity] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (city.trim()) {
            onSearch(city);
            setCity('');
        }
    };

    return (
        <motion.form
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="relative w-full max-w-lg mx-auto mb-10 z-50"
        >
            <motion.div
                animate={isFocused ? { scale: 1.02, textShadow: "0px 0px 8px rgba(255,255,255,0.5)" } : { scale: 1 }}
                className="relative transform transition-transform"
                whileHover={{ scale: 1.01 }}
            >
                <input
                    type="text"
                    placeholder="Search for a city..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className="w-full py-5 px-8 pl-14 rounded-full bg-white/80 backdrop-blur-3xl border-2 border-white/60 text-slate-800 placeholder-slate-400 shadow-[0_8px_32px_rgba(0,0,0,0.08)] focus:outline-none focus:bg-white focus:border-blue-400/50 focus:shadow-[0_15px_40px_rgba(59,130,246,0.15)] transition-all duration-300 font-bold text-lg tracking-wide"
                />
                <Search className={`absolute left-5 top-1/2 transform -translate-y-1/2 w-6 h-6 transition-colors duration-300 ${isFocused ? 'text-blue-500' : 'text-slate-400'}`} />

                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <motion.button
                        type="submit"
                        whileHover={{ scale: 1.1, backgroundColor: "#2563eb" }}
                        whileTap={{ scale: 0.9 }}
                        className="bg-blue-600 text-white p-2.5 rounded-full shadow-lg hover:shadow-blue-500/30 flex items-center justify-center transition-colors"
                    >
                        <Search className="w-4 h-4" />
                    </motion.button>
                </div>
            </motion.div>
        </motion.form>
    );
};

export default SearchBar;
