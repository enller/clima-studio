import React from 'react';
import { PracticalIndicators as IndicatorsType } from '../types/weather';
import { Umbrella, Sparkles, Sun, AlertTriangle, ShieldCheck, CheckCircle2, XCircle } from 'lucide-react';

interface PracticalIndicatorsProps {
  indicators: IndicatorsType;
}

export const PracticalIndicators: React.FC<PracticalIndicatorsProps> = ({ indicators }) => {
  const { umbrella, washLaundryCar, uv } = indicators;

  return (
    <div className="w-full space-y-1.5">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-xs font-bold text-white tracking-tight drop-shadow-sm">
          Indicadores Prácticos Rápidos
        </h3>
        <span className="text-[10px] text-white/80 font-medium">Cálculo local</span>
      </div>

      {/* 3 Compact Luminous Glass Cards Side-by-Side */}
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
        {/* 1. ¿Llevar Paraguas? */}
        <div
          className={`relative rounded-2xl p-2.5 border border-white/30 backdrop-blur-xl shadow-lg transition-all flex flex-col justify-between ${
            umbrella.needed
              ? 'bg-gradient-to-br from-amber-400/25 via-white/15 to-orange-400/20'
              : 'bg-gradient-to-br from-emerald-400/25 via-white/15 to-teal-400/20'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] sm:text-[11px] font-bold text-white flex items-center gap-1 truncate drop-shadow-sm">
              <Umbrella className="w-3.5 h-3.5 text-sky-200 shrink-0" />
              Paraguas
            </span>
          </div>

          <div className="my-0.5">
            <span
              className={`text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-lg inline-flex items-center gap-1 border ${
                umbrella.needed
                  ? 'bg-amber-400/35 text-white border-amber-200/50 shadow-sm'
                  : 'bg-emerald-400/35 text-white border-emerald-200/50 shadow-sm'
              }`}
            >
              {umbrella.needed ? (
                <>
                  <AlertTriangle className="w-3 h-3 text-amber-200 shrink-0" />
                  Sí
                </>
              ) : (
                <>
                  <ShieldCheck className="w-3 h-3 text-emerald-200 shrink-0" />
                  No
                </>
              )}
            </span>
          </div>

          <p className="text-[9px] sm:text-[10px] text-white/85 truncate mt-0.5 font-medium">
            {umbrella.needed ? 'Riesgo de lluvia' : 'Bajo riesgo'}
          </p>
        </div>

        {/* 2. ¿Lavar Ropa o Auto? */}
        <div
          className={`relative rounded-2xl p-2.5 border border-white/30 backdrop-blur-xl shadow-lg transition-all flex flex-col justify-between ${
            washLaundryCar.good
              ? 'bg-gradient-to-br from-teal-400/25 via-white/15 to-cyan-400/20'
              : 'bg-gradient-to-br from-rose-400/25 via-white/15 to-pink-500/20'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] sm:text-[11px] font-bold text-white flex items-center gap-1 truncate drop-shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-cyan-200 shrink-0" />
              Lavar ropa
            </span>
          </div>

          <div className="my-0.5">
            <span
              className={`text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-lg inline-flex items-center gap-1 border ${
                washLaundryCar.good
                  ? 'bg-teal-400/35 text-white border-teal-200/50 shadow-sm'
                  : 'bg-rose-400/35 text-white border-rose-200/50 shadow-sm'
              }`}
            >
              {washLaundryCar.good ? (
                <>
                  <CheckCircle2 className="w-3 h-3 text-teal-200 shrink-0" />
                  Sí
                </>
              ) : (
                <>
                  <XCircle className="w-3 h-3 text-rose-200 shrink-0" />
                  No
                </>
              )}
            </span>
          </div>

          <p className="text-[9px] sm:text-[10px] text-white/85 truncate mt-0.5 font-medium">
            {washLaundryCar.good ? 'Secado óptimo' : 'Mejor esperar'}
          </p>
        </div>

        {/* 3. Nivel Radiación UV */}
        <div className="relative rounded-2xl p-2.5 bg-gradient-to-br from-amber-300/20 via-white/15 to-sky-400/20 border border-white/30 backdrop-blur-xl shadow-lg flex flex-col justify-between">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] sm:text-[11px] font-bold text-white flex items-center gap-1 truncate drop-shadow-sm">
              <Sun className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              Índice UV
            </span>
          </div>

          <div className="my-0.5">
            <span
              className={`text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-lg inline-block border truncate tabular-nums shadow-sm ${
                uv.colorScheme === 'green'
                  ? 'bg-emerald-400/35 text-white border-emerald-200/50'
                  : uv.colorScheme === 'yellow'
                  ? 'bg-amber-400/40 text-white border-amber-200/50'
                  : uv.colorScheme === 'orange'
                  ? 'bg-orange-400/40 text-white border-orange-200/50'
                  : uv.colorScheme === 'red'
                  ? 'bg-rose-500/40 text-white border-rose-200/50'
                  : 'bg-purple-500/40 text-white border-purple-200/50'
              }`}
            >
              {uv.level} ({uv.value})
            </span>
          </div>

          <p className="text-[9px] sm:text-[10px] text-white/85 truncate mt-0.5 font-medium">
            {uv.value >= 6 ? 'Usa protector' : 'Riesgo bajo'}
          </p>
        </div>
      </div>
    </div>
  );
};
