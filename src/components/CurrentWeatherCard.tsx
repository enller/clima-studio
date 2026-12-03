import React, { useState } from 'react';
import { WeatherData } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';
import { getConditionInfo } from '../services/weatherApi';
import {
  MapPin,
  Star,
  RefreshCw,
  Wind,
  Droplets,
  SunMedium,
  CloudRain,
  Thermometer,
  MessageCircle,
  Check,
} from 'lucide-react';

interface CurrentWeatherCardProps {
  weather: WeatherData;
  onRefresh: () => void;
  isRefreshing: boolean;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  weather,
  onRefresh,
  isRefreshing,
  isFavorite,
  onToggleFavorite,
}) => {
  const { current, city, daily, indicators } = weather;
  const condition = getConditionInfo(current.weatherCode, current.isDay);
  const todayForecast = daily[0];
  const [copied, setCopied] = useState(false);

  // Concise WhatsApp share text with city weather summary and app URL
  const shareText = `🌤️ *Clima Studio* en *${city.name}${city.country ? `, ${city.country}` : ''}*:
🌡️ ${current.temperature}°C (${condition.label}) | Sensación: ${current.apparentTemperature}°C
💧 Humedad: ${current.humidity}% | 🌧️ Lluvia: ${current.precipitationProbability}%
☔ ¿Paraguas?: ${indicators.umbrella.badge}
☀️ Radiación UV: ${indicators.uv.level} (${current.uvIndex})
👉 Pronóstico completo: ${typeof window !== 'undefined' ? window.location.href : ''}`;

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;

  const handleShareClick = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      className={`relative w-full rounded-3xl p-3.5 sm:p-4 bg-white/15 border border-white/30 shadow-[0_12px_40px_rgba(15,23,42,0.28)] ring-1 ring-inset ring-white/20 overflow-hidden backdrop-blur-xl transition-all ${condition.cardBg}`}
    >
      {/* Luminous corner ambient glow */}
      <div
        className={`absolute -top-16 -right-14 w-48 h-48 rounded-full blur-3xl opacity-60 pointer-events-none bg-gradient-to-br ${condition.bgGradient}`}
      />

      {/* Top Header: City Name + WhatsApp, Favorite & Refresh Buttons */}
      <div className="relative flex items-center justify-between z-10 mb-2">
        <div className="flex items-center gap-1.5 min-w-0 pr-2">
          <MapPin className="w-4 h-4 text-amber-300 shrink-0 drop-shadow" />
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight truncate drop-shadow-sm">
            {city.name}
          </h2>
          <span className="text-[11px] text-white/80 truncate hidden xs:inline font-medium">
            · {[city.admin1, city.country].filter(Boolean).join(', ')}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Discreet WhatsApp Share Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleShareClick}
            title="Compartir clima por WhatsApp"
            aria-label="Compartir clima por WhatsApp"
            className="p-1.5 px-2 rounded-xl bg-emerald-400/25 text-white border border-emerald-200/40 hover:bg-emerald-400/35 transition-all cursor-pointer flex items-center gap-1 shrink-0 active:scale-95 shadow-sm"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-200" />
            ) : (
              <MessageCircle className="w-3.5 h-3.5 text-emerald-200 fill-emerald-300/30" />
            )}
            <span className="text-[10px] font-semibold text-white hidden xs:inline">
              {copied ? '¡Copiado!' : 'WhatsApp'}
            </span>
          </a>

          {/* Favorite Toggle Button */}
          <button
            onClick={onToggleFavorite}
            aria-label={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
            className={`p-1.5 rounded-xl transition-all border cursor-pointer ${
              isFavorite
                ? 'bg-amber-400/30 text-amber-200 border-amber-200/50 shadow-sm'
                : 'bg-white/15 text-white/85 border-white/25 hover:bg-white/25 hover:text-amber-200'
            }`}
          >
            <Star
              className={`w-3.5 h-3.5 ${isFavorite ? 'fill-amber-300 text-amber-300' : ''}`}
            />
          </button>

          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            aria-label="Actualizar datos del clima"
            className="p-1.5 rounded-xl bg-white/15 text-white/90 border border-white/25 hover:bg-white/25 transition-all cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-amber-200' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Main Row: Temperature, Condition, and Glowing Large Weather Icon */}
      <div className="relative flex items-center justify-between z-10 mb-2.5">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-baseline gap-0.5 tabular-nums">
              <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-none drop-shadow-[0_2px_10px_rgba(15,23,42,0.35)]">
                {current.temperature}
              </span>
              <span className="text-xl font-semibold text-amber-200 drop-shadow-sm">°C</span>
            </div>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/20 text-white border border-white/30 backdrop-blur-md shadow-sm">
              {condition.label}
            </span>
          </div>

          <div className="flex items-center gap-2 mt-1.5 text-[11px] text-white/90 font-medium tabular-nums">
            <span className="flex items-center gap-1">
              <Thermometer className="w-3.5 h-3.5 text-amber-200 shrink-0" />
              Sensación {current.apparentTemperature}°C
            </span>
            {todayForecast && (
              <span className="text-white/80">
                · Máx {todayForecast.tempMax}° / Mín {todayForecast.tempMin}°
              </span>
            )}
          </div>
        </div>

        {/* Large Vibrant Weather Icon with Glow */}
        <div className="relative p-2.5 rounded-2xl bg-white/20 border border-white/35 shadow-[0_8px_24px_rgba(255,255,255,0.18)] backdrop-blur-md shrink-0">
          <div
            className={`absolute inset-1 rounded-full blur-xl opacity-80 pointer-events-none ${condition.iconGlow}`}
          />
          <WeatherIcon
            code={current.weatherCode}
            isDay={current.isDay}
            glow
            className="relative w-12 h-12 sm:w-14 sm:h-14"
          />
        </div>
      </div>

      {/* Compact 4-Metric Frosted Glass Stats Bar */}
      <div className="relative grid grid-cols-4 gap-1.5 pt-2.5 border-t border-white/25 z-10">
        {/* Humedad */}
        <div className="flex items-center justify-center gap-1.5 py-1.5 px-1 rounded-xl bg-slate-950/25 border border-white/25 backdrop-blur-md">
          <Droplets className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
          <div className="text-left tabular-nums">
            <p className="text-[9px] text-white/75 leading-none">Humedad</p>
            <p className="text-[11px] font-bold text-white leading-tight">{current.humidity}%</p>
          </div>
        </div>

        {/* Viento */}
        <div className="flex items-center justify-center gap-1.5 py-1.5 px-1 rounded-xl bg-slate-950/25 border border-white/25 backdrop-blur-md">
          <Wind className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
          <div className="text-left tabular-nums">
            <p className="text-[9px] text-white/75 leading-none">Viento</p>
            <p className="text-[11px] font-bold text-white leading-tight">
              {current.windSpeed} <span className="text-[8px] font-normal">km/h</span>
            </p>
          </div>
        </div>

        {/* Radiación UV */}
        <div className="flex items-center justify-center gap-1.5 py-1.5 px-1 rounded-xl bg-slate-950/25 border border-white/25 backdrop-blur-md">
          <SunMedium className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <div className="text-left tabular-nums">
            <p className="text-[9px] text-white/75 leading-none">Índice UV</p>
            <p className="text-[11px] font-bold text-white leading-tight">
              {current.uvIndex}{' '}
              <span className="text-[8px] font-semibold text-amber-200">({indicators.uv.level})</span>
            </p>
          </div>
        </div>

        {/* Lluvia */}
        <div className="flex items-center justify-center gap-1.5 py-1.5 px-1 rounded-xl bg-slate-950/25 border border-white/25 backdrop-blur-md">
          <CloudRain className="w-3.5 h-3.5 text-sky-200 shrink-0" />
          <div className="text-left tabular-nums">
            <p className="text-[9px] text-white/75 leading-none">Lluvia</p>
            <p className="text-[11px] font-bold text-white leading-tight">
              {current.precipitationProbability}%
            </p>
          </div>
        </div>
      </div>

      {/* Discreet Footer: Last updated + WhatsApp Share Button */}
      <div className="relative flex items-center justify-between pt-2 mt-1.5 border-t border-white/20 text-[10px] text-white/80 z-10">
        <span className="text-[10px] text-white/75 tabular-nums">Actualizado: {weather.lastUpdated}</span>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleShareClick}
          className="inline-flex items-center gap-1 text-emerald-200 hover:text-white font-semibold transition-colors cursor-pointer text-[10px]"
          title="Compartir pronóstico por WhatsApp"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-200" />
              <span className="text-emerald-200 font-bold">¡Pronóstico copiado!</span>
            </>
          ) : (
            <>
              <MessageCircle className="w-3 h-3 fill-emerald-300/25" />
              <span>Compartir clima por WhatsApp</span>
            </>
          )}
        </a>
      </div>
    </div>
  );
};
