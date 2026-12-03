import React from 'react';
import { CityLocation } from '../types/weather';
import { Star, X, MapPin } from 'lucide-react';

interface SavedCitiesBarProps {
  savedCities: CityLocation[];
  currentCity: CityLocation;
  onSelectCity: (city: CityLocation) => void;
  onRemoveCity: (cityId: string | number, e: React.MouseEvent) => void;
  onSaveCurrentCity: () => void;
  isCurrentCitySaved: boolean;
}

export const SavedCitiesBar: React.FC<SavedCitiesBarProps> = ({
  savedCities,
  currentCity,
  onSelectCity,
  onRemoveCity,
  onSaveCurrentCity,
  isCurrentCitySaved,
}) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1 px-1">
        <span className="text-[11px] font-bold text-white/90 uppercase tracking-wider flex items-center gap-1.5 drop-shadow-[0_1px_2px_rgba(15,23,42,0.3)]">
          <Star className="w-3 h-3 text-amber-300 fill-amber-300" />
          Ciudades ({savedCities.length}/5)
        </span>
        {!isCurrentCitySaved && savedCities.length < 5 && (
          <button
            onClick={onSaveCurrentCity}
            className="text-[11px] font-bold text-amber-200 hover:text-white transition-colors flex items-center gap-1 cursor-pointer drop-shadow-[0_1px_2px_rgba(15,23,42,0.3)]"
          >
            + Guardar actual
          </button>
        )}
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {savedCities.length === 0 ? (
          <div className="text-[11px] text-white/85 py-1.5 px-3 rounded-xl bg-white/15 backdrop-blur-md border border-white/30 w-full text-center shadow-sm">
            Toca ⭐ para guardar hasta 5 ciudades.
          </div>
        ) : (
          savedCities.map((city) => {
            const isSelected =
              Math.abs(city.latitude - currentCity.latitude) < 0.05 &&
              Math.abs(city.longitude - currentCity.longitude) < 0.05;

            return (
              <div
                key={city.id}
                onClick={() => onSelectCity(city)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-all border backdrop-blur-md ${
                  isSelected
                    ? 'bg-amber-400/35 text-white border-amber-200/70 shadow-[0_4px_14px_rgba(251,191,36,0.28)]'
                    : 'bg-white/15 text-white/95 border-white/30 hover:border-white/50 hover:bg-white/25 shadow-sm'
                }`}
              >
                <MapPin className={`w-2.5 h-2.5 ${isSelected ? 'text-amber-200' : 'text-white/80'}`} />
                <span>{city.name}</span>
                <button
                  type="button"
                  aria-label={`Eliminar ${city.name} de favoritas`}
                  onClick={(e) => onRemoveCity(city.id, e)}
                  className="p-0.5 ml-0.5 rounded-full text-white/75 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
