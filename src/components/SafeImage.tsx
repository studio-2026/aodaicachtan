import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F1EDE7] via-[#EAE3D8] to-[#DFD5C5] text-[#5C554E] p-6 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#8F2429]/70"
        >
          <path
            d="M18 5C15 11 11 14 11 19.5C11 23.6 14.1 27 18 27C21.9 27 25 23.6 25 19.5C25 14 21 11 18 5Z"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M11.5 23C7.5 22 5 18.5 5 14.5C9 15 12 17 14 20.5M24.5 23C28.5 22 31 18.5 31 14.5C27 15 24 17 22 20.5"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path d="M9 30H27" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
        <span className="font-serif text-base font-medium text-[#161413]">
          {fallbackTitle ?? 'Dáng Kiều — Áo Dài Lụa Tơ Tằm'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
