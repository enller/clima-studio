import React from 'react';
import { X, ShieldCheck, MapPin, HardDrive, Sparkles } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md max-h-[85vh] flex flex-col rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl text-slate-100 overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-bold text-white">Política de Privacidad</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs text-slate-300 leading-relaxed">
          <p>
            En <strong>Clima Al Instante</strong> priorizamos la transparencia y la privacidad de nuestros usuarios. A continuación detallamos cómo gestionamos tus datos:
          </p>

          <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1.5">
            <div className="flex items-center gap-2 text-sky-400 font-bold">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>1. Uso de Ubicación y GPS</span>
            </div>
            <p className="text-[11px] text-slate-400">
              El acceso a tu ubicación solo se solicita si presionas el botón &quot;Mi ubicación&quot;. Las coordenadas se usan en tiempo real exclusivamente para consultar la API meteorológica pública y nunca se almacenan ni comparten en servidores externos.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-400 font-bold">
              <HardDrive className="w-4 h-4 shrink-0" />
              <span>2. Almacenamiento Local (Cookies y Memoria)</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Tus ciudades guardadas favoritas se almacenan exclusivamente en el <span className="font-mono text-slate-300">localStorage</span> de tu propio navegador o teléfono. No requerimos cuentas, correos ni contraseñas.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1.5">
            <div className="flex items-center gap-2 text-indigo-400 font-bold">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>3. Asistente con IA y Publicidad</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Los consejos inteligentes son generados enviando únicamente variables climáticas anónimas (temperatura, lluvia, viento) a la API de IA. Los espacios publicitarios y anuncios recompensados simulados no recopilan información personal identificable.
            </p>
          </div>

          <p className="text-[10px] text-slate-500 text-center pt-2">
            Última actualización: Diciembre 2026 • Clima Al Instante
          </p>
        </div>

        {/* Footer */}
        <div className="p-3.5 bg-slate-950/80 border-t border-slate-800">
          <button
            onClick={onClose}
            className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
