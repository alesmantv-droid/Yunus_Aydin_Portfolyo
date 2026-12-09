import { useState, useEffect } from 'react';
import { Menu, X, FileText, ArrowUpRight, Globe, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  currentLang: 'tr' | 'en';
  onToggleLang: () => void;
  onOpenCvModal: () => void;
  onOpenBrandsModal: () => void;
}

export default function Navbar({
  currentLang,
  onToggleLang,
  onOpenCvModal,
  onOpenBrandsModal,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = currentLang === 'tr' ? [
    { label: 'Projeler', href: '#projeler' },
    { label: 'Yetenekler', href: '#yetenekler' },
    { label: 'Deneyim', href: '#deneyim' },
    { label: 'Hakkımda', href: '#hakkimda' },
    { label: 'İletişim', href: '#iletisim' },
  ] : [
    { label: 'Projects', href: '#projeler' },
    { label: 'Capabilities', href: '#yetenekler' },
    { label: 'Experience', href: '#deneyim' },
    { label: 'About', href: '#hakkimda' },
    { label: 'Contact', href: '#iletisim' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#09090b]/90 backdrop-blur-md border-b border-zinc-800/80 py-3 shadow-lg shadow-black/20' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          {/* Zone 1: Single text element wordmark */}
          <a 
            href="#" 
            className="text-lg sm:text-2xl font-extrabold tracking-tight text-white hover:text-amber-400 transition-colors font-display whitespace-nowrap"
          >
            {PERSONAL_INFO.name}
          </a>

          {/* Zone 2: Clean text navigation links */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-7 text-sm font-medium text-zinc-300">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors relative py-1 whitespace-nowrap after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-amber-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Language Switcher */}
            <button
              onClick={onToggleLang}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-700/80 rounded-lg hover:border-zinc-500 transition-all cursor-pointer"
              title={currentLang === 'tr' ? 'Switch to English' : 'Türkçe Dilini Seç'}
              aria-label="Toggle language"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span className="uppercase tracking-wider">{currentLang === 'tr' ? 'EN' : 'TR'}</span>
            </button>

            {/* All Reference Brands Modal Trigger */}
            <button
              onClick={onOpenBrandsModal}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-amber-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-amber-500/35 hover:border-amber-400/70 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>{currentLang === 'tr' ? 'Markalar' : 'Brands'}</span>
            </button>

            {/* CV Modal Trigger */}
            <button
              onClick={onOpenCvModal}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span>{currentLang === 'tr' ? 'CV Görüntüle' : 'View Resume'}</span>
            </button>

            {/* Primary Action Button */}
            <a
              href="#iletisim"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 active:scale-95 rounded-lg shadow-sm shadow-amber-400/20 transition-all whitespace-nowrap"
            >
              <span>{currentLang === 'tr' ? 'İletişime Geç' : 'Get in Touch'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 text-zinc-400 hover:text-white focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0e0f12] border-b border-zinc-800 px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-base font-medium text-zinc-300 hover:text-amber-400 hover:bg-zinc-800/60 rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-zinc-800/80 grid grid-cols-2 gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBrandsModal();
              }}
              className="flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold text-amber-300 bg-zinc-900 border border-amber-500/35 hover:bg-zinc-800 rounded-lg cursor-pointer"
            >
              <Award className="w-4 h-4 text-amber-400" />
              <span>{currentLang === 'tr' ? 'Tüm Markalar' : 'All Brands'}</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCvModal();
              }}
              className="flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-medium text-zinc-200 bg-zinc-800 hover:bg-zinc-700 rounded-lg cursor-pointer"
            >
              <FileText className="w-4 h-4 text-amber-400" />
              <span>{currentLang === 'tr' ? 'CV Görüntüle' : 'View Resume'}</span>
            </button>
          </div>
          <a
            href="#iletisim"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-black bg-amber-400 hover:bg-amber-300 rounded-lg"
          >
            <span>{currentLang === 'tr' ? 'İletişime Geç' : 'Get in Touch'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
