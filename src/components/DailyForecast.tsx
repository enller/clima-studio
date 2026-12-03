import React from 'react';
import { DailyForecastItem } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';
import { getConditionInfo } from '../services/weatherApi';
import { Calendar, Droplets } from 'lucide-react';

interface DailyForecastProps {
  daily: DailyForecastItem[];
}

export const DailyForecast: React.FC<DailyForecastProps> = ({ daily }) => {
  // Find overall min and max across all 7 days to calculate proportional temperature bars
  const overallMin = Math.min(...daily.map((d) => d.tempMin));
  const overallMax = Math.max(...daily.map((d) => d.tempMax));
  const range = Math.max(1, overallMax - overallMin);

  return (
    <div className="w-full space-y-2.5">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-1.5 drop-shadow-[0_1px_3px_rgba(15,23,42,0.3)]">
          <Calendar className="w-4 h-4 text-amber-200" />
          Pronóstico Extendido de 7 Días
        </h3>
        <span className="text-[11px] text-white/80 font-medium">Máx / Mín</span>
      </div>

      <div className="bg-white/15 backdrop-blur-xl border border-white/30 rounded-3xl p-4 divide-y divide-white/15 shadow-[0_12px_36px_rgba(15,23,42,0.22)]">
        {daily.map((item, index) => {
          const condition = getConditionInfo(item.weatherCode, true);
          // Calculate bar offsets
          const leftPercent = ((item.tempMin - overallMin) / range) * 100;
          const barWidth = Math.max(15, ((item.tempMax - item.tempMin) / range) * 100);

          return (
            <div
              key={item.date}
              className={`flex items-center justify-between py-2.5 text-xs ${
                index === 0 ? 'pt-0 font-semibold' : ''
              } ${index === daily.length - 1 ? 'pb-0' : ''}`}
            >
              {/* Day & Date */}
              <div className="w-20 shrink-0">
                <p className={`font-bold ${index === 0 ? 'text-amber-200' : 'text-white'}`}>
                  {item.dayName}
                </p>
                <p className="text-[10px] text-white/75">{item.fullDateLabel}</p>
              </div>

              {/* Weather Icon & Rain */}
              <div className="flex items-center gap-2 w-28 shrink-0">
                <WeatherIcon code={item.weatherCode} size={22} glow />
                <div className="flex items-center gap-1 text-[11px]">
                  {item.precipitationProbabilityMax > 15 ? (
                    <span className="text-cyan-200 font-bold flex items-center gap-0.5 tabular-nums">
                      <Droplets className="w-2.5 h-2.5" />
                      {item.precipitationProbabilityMax}%
                    </span>
                  ) : (
                    <span className="text-white/80 text-[10px] truncate max-w-[70px]">
                      {condition.label}
                    </span>
                  )}
                </div>
              </div>

              {/* Temperature Range Bar */}
              <div className="flex items-center gap-2 flex-1 max-w-[170px] justify-end tabular-nums">
                <span className="text-white/80 w-6 text-right font-semibold">
                  {item.tempMin}°
                </span>

                {/* Visual Gradient Bar */}
                <div className="relative flex-1 h-2 bg-slate-950/30 border border-white/15 rounded-full overflow-hidden max-w-[80px]">
                  <div
                    className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-amber-300 shadow-[0_0_8px_rgba(253,224,71,0.45)]"
                    style={{
                      left: `${leftPercent}%`,
                      width: `${barWidth}%`,
                    }}
                  />
                </div>

                <span className="text-white w-6 text-left font-extrabold drop-shadow-[0_1px_2px_rgba(15,23,42,0.3)]">
                  {item.tempMax}°
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
