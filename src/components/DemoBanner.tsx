import React from 'react';
import { Info, X } from 'lucide-react';

interface DemoBannerProps {
  visible: boolean;
  onClose: () => void;
}

export default function DemoBanner({ visible, onClose }: DemoBannerProps) {
  if (!visible) return null;

  return (
    <div
      id="demo-preview-banner"
      className="fixed top-0 left-0 right-0 z-[60] h-9 flex items-center justify-center gap-2 px-10 bg-neutral-900/95 backdrop-blur-md border-b border-accent/40"
    >
      <Info className="w-3.5 h-3.5 text-accent flex-shrink-0" />
      <p className="font-mono text-[9px] sm:text-[10px] text-neutral-300 uppercase tracking-wider text-center truncate">
        Demo preview — this is a sample design, not the full live website.
      </p>
      <button
        id="demo-banner-dismiss"
        onClick={onClose}
        title="Dismiss"
        className="absolute right-3 p-1 rounded text-neutral-500 hover:text-white hover:bg-white/5 transition duration-200"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
