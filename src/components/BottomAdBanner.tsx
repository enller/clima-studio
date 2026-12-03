import React from 'react';
import { AdScriptSlot } from './AdScriptSlot';

export const BottomAdBanner: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-[60px] z-40 bg-slate-950/55 border-t border-white/30 backdrop-blur-xl flex items-center justify-center px-4 select-none shadow-[0_-8px_24px_rgba(15,23,42,0.2)]">
      {/* Monetag / Adsterra Ad Banner Slot */}
      <AdScriptSlot />
    </div>
  );
};
