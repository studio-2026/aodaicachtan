interface MiniWheelTriggerProps {
  onOpen: () => void;
}

export function MiniWheelTrigger({ onOpen }: MiniWheelTriggerProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Mở vòng quay ưu đãi giảm đến 20%"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-30 group flex flex-col items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] focus-visible:ring-offset-2"
    >
      <div className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-full shadow-lg transition-transform duration-150 group-hover:scale-105 group-active:scale-95">
        {/* Miniature Top Pointer */}
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
          className="absolute -top-1.5 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
        >
          <path d="M7 13L1.5 2.5H12.5L7 13Z" fill="#161413" stroke="#C5A059" strokeWidth="1.2" />
        </svg>

        {/* Miniature 4-Segment Silk Wheel */}
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <circle cx="50" cy="50" r="48" fill="#161413" />
          <circle cx="50" cy="50" r="45.5" fill="none" stroke="#C5A059" strokeWidth="1.2" />

          {/* 5% Wedge (-45° to 45°) */}
          <path d="M 50 50 L 18.89 18.89 A 44 44 0 0 1 81.11 18.89 Z" fill="#FFFFFF" stroke="#D5CCC0" strokeWidth="1" />
          {/* 10% Wedge (45° to 135°) */}
          <path d="M 50 50 L 81.11 18.89 A 44 44 0 0 1 81.11 81.11 Z" fill="#F1EDE7" stroke="#D5CCC0" strokeWidth="1" />
          {/* 15% Wedge (135° to 225°) */}
          <path d="M 50 50 L 81.11 81.11 A 44 44 0 0 1 18.89 81.11 Z" fill="#EFE4D6" stroke="#D5CCC0" strokeWidth="1" />
          {/* 20% Wedge (225° to 315°) */}
          <path d="M 50 50 L 18.89 81.11 A 44 44 0 0 1 18.89 18.89 Z" fill="#8F2429" stroke="#D5CCC0" strokeWidth="1" />

          {/* Center Hub */}
          <circle cx="50" cy="50" r="14" fill="#161413" stroke="#C5A059" strokeWidth="1.5" />
          <text
            x="50"
            y="53"
            textAnchor="middle"
            fill="#FAF8F5"
            fontSize="8"
            fontWeight="700"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            20%
          </text>
        </svg>
      </div>

      <span className="px-2 py-0.5 bg-[#C59B27] text-[#161413] text-[10px] font-semibold tracking-wide whitespace-nowrap shadow-sm border border-[#8F2429]/25 rounded-md tabular-nums group-hover:bg-[#B2891E] transition-colors">
        Vòng Quay 20%
      </span>
    </button>
  );
}
