interface FloatingCornerWheelProps {
  visible: boolean;
  onOpen: () => void;
}

export function FloatingCornerWheel({ visible, onOpen }: FloatingCornerWheelProps) {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Mở vòng quay ưu đãi Dáng Kiều"
      title="Mở vòng quay ưu đãi Dáng Kiều"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 p-1.5 pr-3.5 bg-[#FAF8F5]/95 backdrop-blur-sm border border-[#D5CCC0] rounded-full shadow-lg hover:border-[#8F2429] hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] focus-visible:ring-offset-2"
    >
      {/* Miniature 4-Segment Silk Wheel Graphic */}
      <span className="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center">
        {/* Tiny Top Pointer */}
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          aria-hidden="true"
          className="absolute -top-1 left-1/2 -translate-x-1/2 z-10"
        >
          <path d="M5 9L1 2H9L5 9Z" fill="#161413" stroke="#C5A059" strokeWidth="1" />
        </svg>

        <svg viewBox="0 0 100 100" className="w-full h-full rounded-full" aria-hidden="true">
          <circle cx="50" cy="50" r="49" fill="#161413" />
          <circle cx="50" cy="50" r="46" fill="none" stroke="#C5A059" strokeWidth="1.5" />
          {/* Top wedge: 5% */}
          <path d="M50 50 L18.9 18.9 A44 44 0 0 1 81.1 18.9 Z" fill="#FFFFFF" stroke="#D5CCC0" strokeWidth="1" />
          {/* Right wedge: 10% */}
          <path d="M50 50 L81.1 18.9 A44 44 0 0 1 81.1 81.1 Z" fill="#F1EDE7" stroke="#D5CCC0" strokeWidth="1" />
          {/* Bottom wedge: 15% */}
          <path d="M50 50 L81.1 81.1 A44 44 0 0 1 18.9 81.1 Z" fill="#EFE4D6" stroke="#D5CCC0" strokeWidth="1" />
          {/* Left wedge: 20% */}
          <path d="M50 50 L18.9 81.1 A44 44 0 0 1 18.9 18.9 Z" fill="#8F2429" stroke="#D5CCC0" strokeWidth="1" />
          {/* Center Hub */}
          <circle cx="50" cy="50" r="14" fill="#161413" stroke="#C5A059" strokeWidth="1.8" />
          <text
            x="50"
            y="53"
            textAnchor="middle"
            fill="#FAF8F5"
            fontSize="7"
            fontWeight="700"
            letterSpacing="0.5"
          >
            QUAY
          </text>
        </svg>
      </span>

      <span className="text-left leading-tight">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8F2429]">
          Vòng Quay
        </span>
        <span className="block text-xs font-medium text-[#161413] whitespace-nowrap">
          Nhận ưu đãi
        </span>
      </span>
    </button>
  );
}
