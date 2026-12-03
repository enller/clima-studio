import React, { useState } from 'react';
import { WeatherData } from '../types/weather';
import {
  Sparkles,
  Bot,
  Copy,
  Check,
  RefreshCw,
  Play,
  Shirt,
  ShieldAlert,
  Clock,
  AlertCircle,
} from 'lucide-react';

interface AiAdviceCardProps {
  weather: WeatherData;
  onRequestAd: () => void;
  advice: string | null;
  isLoading: boolean;
  error: string | null;
  onRegenerate: () => void;
}

export const AiAdviceCard: React.FC<AiAdviceCardProps> = ({
  weather,
  onRequestAd,
  advice,
  isLoading,
  error,
  onRegenerate,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!advice) return;
    navigator.clipboard.writeText(advice);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const parsedLines = advice
    ? advice
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
    : [];

  return (
    <div className="w-full">
      {!advice && !isLoading && !error ? (
        /* Radiant, Glossy AI Trigger Button */
        <button
          onClick={onRequestAd}
          className="relative w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:from-amber-300 hover:via-orange-400 hover:to-rose-400 text-white font-bold text-xs flex items-center justify-between shadow-[0_10px_28px_rgba(249,115,22,0.45)] ring-1 ring-inset ring-white/40 border border-white/40 active:scale-[0.98] transition-all cursor-pointer overflow-hidden group"
        >
          {/* Specular glossy highlight + subtle moving shimmer */}
          <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
          <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent ai-cta-shimmer" />

          <div className="relative flex items-center gap-2.5 text-left z-10 min-w-0 pr-2">
            <div className="p-2 rounded-xl bg-white/25 backdrop-blur-md border border-white/40 shadow-inner group-hover:scale-110 transition-transform shrink-0">
              <Sparkles className="w-4 h-4 text-yellow-100 drop-shadow" />
            </div>
            <div className="min-w-0">
              <p className="font-extrabold text-xs sm:text-sm text-white leading-tight drop-shadow-sm truncate">
                Análisis y Consejos del Día con IA
              </p>
              <p className="text-[10px] text-white/90 font-medium truncate">
                Ropa, precauciones y mejor horario para salir
              </p>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-1 text-[11px] font-bold bg-slate-950/35 backdrop-blur-md px-2.5 py-1.5 rounded-xl border border-white/35 shrink-0 shadow-sm">
            <Play className="w-3 h-3 fill-amber-300 text-amber-300" />
            <span className="whitespace-nowrap">Desbloquear 5s</span>
          </div>
        </button>
      ) : isLoading ? (
        /* Luminous Glass Loading Skeleton */
        <div className="rounded-2xl p-3.5 bg-white/15 backdrop-blur-xl border border-white/30 shadow-lg space-y-2.5">
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4 text-amber-200 animate-bounce" />
            <span className="text-xs font-semibold text-white">
              Gemini analizando el clima en {weather.city.name}...
            </span>
          </div>
          <div className="space-y-1.5 pt-0.5">
            <div className="h-3.5 bg-white/20 rounded-full w-full animate-pulse" />
            <div className="h-3.5 bg-white/20 rounded-full w-5/6 animate-pulse" />
            <div className="h-3.5 bg-white/20 rounded-full w-4/6 animate-pulse" />
          </div>
        </div>
      ) : error ? (
        /* Error State */
        <div className="rounded-2xl p-3.5 bg-rose-500/25 backdrop-blur-xl border border-white/30 shadow-lg space-y-2">
          <div className="flex items-center justify-between text-white text-xs font-bold">
            <span className="flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-rose-200" />
              Error al consultar IA
            </span>
            <button
              onClick={onRegenerate}
              className="text-[11px] font-semibold text-white px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 border border-white/30 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              Reintentar
            </button>
          </div>
          <p className="text-[11px] text-white/90">{error}</p>
        </div>
      ) : (
        /* Luminous Glass Result State */
        <div className="rounded-2xl p-3.5 bg-white/15 backdrop-blur-xl border border-white/30 shadow-[0_12px_36px_rgba(15,23,42,0.28)] space-y-2.5">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/20 pb-2">
            <div className="flex items-center gap-1.5">
              <div className="p-1.5 rounded-lg bg-amber-300/25 text-amber-200 border border-white/25">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <h4 className="text-xs font-bold text-white flex items-center gap-1 drop-shadow-sm">
                Consejo del Día con IA
                <span className="text-[10px] font-medium text-white/80">({weather.city.name})</span>
              </h4>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleCopy}
                className="p-1 px-2 rounded-lg text-white/90 hover:text-white bg-white/15 hover:bg-white/25 transition-colors cursor-pointer text-[10px] flex items-center gap-1 border border-white/25"
                title="Copiar recomendación"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-200" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copiado' : 'Copiar'}</span>
              </button>

              <button
                onClick={onRequestAd}
                className="p-1 px-1.5 rounded-lg text-white/90 hover:text-white bg-white/15 hover:bg-white/25 transition-colors cursor-pointer text-[10px] flex items-center gap-1 border border-white/25"
                title="Actualizar análisis"
              >
                <RefreshCw className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* 3 Formatted Lines */}
          <div className="space-y-1.5 text-xs">
            {parsedLines.map((line, idx) => {
              const cleanText = line.replace(/^[0-9]+[.\-)]\s*/, '').replace(/^[*•-]\s*/, '');
              let icon = <Shirt className="w-3.5 h-3.5 text-sky-200 shrink-0 mt-0.5" />;
              let label = 'Ropa recomendada:';

              if (idx === 1) {
                icon = <ShieldAlert className="w-3.5 h-3.5 text-amber-200 shrink-0 mt-0.5" />;
                label = 'Precauciones:';
              } else if (idx === 2) {
                icon = <Clock className="w-3.5 h-3.5 text-emerald-200 shrink-0 mt-0.5" />;
                label = 'Mejor horario al aire libre:';
              }

              return (
                <div
                  key={idx}
                  className="flex items-start gap-2 p-2.5 rounded-xl bg-slate-950/25 border border-white/20 text-[11px]"
                >
                  <div className="p-1 rounded-md bg-white/15">{icon}</div>
                  <div className="flex-1">
                    <span className="font-semibold text-white/90 block text-[10px]">
                      {label}
                    </span>
                    <p className="text-white leading-snug">{cleanText}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
