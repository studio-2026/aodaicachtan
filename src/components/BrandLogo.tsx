interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const isDarkSurface = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 select-none group">
      {/* Lacquer Seal Emblem: Stylized Lotus + Interlocking ĐK Monogram */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 transition-transform duration-150 group-hover:scale-[1.04] ${
          size === 'sm' ? 'w-8 h-8 sm:w-9 sm:h-9' : 'w-8 h-8 sm:w-9 sm:h-9 xl:w-10 xl:h-10'
        }`}
      >
        <defs>
          <linearGradient id={`dk-seal-${variant}`} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A22B31" />
            <stop offset="100%" stopColor="#77171C" />
          </linearGradient>
          <linearGradient id={`dk-gold-${variant}`} x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7E5B4" />
            <stop offset="50%" stopColor="#C5A059" />
            <stop offset="100%" stopColor="#E6C77D" />
          </linearGradient>
        </defs>

        {/* Outer Lacquer Stamp */}
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="6"
          fill={`url(#dk-seal-${variant})`}
          stroke={isDarkSurface ? '#C5A059' : '#6A1419'}
          strokeWidth="0.8"
        />

        {/* Inner Silk-Gold Hairline Frame */}
        <rect
          x="5.2"
          y="5.2"
          width="37.6"
          height="37.6"
          rx="3.8"
          stroke={`url(#dk-gold-${variant})`}
          strokeWidth="1.25"
        />

        {/* Stylized 3-Petal Lotus Crown */}
        <path
          d="M24 8.2C26.7 11.4 26.7 15 24 17.2C21.3 15 21.3 11.4 24 8.2Z"
          fill={`url(#dk-gold-${variant})`}
        />
        <path
          d="M15.2 12C18.7 12.3 21 14.4 22 17.2C18.5 17 16 15.1 15.2 12Z"
          fill={`url(#dk-gold-${variant})`}
          opacity="0.92"
        />
        <path
          d="M32.8 12C29.3 12.3 27 14.4 26 17.2C29.5 17 32 15.1 32.8 12Z"
          fill={`url(#dk-gold-${variant})`}
          opacity="0.92"
        />
        <path
          d="M13.5 19.3Q24 21.6 34.5 19.3"
          stroke={`url(#dk-gold-${variant})`}
          strokeWidth="1.15"
          strokeLinecap="round"
        />

        {/* Interlocking DK Vector Seal Monogram */}
        <path
          d="M13.4 24.5V37M13.4 24.5H18C21.6 24.5 23.4 27 23.4 30.75C23.4 34.5 21.6 37 18 37H13.4"
          stroke="#FAF8F5"
          strokeWidth="2.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27.4 24.5V37M35.2 24.5L27.8 31.1M29.8 29.3L35.6 37"
          stroke="#FAF8F5"
          strokeWidth="2.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Wordmark + Subtle Silk-Gold Rule */}
      <span className="inline-flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase transition-colors duration-150 ${
            size === 'sm' ? 'text-base sm:text-lg' : 'text-[16px] lg:text-lg xl:text-2xl'
          } ${
            isDarkSurface
              ? 'text-[#FAF8F5] group-hover:text-[#F5E6C8]'
              : 'text-[#161413] group-hover:text-[#8F2429]'
          }`}
        >
          DÁNG KIỀU
        </span>
        <span
          aria-hidden="true"
          className={`mt-1 h-[1.5px] w-full transition-opacity duration-150 ${
            isDarkSurface
              ? 'bg-gradient-to-r from-[#C5A059] via-[#E6C77D] to-transparent'
              : 'bg-gradient-to-r from-[#8F2429] via-[#C5A059] to-transparent'
          }`}
        />
      </span>
    </span>
  );
}
