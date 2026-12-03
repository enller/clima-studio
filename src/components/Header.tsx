import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Navigation, X, Loader2, CloudSun } from 'lucide-react';
import { CityLocation } from '../types/weather';
import { searchCities } from '../services/weatherApi';

import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  onSelectCity: (city: CityLocation) => void;
  onUseCurrentLocation: () => void;
  isLocating: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onSelectCity,
  onUseCurrentLocation,
  isLocating,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CityLocation[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Debounced geocoding search
  useEffect(() => {
    if (!query.trim() || query.trim().length < 2) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const cities = await searchCities(query);
        setResults(cities);
        setIsOpen(true);
      } catch (err) {
        console.error('Search error:', err);
        setResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [query]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (city: CityLocation) => {
    onSelectCity(city);
    setQuery('');
    setIsOpen(false);
  };

  return (
    <header className="w-full pt-2 pb-1">
      {/* Top Branding Bar */}
      <div className="flex items-center justify-between mb-2 px-0.5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-300 via-sky-400 to-cyan-300 p-0.5 flex items-center justify-center shadow-[0_4px_16px_rgba(255,255,255,0.28)]">
            <div className="w-full h-full bg-slate-950/60 backdrop-blur-md rounded-[10px] flex items-center justify-center">
              <CloudSun className="w-4 h-4 text-amber-300 drop-shadow-[0_0_6px_rgba(253,224,71,0.7)]" />
            </div>
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-tight text-white flex items-center gap-1.5 leading-none drop-shadow-[0_1px_4px_rgba(15,23,42,0.35)]">
              Clima Studio
              <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded-full bg-white/20 text-white border border-white/35 backdrop-blur-md shadow-sm">
                En vivo
              </span>
            </h1>
          </div>
        </div>

        {/* Action Buttons: PWA Install + GPS */}
        <div className="flex items-center gap-1.5">
          <PWAInstallButton />

          <button
            onClick={onUseCurrentLocation}
            disabled={isLocating}
            title="Usar mi ubicación actual"
            className="flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white border border-white/35 backdrop-blur-md active:scale-95 transition-all shadow-[0_4px_14px_rgba(15,23,42,0.18)] cursor-pointer disabled:opacity-50"
          >
            {isLocating ? (
              <Loader2 className="w-3 h-3 animate-spin text-amber-200" />
            ) : (
              <Navigation className="w-3 h-3 text-amber-200 fill-amber-200" />
            )}
            <span>Mi ubicación</span>
          </button>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="relative" ref={searchContainerRef}>
        <div className="relative flex items-center">
          <div className="absolute left-3 text-white/80 pointer-events-none">
            {isSearching ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-200" />
            ) : (
              <Search className="w-3.5 h-3.5" />
            )}
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => {
              if (results.length > 0) setIsOpen(true);
            }}
            placeholder="Buscar ciudad (ej. Madrid, Bogotá, Tokio)..."
            className="w-full pl-9 pr-8 py-2 bg-white/15 backdrop-blur-xl border border-white/30 rounded-2xl text-xs font-medium text-white placeholder-white/75 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/60 focus:bg-white/20 transition-all shadow-[0_8px_24px_rgba(15,23,42,0.18)]"
          />
          {query && (
            <button
              onClick={() => {
                setQuery('');
                setResults([]);
                setIsOpen(false);
              }}
              className="absolute right-2.5 text-white/80 hover:text-white transition-colors p-1"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Dropdown Suggestions */}
        {isOpen && query.trim().length >= 2 && (
          <div className="absolute top-full left-0 right-0 mt-1.5 bg-slate-900/90 border border-white/30 rounded-2xl shadow-[0_16px_40px_rgba(15,23,42,0.45)] backdrop-blur-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
            {isSearching && results.length === 0 ? (
              <div className="py-4 text-center text-xs text-white/80 flex items-center justify-center gap-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-300" />
                Buscando ciudades en Open-Meteo...
              </div>
            ) : results.length > 0 ? (
              <ul className="py-1 divide-y divide-white/10 max-h-64 overflow-y-auto">
                {results.map((city) => (
                  <li key={city.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(city)}
                      className="w-full text-left px-3.5 py-2.5 hover:bg-white/15 transition-colors flex items-center justify-between text-xs cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5">
                        <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0 group-hover:scale-110 transition-transform" />
                        <div>
                          <p className="font-semibold text-white text-sm">{city.name}</p>
                          <p className="text-[11px] text-white/75">
                            {[city.admin1, city.country].filter(Boolean).join(', ')}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] text-white/60 font-mono tabular-nums">
                        {city.latitude.toFixed(2)}°, {city.longitude.toFixed(2)}°
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="py-4 text-center text-xs text-white/80">
                No se encontraron ciudades con &quot;{query}&quot;
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
