import React, { useState, useEffect } from 'react';
import { getCityCoordinates, getWeather } from './services/weatherService';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';
import SearchBar from './components/SearchBar';
import WeatherOverlay from './components/WeatherOverlay';
import { Loader2, CloudSun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SunnyBg from './assets/images/sunny.png';
import CloudyBg from './assets/images/cloudy.png';
import RainyBg from './assets/images/rainy.png';
import SnowyBg from './assets/images/snowy.png';

// Theme Configuration
const THEMES = {
  SEARCH: 'bg-gradient-to-br from-blue-50 to-indigo-50',
  CLEAR: 'bg-cover bg-center bg-no-repeat',
  CLOUDY: 'bg-cover bg-center bg-no-repeat',
  RAIN: 'bg-cover bg-center bg-no-repeat',
  SNOW: 'bg-cover bg-center bg-no-repeat',
  STORM: 'bg-gradient-to-br from-slate-200 to-gray-200',
  NIGHT: 'bg-gradient-to-br from-indigo-100 to-white',
};

function App() {
  const [weather, setWeather] = useState(null);
  const [location, setLocation] = useState({ name: 'Bhopal', country: 'India', lat: 23.25, lon: 77.41 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bgClass, setBgClass] = useState(THEMES.CLEAR);
  const [bgImage, setBgImage] = useState(SunnyBg);
  const [currentWeatherCode, setCurrentWeatherCode] = useState(0);

  const fetchWeather = async (loc) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getWeather(loc.lat, loc.lon);
      setWeather(data);
      setCurrentWeatherCode(data.current.weather_code);
      updateTheme(data.current.weather_code, data.current.is_day);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(location);
  }, []);

  const handleSearch = async (city) => {
    try {
      setLoading(true);
      setError(null);
      const coords = await getCityCoordinates(city);
      if (coords) {
        const newLocation = {
          name: coords.name,
          country: coords.country,
          lat: coords.latitude,
          lon: coords.longitude
        };
        setLocation(newLocation);
        fetchWeather(newLocation);
      } else {
        setError('City not found. Please try another location.');
        setLoading(false);
      }
    } catch (err) {
      setError('Error searching for city.');
      setLoading(false);
    }
  };

  const updateTheme = (code, isDay) => {
    if (!isDay) {
      setBgClass(THEMES.NIGHT);
      setBgImage(null);
      return;
    }

    // Default to sunny if nothing matches
    setBgClass(THEMES.CLEAR);
    setBgImage(SunnyBg);

    if (code === 0 || code === 1) { // Sunny/Clear
      setBgImage(SunnyBg);
    }
    else if (code === 2 || code === 3 || code === 45 || code === 48) { // Cloudy
      setBgImage(CloudyBg);
    }
    else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) { // Rain / Storm
      setBgImage(RainyBg);
    }
    else if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) { // Snow
      setBgImage(SnowyBg);
    }
  };

  return (
    <div
      className={`min-h-screen w-full transition-all duration-1000 flex flex-col items-center py-12 px-6 font-sans text-blue-900 ${bgClass}`}
      style={bgImage ? { backgroundImage: `url(${bgImage})` } : {}}
    >
      {/* Dynamic Background Animation Overlay */}
      <WeatherOverlay weatherCode={currentWeatherCode} isDay={weather?.current?.isDay !== 0} />

      {/* Overlay for better text readability on images */}
      {bgImage && <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px] z-0"></div>}

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl flex flex-col items-center z-10"
      >
        <div className="flex items-center gap-3 mb-10 drop-shadow-md">
          <div className="bg-white/80 p-3 rounded-2xl shadow-lg border border-white/50">
            <CloudSun className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-5xl font-black text-blue-800 tracking-tight drop-shadow-sm">SkyCast</h1>
        </div>

        <SearchBar onSearch={handleSearch} />

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-64 text-blue-800 backdrop-blur-sm bg-white/30 rounded-3xl p-10 shadow-xl border border-white/50"
            >
              <Loader2 className="w-16 h-16 animate-spin mb-6 text-blue-500" />
              <p className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Loading Forecast...</p>
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-red-50/90 backdrop-blur-xl p-8 rounded-3xl text-red-600 text-center border-2 border-red-100 shadow-[0_20px_50px_rgba(239,68,68,0.15)] max-w-md w-full"
            >
              <p className="font-bold mb-2 text-xl">Unable to find location</p>
              <p className="font-medium opacity-80">{error}</p>
            </motion.div>
          ) : (
            <div className="w-full flex flex-col lg:flex-row gap-8 items-start justify-center mt-4">
              <div className="w-full lg:w-5/12">
                <WeatherCard weather={weather} location={location} />
              </div>
              <div className="w-full lg:w-7/12">
                <Forecast forecast={weather} />
              </div>
            </div>
          )}
        </AnimatePresence>

      </motion.div>

      <div className="fixed bottom-6 right-6 z-10">
        <span className="text-blue-900/60 text-xs font-bold bg-white/60 px-4 py-2 rounded-full backdrop-blur-md shadow-lg border border-white/40 hover:bg-white/80 transition-colors cursor-help">
          Powered by OpenMeteo
        </span>
      </div>
    </div>
  );
}

export default App;
