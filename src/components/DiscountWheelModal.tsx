import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface DiscountWheelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onWinDiscount: (percent: number) => void;
}

interface WheelSegment {
  percent: number;
  label: string;
  startDeg: number;
  endDeg: number;
  midDeg: number;
  fill: string;
  textColor: string;
  subColor: string;
}

// 4 equal 90° wedges with 0° at 12 o'clock (top pointer).
// Rotating clockwise by +90° aligns the 20% wedge (midDeg = 270°) directly beneath the top pointer (0°).
const WHEEL_SEGMENTS: WheelSegment[] = [
  {
    percent: 5,
    label: '5%',
    startDeg: -45,
    endDeg: 45,
    midDeg: 0,
    fill: '#FFFFFF',
    textColor: '#161413',
    subColor: '#5C554E',
  },
  {
    percent: 10,
    label: '10%',
    startDeg: 45,
    endDeg: 135,
    midDeg: 90,
    fill: '#F1EDE7',
    textColor: '#161413',
    subColor: '#5C554E',
  },
  {
    percent: 15,
    label: '15%',
    startDeg: 135,
    endDeg: 225,
    midDeg: 180,
    fill: '#EFE4D6',
    textColor: '#161413',
    subColor: '#5C554E',
  },
  {
    percent: 20,
    label: '20%',
    startDeg: 225,
    endDeg: 315,
    midDeg: 270,
    fill: '#8F2429',
    textColor: '#FFFFFF',
    subColor: '#F5E6C8',
  },
];

