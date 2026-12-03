import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { CloudSun } from 'lucide-react';

interface SplashScreenProps {
  isVisible: boolean;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ isVisible }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="clima-studio-splash"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: shouldReduceMotion ? 1 : 1.02,
          }}
          transition={{
            duration: shouldReduceMotion ? 0.2 : 0.5,
            ease: [0.16, 1, 0.3, 1],
          }}
          aria-hidden={!isVisible}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 bg-gradient-to-br from-indigo-950 via-blue-950 to-violet-950 text-white select-none overflow-hidden pointer-events-auto"
        >
          {/* Ambient Luminous Orbs & Starry Night Backdrop */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-sky-400/30 blur-3xl" />
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-amber-300/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-violet-500/30 blur-3xl" />
            <div
              className="absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.85) 1px, transparent 1px), radial-gradient(rgba(199,210,254,0.75) 1.5px, transparent 1.5px)',
                backgroundSize: '48px 48px, 84px 84px',
                backgroundPosition: '0 0, 24px 36px',
              }}
            />
          </div>

          {/* Center Frosted Crystal Brand Presentation */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center text-center max-w-xs w-full"
          >
            {/* Large Glowing Weather Icon Medallion */}
            <div className="relative mb-6 flex items-center justify-center">
              <div className="absolute w-32 h-32 rounded-full bg-gradient-to-tr from-amber-300/45 via-sky-400/40 to-cyan-300/40 blur-2xl" />
              <div className="relative w-24 h-24 rounded-[28px] bg-white/15 backdrop-blur-2xl border border-white/35 shadow-[0_16px_48px_rgba(15,23,42,0.5)] flex items-center justify-center">
                <CloudSun className="w-14 h-14 text-amber-300 drop-shadow-[0_0_20px_rgba(253,224,71,0.85)]" />
              </div>
            </div>

            {/* App Title */}
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(15,23,42,0.55)]">
              Clima Studio
            </h1>

            {/* Short Subtitle */}
            <p className="mt-2 text-sm text-white/85 font-medium tracking-wide drop-shadow-[0_1px_4px_rgba(15,23,42,0.45)]">
              Tu pronóstico inteligente al instante
            </p>

            {/* Subtle Luminous Loading Bar (2.0s) */}
            <div
              className="mt-7 w-48 h-1.5 rounded-full bg-white/15 border border-white/25 overflow-hidden backdrop-blur-md shadow-inner"
              role="progressbar"
              aria-label="Cargando Clima Studio"
            >
              <motion.div
                initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0.1 : 1.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-sky-300 via-amber-300 to-cyan-300 shadow-[0_0_12px_rgba(125,211,252,0.85)]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
