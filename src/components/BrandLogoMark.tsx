import { useState } from 'react';
import { ReferenceBrand } from '../types';

interface BrandLogoMarkProps {
  brand: ReferenceBrand;
  compact?: boolean;
}

export default function BrandLogoMark({ brand, compact = false }: BrandLogoMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const initials = brand.name
    .replace(/&|·|\./g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  if (brand.logoUrl && !imgFailed) {
    const isLight = brand.logoBg === 'light';
    const isCover = brand.logoFit === 'cover';
    const isWide = Boolean(brand.logoWide);

    const sizeClass = isWide
      ? compact
        ? 'h-9 min-w-[4.75rem] max-w-[6.25rem] px-2 py-1.5'
        : 'h-11 min-w-[5.5rem] max-w-[7.25rem] px-2.5 py-1.5'
      : compact
        ? `w-9 h-9 ${isCover ? '' : 'p-1'}`
        : `w-11 h-11 ${isCover ? '' : 'p-1.5'}`;

    const surfaceClass = brand.logoBgColor
      ? 'border-white/10'
      : isLight
        ? 'bg-white border-white/80'
        : 'bg-zinc-900 border-zinc-700/70';

    return (
      <div
        className={`shrink-0 rounded-xl flex items-center justify-center overflow-hidden border transition-all duration-300 group-hover:border-zinc-400/70 ${sizeClass} ${surfaceClass}`}
        style={
          brand.logoBgColor
            ? { backgroundColor: brand.logoBgColor }
            : isLight
              ? { boxShadow: '0 1px 3px rgba(0,0,0,0.35)' }
              : { boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }
        }
      >
        <img
          src={brand.logoUrl}
          alt={brand.name}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`w-full h-full select-none ${
            isCover ? 'object-cover' : 'object-contain'
          }`}
        />
      </div>
    );
  }

  const renderGlyph = () => {
    switch (brand.id) {
      case 'trt-tabii':
        return (
          <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none">
            <rect x="3" y="5" width="22" height="16" rx="3" stroke="currentColor" strokeWidth="1.8" />
            <path d="M12 10L17.5 13L12 16V10Z" fill="currentColor" />
            <path d="M9 24H19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case 'english-home':
        return (
          <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none">
            <path d="M4 13L14 5L24 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 11.5V23H21V11.5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M11.5 23V16.5H16.5V23" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        );
      case 'enza-home':
        return (
          <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none">
            <path d="M5 17C5 14.5 7 13 9.5 13H18.5C21 13 23 14.5 23 17V20H5V17Z" stroke="currentColor" strokeWidth="1.8" />
            <path d="M7 13V9.5C7 8.1 8.1 7 9.5 7H18.5C19.9 7 21 8.1 21 9.5V13" stroke="currentColor" strokeWidth="1.8" />
            <path d="M7 20V22.5M21 20V22.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case 'cagri-market':
        return (
          <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none">
            <path d="M4 6H7.5L10 18.5H21.5L23.5 9.5H8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="11.5" cy="22.5" r="1.5" fill="currentColor" />
            <circle cx="19.5" cy="22.5" r="1.5" fill="currentColor" />
          </svg>
        );
      case 'watsons-clasy':
        return (
          <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none">
            <path d="M14 4L16.5 10.5L23 13L16.5 15.5L14 22L11.5 15.5L5 13L11.5 10.5L14 4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          </svg>
        );
      case 'sekerci-cafer-erol':
        return (
          <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none">
            <path d="M14 5C17 9 21 11.5 21 16A7 7 0 1 1 7 16C7 11.5 11 9 14 5Z" stroke="currentColor" strokeWidth="1.8" />
            <path d="M11 16.5C11.5 18 12.8 19 14.5 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        );
      case 'icon-com':
        return (
          <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none">
            <polygon points="10,6 22,14 10,22" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M5 7V21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case 'tercuman-medya':
        return (
          <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none">
            <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="1.8" />
            <ellipse cx="14" cy="14" rx="4" ry="9.5" stroke="currentColor" strokeWidth="1.4" />
            <path d="M4.8 14H23.2" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        );
      case 'fuka-coffee':
        return (
          <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none">
            <path d="M6 12H19V18.5A5.5 5.5 0 0 1 13.5 24H11.5A5.5 5.5 0 0 1 6 18.5V12Z" stroke="currentColor" strokeWidth="1.8" />
            <path d="M19 13.5H21.5A2.5 2.5 0 0 1 21.5 18.5H19" stroke="currentColor" strokeWidth="1.8" />
            <path d="M10 8C10 6.5 11.5 6 11.5 4.5M14.5 8C14.5 6.5 16 6 16 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );
      case 'aydiner-vinc':
        return (
          <svg viewBox="0 0 28 28" className="w-5 h-5" fill="none">
            <path d="M6 23V6H22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6 12L13 6" stroke="currentColor" strokeWidth="1.6" />
            <path d="M18 6V14.5C18 15.8 19.8 15.8 19.8 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      default:
        return (
          <span className="text-[11px] font-extrabold font-display tracking-tight">
            {initials}
          </span>
        );
    }
  };

  return (
    <div
      className={`shrink-0 rounded-xl flex items-center justify-center border border-zinc-700/70 bg-zinc-900/90 text-zinc-200 transition-all duration-300 group-hover:border-zinc-500 group-hover:text-white ${
        compact ? 'w-9 h-9' : 'w-11 h-11'
      }`}
      style={{
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
      }}
    >
      <div
        className="flex items-center justify-center transition-colors"
        style={{ color: brand.accentColor }}
      >
        {renderGlyph()}
      </div>
    </div>
  );
}
