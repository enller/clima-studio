import React, { useEffect, useRef } from 'react';
import { Megaphone } from 'lucide-react';

interface AdScriptSlotProps {
  // Optional custom script or tag ID for Monetag / Adsterra
  adScriptCode?: string;
  adZoneId?: string;
}

export const AdScriptSlot: React.FC<AdScriptSlotProps> = ({ adScriptCode, adZoneId }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!adScriptCode && !adZoneId) return;
    const container = containerRef.current;
    if (!container) return;

    // Clear previous contents
    container.innerHTML = '';

    // If custom script code provided, safely inject or execute
    if (adScriptCode) {
      const range = document.createRange();
      range.selectNode(container);
      const fragment = range.createContextualFragment(adScriptCode);
      container.appendChild(fragment);
    }
  }, [adScriptCode, adZoneId]);

  return (
    <div
      ref={containerRef}
      className="w-full max-w-[340px] h-[48px] rounded-xl bg-white/10 border border-dashed border-white/30 flex items-center justify-between px-3 text-white/90 group hover:border-white/50 transition-colors overflow-hidden"
    >
      {/* Fallback placeholder when no active ad tag is injected yet */}
      <div className="flex items-center gap-2 w-full justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-400/25 text-amber-200 border border-amber-300/40">
            Ad
          </span>
          <div className="flex items-center gap-1.5">
            <Megaphone className="w-3.5 h-3.5 text-cyan-200" />
            <span className="text-xs font-semibold text-white tracking-tight">
              Espacio para Banner Publicitario
            </span>
          </div>
        </div>

        <span className="text-[10px] text-white/70 font-mono hidden sm:inline">
          320×50
        </span>
      </div>
    </div>
  );
};