const CX = 160;
const CY = 160;
const RADIUS = 146;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createWedgePath(startDeg: number, endDeg: number): string {
  const start = polarToCartesian(CX, CY, RADIUS, startDeg);
  const end = polarToCartesian(CX, CY, RADIUS, endDeg);
  return `M ${CX} ${CY} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${RADIUS} ${RADIUS} 0 0 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

export function DiscountWheelModal({ isOpen, onClose, onWinDiscount }: DiscountWheelModalProps) {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasWon, setHasWon] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [reducedMotion, setReducedMotion] = useState(false);
  const spinTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
  }, []);

  useEffect(() => {
    if (isOpen && !hasWon) {
      setRotation(0);
      setIsSpinning(false);
    }
  }, [isOpen, hasWon]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (spinTimerRef.current !== null) {
          window.clearTimeout(spinTimerRef.current);
          spinTimerRef.current = null;
        }
        setIsSpinning(false);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (spinTimerRef.current !== null) {
        window.clearTimeout(spinTimerRef.current);
      }
    };
  }, []);

  // Auto-close congratulation popup after 10 seconds if user does not click
  useEffect(() => {
    if (!isOpen || !hasWon) return;

    setSecondsLeft(10);
    const countdownInterval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    const autoCloseTimer = window.setTimeout(() => {
      onClose();
    }, 10000);

    return () => {
      window.clearInterval(countdownInterval);
      window.clearTimeout(autoCloseTimer);
    };
  }, [isOpen, hasWon, onClose]);

  if (!isOpen) return null;

  const handleSpin = () => {
    if (isSpinning || hasWon) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);
    setIsSpinning(true);

    // Always lands cleanly on the 20% wedge (midDeg = 270°, so +90° mod 360 aligns center to top 0°)
    const fullSpins = prefersReduced ? 1 : 6;
    const subtleOffset = prefersReduced ? 0 : Math.floor(Math.random() * 11) - 5;
    const targetRotation = fullSpins * 360 + 90 + subtleOffset;
    setRotation(targetRotation);

    const durationMs = prefersReduced ? 550 : 4250;
    spinTimerRef.current = window.setTimeout(() => {
      setIsSpinning(false);
      setHasWon(true);
      onWinDiscount(20);
      spinTimerRef.current = null;
    }, durationMs);
  };

  const handleDismiss = () => {
    if (spinTimerRef.current !== null) {
      window.clearTimeout(spinTimerRef.current);
      spinTimerRef.current = null;
    }
    setIsSpinning(false);
    onClose();
  };

  // Phase 2: Congratulation popup (wheel removed, click anywhere to close, auto-dismiss after 10s)
  if (hasWon) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-[2px] cursor-pointer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wheel-win-title"
        onClick={handleDismiss}
      >
        <div
          className="relative w-full max-w-md bg-[#FAF8F5] border border-[#E5DFD5] rounded-md shadow-2xl p-8 sm:p-10 text-center space-y-5 cursor-pointer"
          onClick={handleDismiss}
        >
          <div className="w-12 h-12 mx-auto flex items-center justify-center bg-[#8F2429]/10 text-[#8F2429] rounded-md">
            <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F2429]">
              Chúc Mừng Quý Khách
            </p>
            <h2 id="wheel-win-title" className="font-serif text-2xl sm:text-3xl font-semibold text-[#161413] text-balance">
              Ưu Đãi Giảm <span className="text-[#8F2429] tabular-nums">20%</span> Đã Được Kích Hoạt
            </h2>
            <p className="text-sm text-[#5C554E] leading-relaxed">
              Mã giảm <strong className="text-[#161413] tabular-nums">20%</strong> đã tự động trừ trực tiếp vào giỏ
              hàng của quý khách cho toàn bộ thiết kế áo dài Dáng Kiều.
            </p>
          </div>

          <p className="pt-3 border-t border-[#E5DFD5] text-xs text-[#5C554E] tabular-nums">
            Nhấn chuột bất kỳ để đóng · Tự động đóng sau {secondsLeft}s
          </p>
        </div>
      </div>
    );
  }

  // Phase 1: Minimal wheel popup — ONLY title, exact description, and clickable wheel (no other buttons)
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wheel-modal-title"
      onClick={handleDismiss}
    >
      <div
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-[#FAF8F5] border border-[#E5DFD5] rounded-md shadow-2xl px-6 py-8 sm:px-10 sm:py-10 text-center space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Đóng vòng quay ưu đãi"
          className="absolute top-3 right-3 z-30 w-10 h-10 inline-flex items-center justify-center text-[#5C554E] hover:text-[#161413] hover:bg-[#F1EDE7] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Wheel Title & Exact Description */}
        <div className="space-y-2.5 max-w-md mx-auto">
          <h2
            id="wheel-modal-title"
            className="font-serif text-2xl sm:text-3xl font-semibold text-[#161413] text-balance"
          >
            Vòng Quay Ưu Đãi Dáng Kiều
          </h2>
          <p className="text-sm text-[#5C554E] leading-relaxed">
            Cảm ơn quý khách đã ghé thăm Dáng Kiều. Ưu đãi quay trúng sẽ được trừ trực tiếp vào giỏ hàng ngay lập tức mà
            không cần nhập mã.
          </p>
        </div>

        {/* Clickable Wheel Directly (No Extra Buttons) */}
        <div className="flex flex-col items-center justify-center pt-1">
          <button
            type="button"
            onClick={handleSpin}
            disabled={isSpinning}
            aria-label="Bấm vào vòng quay để nhận ưu đãi giảm giá"
            className="group relative w-full max-w-[276px] sm:max-w-[300px] aspect-square flex items-center justify-center rounded-full cursor-pointer disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2429] focus-visible:ring-offset-4 transition-transform duration-150 hover:scale-[1.015] active:scale-[0.99]"
          >
            {/* Fixed Top Pointer */}
            <div
              aria-hidden="true"
              className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none"
            >
              <svg width="28" height="34" viewBox="0 0 28 34" fill="none">
                <path
                  d="M14 33L2.5 9.5C1.4 7.3 3 4.5 5.5 4.5H22.5C25 4.5 26.6 7.3 25.5 9.5L14 33Z"
                  fill="#161413"
                  stroke="#C5A059"
                  strokeWidth="2"
                />
                <circle cx="14" cy="11" r="3" fill="#C5A059" />
              </svg>
            </div>

            {/* Rotating Wheel SVG */}
            <div
              className="w-full h-full will-change-transform"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: isSpinning
                  ? reducedMotion
                    ? 'transform 0.5s ease-out'
                    : 'transform 4.2s cubic-bezier(0.12, 0.85, 0.18, 1)'
                  : 'none',
              }}
            >
              <svg
                viewBox="0 0 320 320"
                className="w-full h-full drop-shadow-sm"
                role="img"
                aria-label="Vòng quay ưu đãi 5%, 10%, 15% và 20%"
              >
                <circle cx={CX} cy={CY} r={155} fill="#161413" />
                <circle cx={CX} cy={CY} r={150} fill="none" stroke="#C5A059" strokeWidth="1.5" />

                {WHEEL_SEGMENTS.map((seg) => {
                  const labelPos = polarToCartesian(CX, CY, 92, seg.midDeg);
                  return (
                    <g key={seg.percent}>
                      <path
                        d={createWedgePath(seg.startDeg, seg.endDeg)}
                        fill={seg.fill}
                        stroke="#D5CCC0"
                        strokeWidth="1.5"
                      />
                      <g transform={`rotate(${seg.midDeg} ${labelPos.x.toFixed(2)} ${labelPos.y.toFixed(2)})`}>
                        <text
                          x={labelPos.x}
                          y={labelPos.y - 10}
                          textAnchor="middle"
                          fill={seg.subColor}
                          fontSize="11"
                          fontWeight="600"
                          letterSpacing="1.2"
                        >
                          GIẢM
                        </text>
                        <text
                          x={labelPos.x}
                          y={labelPos.y + 16}
                          textAnchor="middle"
                          fill={seg.textColor}
                          fontSize="26"
                          fontWeight="700"
                          style={{ fontFamily: "'Lora', Georgia, serif", fontVariantNumeric: 'tabular-nums' }}
                        >
                          {seg.label}
                        </text>
                      </g>
                    </g>
                  );
                })}

                {/* Center Hub Prompting Direct Tap */}
                <circle cx={CX} cy={CY} r={32} fill="#161413" stroke="#C5A059" strokeWidth="2.5" />
                <text
                  x={CX}
                  y={CY + 4}
                  textAnchor="middle"
                  fill="#FAF8F5"
                  fontSize="12"
                  fontWeight="700"
                  letterSpacing="1.4"
                >
                  {isSpinning ? '...' : 'QUAY'}
                </text>
              </svg>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
