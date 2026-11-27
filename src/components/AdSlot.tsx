import React from 'react';

interface AdSlotProps {
  slotId: 'mid-content' | 'bottom-responsive';
  label: string;
  reservedText: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({ slotId, label, reservedText }) => {
  const heightClass =
    slotId === 'mid-content'
      ? 'min-h-[100px] sm:min-h-[96px]'
      : 'min-h-[140px] sm:min-h-[250px]';

  return (
    <aside
      aria-label={label}
      className="no-print mx-auto my-8 max-w-6xl px-4 sm:px-6"
    >
      {/* Media.net Ad Container: {slotId} — Insert Media.net <script> / mnet tag inside #medianet-slot-{slotId} */}
      <div
        id={`medianet-slot-${slotId}`}
        data-ad-provider="media-net"
        data-ad-slot={slotId}
        className={`flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-4 py-4 text-center ${heightClass}`}
      >
        <span className="text-[11px] font-medium tracking-wide text-slate-400">
          {label}
        </span>
        <span className="mt-1 text-xs text-slate-500">
          {reservedText}
        </span>
      </div>
    </aside>
  );
};
