import { useEffect, useState, useMemo } from 'react';
import { X, Search, Award, ArrowUpRight } from 'lucide-react';
import { REFERENCE_BRANDS } from '../data/portfolioData';
import { ReferenceBrand } from '../types';
import BrandLogoMark from './BrandLogoMark';

interface BrandsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: 'tr' | 'en';
  highlightedBrandId?: string;
  onSelectBrandToFilter: (searchKeyword: string) => void;
}

export default function BrandsModal({
  isOpen,
  onClose,
  currentLang,
  highlightedBrandId,
  onSelectBrandToFilter,
}: BrandsModalProps) {
  const [activeGroup, setActiveGroup] = useState<'all' | ReferenceBrand['group']>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      if (highlightedBrandId) {
        const target = REFERENCE_BRANDS.find((b) => b.id === highlightedBrandId);
        if (target) {
          setActiveGroup('all');
          setSearchQuery('');
        }
      }
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, highlightedBrandId]);

  const groups = currentLang === 'tr' ? [
    { id: 'all', label: 'Tüm Markalar', count: REFERENCE_BRANDS.length },
    { id: 'ai-cgi', label: 'AI, CGI & 3D Reklam', count: REFERENCE_BRANDS.filter(b => b.group === 'ai-cgi').length },
    { id: 'media', label: 'TV, Sinema & Medya', count: REFERENCE_BRANDS.filter(b => b.group === 'media').length },
    { id: 'retail', label: 'Perakende & Marka', count: REFERENCE_BRANDS.filter(b => b.group === 'retail').length },
    { id: 'corporate', label: 'Kurumsal, Sanat & Endüstri', count: REFERENCE_BRANDS.filter(b => b.group === 'corporate').length },
  ] : [
    { id: 'all', label: 'All Brands', count: REFERENCE_BRANDS.length },
    { id: 'ai-cgi', label: 'AI, CGI & 3D Ads', count: REFERENCE_BRANDS.filter(b => b.group === 'ai-cgi').length },
    { id: 'media', label: 'TV, Cinema & Media', count: REFERENCE_BRANDS.filter(b => b.group === 'media').length },
    { id: 'retail', label: 'Retail & Consumer', count: REFERENCE_BRANDS.filter(b => b.group === 'retail').length },
    { id: 'corporate', label: 'Corporate, Art & Industry', count: REFERENCE_BRANDS.filter(b => b.group === 'corporate').length },
  ];

  const filteredBrands = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return REFERENCE_BRANDS.filter((brand) => {
      const matchesGroup = activeGroup === 'all' || brand.group === activeGroup;
      const matchesSearch =
        !q ||
        brand.name.toLowerCase().includes(q) ||
        brand.sectorTr.toLowerCase().includes(q) ||
        brand.sectorEn.toLowerCase().includes(q) ||
        brand.workSummaryTr.toLowerCase().includes(q) ||
        brand.workSummaryEn.toLowerCase().includes(q);
      return matchesGroup && matchesSearch;
    });
  }, [activeGroup, searchQuery]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#121316] border border-zinc-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-zinc-800 bg-[#16171b] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Award className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-white font-display truncate">
                {currentLang === 'tr'
                  ? 'Referans Markalar & İş Birlikleri'
                  : 'Reference Brands & Collaborations'}
              </h3>
              <p className="text-[11px] text-zinc-400 truncate">
                {currentLang === 'tr'
                  ? '50+ global ve ulusal marka ile tamamlanan projelerden seçkiler'
                  : 'Selected commercial partnerships across 50+ global & local brands'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer shrink-0"
            aria-label="Close brands modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-zinc-800/80 bg-[#121316] space-y-3 shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Search input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder={currentLang === 'tr' ? 'Marka veya sektör ara...' : 'Search brand or sector...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 text-xs text-white bg-zinc-900 border border-zinc-700/80 rounded-xl focus:outline-none focus:border-amber-400 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white text-xs cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="text-xs text-zinc-400 font-mono">
              {filteredBrands.length} / {REFERENCE_BRANDS.length}{' '}
              {currentLang === 'tr' ? 'Listelenen Marka (Toplam 50+)' : 'Listed Brands (50+ Total)'}
            </div>
          </div>

          {/* Group Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {groups.map((grp) => (
              <button
                key={grp.id}
                type="button"
                onClick={() => setActiveGroup(grp.id as 'all' | ReferenceBrand['group'])}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeGroup === grp.id
                    ? 'bg-amber-400 text-black'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                }`}
              >
                <span>{grp.label}</span>
                <span
                  className={`text-[10px] px-1.5 rounded ${
                    activeGroup === grp.id ? 'bg-black/20 text-black font-bold' : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {grp.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Brands Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto bg-[#0e0f12] flex-1">
          {filteredBrands.length === 0 ? (
            <div className="py-16 text-center space-y-2 text-zinc-400">
              <p className="text-sm font-semibold text-white">
                {currentLang === 'tr' ? 'Aramanızla eşleşen marka bulunamadı' : 'No brands match your search'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveGroup('all');
                  setSearchQuery('');
                }}
                className="px-3.5 py-1.5 text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 rounded-lg cursor-pointer"
              >
                {currentLang === 'tr' ? 'Filtreleri Sıfırla' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredBrands.map((brand) => {
                const isHighlighted = highlightedBrandId === brand.id;
                return (
                  <div
                    key={brand.id}
                    className={`group rounded-xl p-4 bg-[#121316] border transition-all duration-300 flex flex-col justify-between gap-3 ${
                      isHighlighted
                        ? 'border-amber-400 ring-1 ring-amber-400/50 bg-amber-950/10'
                        : 'border-zinc-800 hover:border-zinc-600'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <BrandLogoMark brand={brand} />
                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm font-bold text-white font-display truncate group-hover:text-amber-300 transition-colors">
                            {brand.name}
                          </h4>
                          <p className="text-[11px] text-zinc-400 truncate">
                            {currentLang === 'tr' ? brand.sectorTr : brand.sectorEn}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {currentLang === 'tr' ? brand.workSummaryTr : brand.workSummaryEn}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-zinc-800/80 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        {brand.group === 'ai-cgi'
                          ? 'AI / CGI / VFX'
                          : brand.group === 'media'
                          ? 'TV / MEDIA'
                          : brand.group === 'retail'
                          ? 'BRAND / RETAIL'
                          : 'CORPORATE / ART'}
                      </span>

                      <button
                        type="button"
                        onClick={() => onSelectBrandToFilter(brand.searchKeyword)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300 cursor-pointer transition-colors"
                      >
                        <span>{currentLang === 'tr' ? 'Çalışmaları Gör' : 'View Works'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
