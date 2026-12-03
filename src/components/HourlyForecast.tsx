import React from 'react';
import { HourlyForecastItem } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';
import { Droplets, Clock } from 'lucide-react';

interface HourlyForecastProps {
  hourly: HourlyForecastItem[];
}

export const HourlyForecast: React.FC<HourlyForecastProps> = ({ hourly }) => {
  return (
    <div className="w-full space-y-2.5">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-1.5 drop-shadow-[0_1px_3px_rgba(15,23,42,0.3)]">
          <Clock className="w-4 h-4 text-amber-200" />
          Pronóstico por Hora (Próximas 12 Horas)
        </h3>
        <span className="text-[11px] text-white/80 font-medium">Probabilidad de lluvia</span>
      </div>

      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none snap-x">
        {hourly.map((item, index) => {
          const isHighRain = item.precipitationProbability >= 40;
          const isMediumRain = item.precipitationProbability >= 20 && item.precipitationProbability < 40;

          return (
            <div
              key={index}
              className={`flex flex-col items-center justify-between min-w-[78px] py-3 px-2 rounded-2xl border backdrop-blur-xl transition-all snap-start ${
                index === 0
                  ? 'bg-white/25 border-white/55 shadow-[0_8px_24px_rgba(255,255,255,0.2)]'
                  : 'bg-white/15 border-white/30 hover:bg-white/20 shadow-[0_6px_18px_rgba(15,23,42,0.16)]'
              }`}
            >
              {/* Hour Label */}
              <span className={`text-[11px] font-bold ${index === 0 ? 'text-amber-200' : 'text-white/90'}`}>
                {item.hourLabel}
              </span>

              {/* Weather Icon */}
              <div className="my-2 p-1.5 rounded-xl bg-white/15 border border-white/20">
                <WeatherIcon code={item.weatherCode} size={24} glow />
              </div>

              {/* Temperature */}
              <span className="text-sm font-extrabold text-white mb-2 tabular-nums drop-shadow-[0_1px_2px_rgba(15,23,42,0.35)]">
                {item.temperature}°
              </span>

              {/* Rain Probability Pill */}
              <div
                className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold border tabular-nums ${
                  isHighRain
                    ? 'bg-cyan-400/30 text-white border-cyan-200/55'
                    : isMediumRain
                    ? 'bg-sky-400/25 text-white border-sky-200/45'
                    : 'bg-slate-950/20 text-white/85 border-white/25'
                }`}
              >
                <Droplets className="w-2.5 h-2.5 shrink-0 text-cyan-200" />
                <span>{item.precipitationProbability}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
