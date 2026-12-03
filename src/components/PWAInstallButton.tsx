import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { PWAInstallModal } from './PWAInstallModal';
import { Download, Sparkles } from 'lucide-react';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Once installed or running in standalone mode, hide the button automatically
  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (!accepted) {
        // If user dismissed or couldn't trigger, keep or show fallback
      }
    } else {
      // If iOS or browser without direct prompt support, open visual guide modal
      setIsModalOpen(true);
    }
  };

  return (
    <>
      <button
        onClick={handleInstallClick}
        title="Instalar Clima Studio en tu dispositivo"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-[0_4px_16px_rgba(16,185,129,0.4)] active:scale-95 transition-all cursor-pointer border border-white/45 animate-in fade-in"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Instalar App</span>
      </button>

      {/* Modal with instructions for iOS or browsers without native prompt */}
      <PWAInstallModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isIOS={isIOS}
      />
    </>
  );
};
