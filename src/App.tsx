import React, { useState, useEffect, useCallback } from 'react';
import { CityLocation, WeatherData } from './types/weather';
import {
  DEFAULT_CITY,
  fetchWeatherData,
  getConditionInfo,
  reverseGeocodeCoords,
} from './services/weatherApi';
import { Header } from './components/Header';
import { SavedCitiesBar } from './components/SavedCitiesBar';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { PracticalIndicators } from './components/PracticalIndicators';
import { HourlyForecast } from './components/HourlyForecast';
import { DailyForecast } from './components/DailyForecast';
import { AiAdviceCard } from './components/AiAdviceCard';
import { RewardedAdModal } from './components/RewardedAdModal';
import { BottomAdBanner } from './components/BottomAdBanner';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { SplashScreen } from './components/SplashScreen';
import { Loader2, AlertCircle, RefreshCw, WifiOff } from 'lucide-react';

const SAVED_CITIES_STORAGE_KEY = 'clima_al_instante_saved_cities_v1';

export default function App() {
  // Current active city: Defaults to "Ciudad de Panamá"
  const [currentCity, setCurrentCity] = useState<CityLocation>(DEFAULT_CITY);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(true);

  // Initial Splash Screen timer (runs only once when app opens or reloads)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowSplash(false);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, []);

  // Saved Favorite Cities (max 5 in localStorage)
  const [savedCities, setSavedCities] = useState<CityLocation[]>(() => {
    try {
      const stored = localStorage.getItem(SAVED_CITIES_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed.slice(0, 5);
      }
    } catch (e) {
      console.warn('Error reading saved cities:', e);
    }
    return [DEFAULT_CITY];
  });

  // Rewarded Ad Modal State
  const [isAdOpen, setIsAdOpen] = useState(false);

  // Privacy Policy Modal State
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  // Online / Offline Network Status Detection for PWA
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // AI Weather Advice State
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Sync saved cities to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SAVED_CITIES_STORAGE_KEY, JSON.stringify(savedCities));
    } catch (e) {
      console.warn('Error saving cities:', e);
    }
  }, [savedCities]);

  // Load weather for active city
  const loadWeather = useCallback(async (city: CityLocation, isBackgroundRefresh = false) => {
    if (isBackgroundRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setErrorMessage(null);

    try {
      const data = await fetchWeatherData(city);
      setWeatherData(data);
      // Reset AI advice when switching cities
      setAiAdvice(null);
      setAiError(null);
    } catch (err: any) {
      console.error('Error fetching weather data:', err);
      setErrorMessage(
        err?.message || 'Error al conectar con el servicio meteorológico. Verifica tu conexión.'
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadWeather(currentCity);
  }, [currentCity, loadWeather]);

  // Favorite toggle logic
  const isCurrentCitySaved = savedCities.some(
    (c) =>
      Math.abs(c.latitude - currentCity.latitude) < 0.05 &&
      Math.abs(c.longitude - currentCity.longitude) < 0.05
  );

  const handleToggleFavorite = () => {
    if (isCurrentCitySaved) {
      setSavedCities((prev) =>
        prev.filter(
          (c) =>
            Math.abs(c.latitude - currentCity.latitude) >= 0.05 ||
            Math.abs(c.longitude - currentCity.longitude) >= 0.05
        )
      );
    } else {
      if (savedCities.length >= 5) {
        alert('Has alcanzado el límite de 5 ciudades guardadas. Elimina una para añadir esta.');
        return;
      }
      setSavedCities((prev) => [...prev, currentCity]);
    }
  };

  const handleSaveCurrentCity = () => {
    if (savedCities.length >= 5) {
      alert('Máximo 5 ciudades favoritas guardadas.');
      return;
    }
    if (!isCurrentCitySaved) {
      setSavedCities((prev) => [...prev, currentCity]);
    }
  };

  const handleRemoveCity = (cityId: string | number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedCities((prev) => prev.filter((c) => c.id !== cityId));
  };

  const handleSelectCity = (city: CityLocation) => {
    setCurrentCity(city);
  };

  // Browser Geolocation GPS Handler
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Tu navegador no soporta geolocalización por GPS.');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const detectedCity = await reverseGeocodeCoords(latitude, longitude);
          setCurrentCity(detectedCity);
        } catch (e) {
          console.error('Error detecting location:', e);
          setCurrentCity({
            id: `gps_${latitude.toFixed(4)}_${longitude.toFixed(4)}`,
            name: 'Mi ubicación actual',
            country: '',
            latitude,
            longitude,
          });
        } finally {
          setIsLocating(false);
        }
      },
      (geoError) => {
        setIsLocating(false);
        console.warn('Geolocation error:', geoError);
        let msg = 'No se pudo obtener tu ubicación actual.';
        if (geoError.code === geoError.PERMISSION_DENIED) {
          msg = 'Permiso de ubicación denegado. Permite el acceso GPS en tu navegador.';
        } else if (geoError.code === geoError.POSITION_UNAVAILABLE) {
          msg = 'Ubicación GPS no disponible en este momento.';
        }
        alert(msg);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  // Request AI Weather Advice via Server-Side Gemini
  const fetchAiAdvice = async () => {
    if (!weatherData) return;
    setIsAiLoading(true);
    setAiError(null);

    try {
      const response = await fetch('/api/weather-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          city: weatherData.city.name,
          country: weatherData.city.country,
          temperature: weatherData.current.temperature,
          apparentTemperature: weatherData.current.apparentTemperature,
          humidity: weatherData.current.humidity,
          windSpeed: weatherData.current.windSpeed,
          uvIndex: weatherData.current.uvIndex,
          rainProbability: weatherData.current.precipitationProbability,
          condition: weatherData.current.weatherCode,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || 'Error al comunicarse con el servidor de IA.');
      }

      const data = await response.json();
      setAiAdvice(data.advice);
    } catch (err: any) {
      console.error('AI Advice Error:', err);
      setAiError(
        err?.message || 'No fue posible obtener el consejo meteorológico. Inténtalo de nuevo.'
      );
    } finally {
      setIsAiLoading(false);
    }
  };

  // Rewarded Ad completion handler
  const handleAdCompleted = () => {
    setIsAdOpen(false);
    fetchAiAdvice();
  };

  const conditionInfo = weatherData
    ? getConditionInfo(weatherData.current.weatherCode, weatherData.current.isDay)
    : getConditionInfo(0, true);
  const isNight = weatherData ? !weatherData.current.isDay : false;

  return (
    <div
      className={`relative min-h-screen bg-gradient-to-br ${conditionInfo.pageBg} text-white flex flex-col font-sans selection:bg-white/30 selection:text-white transition-all duration-700 overflow-x-hidden`}
    >
      {/* Initial Animated Splash Screen (2.0s on first load/reload only) */}
      <SplashScreen isVisible={showSplash} />

      {/* Dynamic Luminous Sky Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-0">
        <div
          className={`absolute -top-24 -right-20 w-80 h-80 rounded-full blur-3xl transition-colors duration-700 ${conditionInfo.orbTop}`}
        />
        <div
          className={`absolute top-1/3 -left-24 w-72 h-72 rounded-full blur-3xl transition-colors duration-700 ${conditionInfo.orbBottom}`}
        />
        {isNight && (
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.85) 1px, transparent 1px), radial-gradient(rgba(199,210,254,0.7) 1.5px, transparent 1.5px)',
              backgroundSize: '48px 48px, 84px 84px',
              backgroundPosition: '0 0, 24px 36px',
            }}
          />
        )}
      </div>

      {/* Main Container - Mobile First Max Width */}
      <main className="relative z-10 w-full max-w-md mx-auto px-3.5 sm:px-4 flex-1 flex flex-col space-y-2 sm:space-y-3 pb-24">
        {/* Header with Search & GPS */}
        <Header
          onSelectCity={handleSelectCity}
          onUseCurrentLocation={handleUseCurrentLocation}
          isLocating={isLocating}
        />

        {/* Saved Favorite Cities Bar */}
        <SavedCitiesBar
          savedCities={savedCities}
          currentCity={currentCity}
          onSelectCity={handleSelectCity}
          onRemoveCity={handleRemoveCity}
          onSaveCurrentCity={handleSaveCurrentCity}
          isCurrentCitySaved={isCurrentCitySaved}
        />

        {/* Content Area */}
        {isLoading ? (
          <div className="my-6 py-16 px-6 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/30 shadow-[0_12px_36px_rgba(15,23,42,0.2)] flex flex-col items-center justify-center space-y-3">
            <Loader2 className="w-8 h-8 text-amber-200 animate-spin" />
            <p className="text-xs text-white/90 font-semibold">
              Consultando Open-Meteo para {currentCity.name}...
            </p>
          </div>
        ) : errorMessage ? (
          <div className="p-5 rounded-3xl bg-rose-500/25 backdrop-blur-xl border border-white/30 shadow-lg text-center space-y-2.5 my-4">
            <AlertCircle className="w-8 h-8 text-rose-200 mx-auto" />
            <h3 className="text-sm font-bold text-white">No se pudo cargar el clima</h3>
            <p className="text-xs text-white/90 max-w-xs mx-auto">{errorMessage}</p>
            <button
              onClick={() => loadWeather(currentCity)}
              className="px-3.5 py-1.5 bg-white/25 hover:bg-white/35 border border-white/40 text-white rounded-xl text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              Reintentar
            </button>
          </div>
        ) : weatherData ? (
          <div className="space-y-2 sm:space-y-2.5 animate-in fade-in duration-200">
            {/* 1. Real Weather Hero Card */}
            <CurrentWeatherCard
              weather={weatherData}
              onRefresh={() => loadWeather(currentCity, true)}
              isRefreshing={isRefreshing}
              isFavorite={isCurrentCitySaved}
              onToggleFavorite={handleToggleFavorite}
            />

            {/* 2. Practical Indicators (Local, zero AI) */}
            <PracticalIndicators indicators={weatherData.indicators} />

            {/* 3. AI Weather Assistant (Protected by Rewarded Ad) */}
            <AiAdviceCard
              weather={weatherData}
              onRequestAd={() => setIsAdOpen(true)}
              advice={aiAdvice}
              isLoading={isAiLoading}
              error={aiError}
              onRegenerate={() => setIsAdOpen(true)}
            />

            {/* 4. Hourly Forecast (Next 12 Hours) */}
            <HourlyForecast hourly={weatherData.hourly} />

            {/* 5. 7-Day Extended Forecast */}
            <DailyForecast daily={weatherData.daily} />
          </div>
        ) : null}

        {/* Discreet Footer with Privacy Policy */}
        <footer className="pt-2 pb-2 text-center text-white/80">
          <button
            onClick={() => setIsPrivacyOpen(true)}
            className="text-[11px] font-medium text-white/90 hover:text-white transition-colors underline underline-offset-2 cursor-pointer inline-flex items-center gap-1 drop-shadow-[0_1px_2px_rgba(15,23,42,0.3)]"
          >
            Política de Privacidad
          </button>
          <p className="text-[10px] text-white/75 mt-0.5">
            Clima Studio PWA • Funciona sin conexión
          </p>
        </footer>
      </main>

      {/* Offline Status Toast */}
      {!isOnline && (
        <div className="fixed top-2 left-4 right-4 z-50 max-w-xs mx-auto flex items-center justify-center gap-1.5 py-1 px-3 rounded-full bg-amber-500/90 text-slate-950 text-[11px] font-bold shadow-lg backdrop-blur-sm animate-in fade-in">
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span>Modo sin conexión • Datos en caché</span>
        </div>
      )}

      {/* Rewarded Ad Modal */}
      <RewardedAdModal
        isOpen={isAdOpen}
        onAdCompleted={handleAdCompleted}
        onClose={() => setIsAdOpen(false)}
      />

      {/* Privacy Policy Modal */}
      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />

      {/* Mandatory Fixed 60px Bottom Ad Banner */}
      <BottomAdBanner />
    </div>
  );
}
