import React from 'react';
import { X, Share, PlusSquare, Smartphone, CheckCircle } from 'lucide-react';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  isIOS: boolean;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({
  isOpen,
  onClose,
  isIOS,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm rounded-3xl bg-slate-900 border border-slate-700 p-5 shadow-2xl text-slate-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          title="Cerrar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon & Title */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-amber-400 p-0.5 shadow-lg shadow-sky-500/20">
            <img src="/pwa-192x192.png" alt="Clima Al Instante" className="w-full h-full rounded-[14px]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white leading-tight">Instalar Clima Al Instante</h3>
            <p className="text-xs text-sky-400 font-medium">Acceso rápido sin barras de navegador</p>
          </div>
        </div>

        {/* Instructions */}
        <div className="space-y-3 my-4 text-xs">
          {isIOS ? (
            <>
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400 shrink-0">
                  <Share className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-slate-200">1. Toca el botón Compartir</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    En la barra inferior o superior de Safari, presiona el icono de compartir.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 shrink-0">
                  <PlusSquare className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-slate-200">2. Agregar a pantalla de inicio</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Baja en las opciones y selecciona &quot;Agregar a pantalla de inicio&quot;.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-slate-200">3. Confirma tocando Agregar</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Toca &quot;Agregar&quot; arriba a la derecha. El ícono aparecerá en tus aplicaciones.
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400 shrink-0">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-slate-200">Menú del navegador</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Abre el menú de opciones (tres puntos ⋮) en tu navegador y selecciona &quot;Instalar aplicación&quot; o &quot;Agregar a la pantalla principal&quot;.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Dismiss Button */}
        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-colors cursor-pointer"
        >
          Entendido
        </button>
      </div>
    </div>
  );
};
