import { Award, ArrowUpRight } from 'lucide-react';
import { REFERENCE_BRANDS } from '../data/portfolioData';
import { ReferenceBrand } from '../types';
import BrandLogoMark from './BrandLogoMark';

interface BrandMarqueeSectionProps {
  currentLang: 'tr' | 'en';
  onOpenBrandsModal: (selectedBrandId?: string) => void;
}

export default function BrandMarqueeSection({
  currentLang,
  onOpenBrandsModal,
}: BrandMarqueeSectionProps) {
  const halfIndex = Math.ceil(REFERENCE_BRANDS.length / 2);
  const firstRowBrands = REFERENCE_BRANDS.slice(0, halfIndex);
  const secondRowBrands = REFERENCE_BRANDS.slice(halfIndex);

  const renderBrandChip = (brand: ReferenceBrand, keyPrefix: string, idx: number) => (
    <div key={`${keyPrefix}-${brand.id}-${idx}`} className="pr-3 sm:pr-4 shrink-0">
      <button
        type="button"
        onClick={() => onOpenBrandsModal(brand.id)}
        className="group flex items-center gap-3 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-[#121316]/90 hover:bg-zinc-900 border border-zinc-800/90 hover:border-amber-400/50 transition-all duration-300 cursor-pointer text-left shadow-sm"
      >
        <BrandLogoMark brand={brand} compact />
        <div className="min-w-0">
          <div className="text-xs sm:text-sm font-bold text-zinc-100 group-hover:text-amber-300 transition-colors whitespace-nowrap font-display tracking-tight">
            {brand.name}
          </div>
          <div className="text-[10px] sm:text-[11px] text-zinc-500 group-hover:text-zinc-400 transition-colors whitespace-nowrap">
            {currentLang === 'tr' ? brand.sectorTr : brand.sectorEn}
          </div>
        </div>
      </button>
    </div>
  );

  return (
    <section
      id="markalar"
      className="py-10 sm:py-12 border-y border-zinc-800/80 bg-[#0b0c0f]/90 relative overflow-hidden"
    >
      {/* Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400 tracking-wider uppercase">
            <Award className="w-4 h-4" />
            <span>
              {currentLang === 'tr' ? 'Referans Markalar' : 'Trusted Reference Brands'}
            </span>
          </div>
          <span aria-hidden="true" className="text-zinc-600 hidden sm:inline">·</span>
          <span className="text-xs text-zinc-400">
            {currentLang === 'tr'
              ? '50+ global ve ulusal marka ile prodüksiyon iş birliği'
              : 'Production collaborations across 50+ global & local brands'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenBrandsModal()}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-amber-300 hover:text-black bg-amber-950/40 hover:bg-amber-400 border border-amber-500/35 hover:border-amber-400 rounded-lg transition-all cursor-pointer shrink-0"
        >
          <span>
            {currentLang === 'tr'
              ? `Tüm Markaları Gör (${REFERENCE_BRANDS.length})`
              : `View All Brands (${REFERENCE_BRANDS.length})`}
          </span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Marquee Stage with side fade masks */}
      <div className="relative space-y-3 sm:space-y-4">
        {/* Left & Right edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#09090b] via-[#09090b]/80 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#09090b] via-[#09090b]/80 to-transparent z-10" />

        {/* Row 1: Scrolling Left */}
        <div className="overflow-hidden group">
          <div className="flex w-max animate-marquee-left group-hover:[animation-play-state:paused]">
            {[...firstRowBrands, ...firstRowBrands].map((brand, idx) =>
              renderBrandChip(brand, 'row1', idx)
            )}
          </div>
        </div>

        {/* Row 2: Scrolling Right */}
        <div className="overflow-hidden group">
          <div className="flex w-max animate-marquee-right group-hover:[animation-play-state:paused]">
            {[...secondRowBrands, ...secondRowBrands].map((brand, idx) =>
              renderBrandChip(brand, 'row2', idx)
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
