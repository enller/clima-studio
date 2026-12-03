import React, { useState, useEffect } from 'react';
import { Play, Sparkles, CheckCircle2, ShieldCheck, ExternalLink, X } from 'lucide-react';

interface RewardedAdModalProps {
  isOpen: boolean;
  onAdCompleted: () => void;
  onClose: () => void;
}

export const RewardedAdModal: React.FC<RewardedAdModalProps> = ({
  isOpen,
  onAdCompleted,
  onClose,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(5);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSecondsLeft(5);
      setIsFinished(false);
      return;
    }

    setSecondsLeft(5);
    setIsFinished(false);

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const progressPercent = ((5 - secondsLeft) / 5) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm rounded-3xl bg-slate-900 border border-slate-700/80 shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span className="text-xs font-semibold text-amber-300 uppercase tracking-wide">
              {isFinished ? '¡Recompensa Desbloqueada!' : 'Viendo Anuncio Recompensado'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-200 border border-slate-700">
              {isFinished ? 'Listo' : `${secondsLeft}s`}
            </span>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-200 p-1 rounded-lg hover:bg-slate-800 transition-colors"
              title="Cerrar anuncio"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-slate-800 overflow-hidden">
          <div
            className={`h-full transition-all duration-1000 ease-linear ${
              isFinished ? 'bg-emerald-400' : 'bg-gradient-to-r from-amber-400 to-sky-400'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Ad Video / Creative Simulation */}
        <div className="p-5 space-y-4">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-900 via-sky-950 to-slate-900 p-5 border border-sky-500/20 shadow-inner">
            <div className="absolute top-2 right-2 text-[9px] font-semibold text-slate-400 uppercase tracking-wider bg-black/50 px-2 py-0.5 rounded border border-white/10">
              Patrocinado
            </div>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-rose-500 flex items-center justify-center text-white shadow-lg">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white leading-tight">EcoTravel Plus</h4>
                <p className="text-xs text-sky-200">Ropa técnica para cualquier clima</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              Descubre impermeables ultraligeros y ropa con protección solar UPF 50+. ¡Equípate para la aventura con 20% de descuento!
            </p>

            <div className="flex items-center justify-between text-[11px] pt-2 border-t border-white/10 text-slate-400">
              <span className="flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" /> Anuncio seguro verificado
              </span>
              <span className="flex items-center gap-0.5 text-sky-300 font-medium">
                Saber más <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* Ad Status Message */}
          <div className="text-center">
            {isFinished ? (
              <div className="flex items-center justify-center gap-2 text-emerald-400 text-xs font-semibold py-1 animate-in zoom-in-95">
                <CheckCircle2 className="w-4 h-4" />
                <span>¡Excelente! Ya puedes consultar al Asistente IA</span>
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                Viendo anuncio de 5 segundos para desbloquear el análisis inteligente...
              </p>
            )}
          </div>

          {/* Action Button */}
          <button
            onClick={() => {
              if (isFinished) {
                onAdCompleted();
              }
            }}
            disabled={!isFinished}
            className={`w-full py-3 px-4 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              isFinished
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white shadow-lg shadow-emerald-500/25 active:scale-98 animate-pulse'
                : 'bg-slate-800 text-slate-500 border border-slate-700/60 cursor-not-allowed'
            }`}
          >
            {isFinished ? (
              <>
                <Sparkles className="w-4 h-4" />
                Continuar y Desbloquear Asistente IA
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-slate-500" />
                Desbloqueando en {secondsLeft}s...
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
