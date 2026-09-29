import { ArrowUp, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  currentLang: 'tr' | 'en';
}

export default function Footer({ currentLang }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#08080a] border-t border-zinc-800/80 py-12 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-zinc-800/80">
          
          {/* Brand */}
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xl font-extrabold text-white font-display tracking-tight">
              {PERSONAL_INFO.name}
            </span>
            <p className="text-xs text-zinc-500">
              {currentLang === 'tr' ? PERSONAL_INFO.titleTr : PERSONAL_INFO.titleEn} · {PERSONAL_INFO.location}
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-zinc-400">
            <a href="#projeler" className="hover:text-amber-400 transition-colors">
              {currentLang === 'tr' ? 'Projeler' : 'Projects'}
            </a>
            <a href="#yetenekler" className="hover:text-amber-400 transition-colors">
              {currentLang === 'tr' ? 'Yetenekler' : 'Capabilities'}
            </a>
            <a href="#deneyim" className="hover:text-amber-400 transition-colors">
              {currentLang === 'tr' ? 'Deneyim' : 'Experience'}
            </a>
            <a href="#hakkimda" className="hover:text-amber-400 transition-colors">
              {currentLang === 'tr' ? 'Hakkımda' : 'About'}
            </a>
            <a href="#iletisim" className="hover:text-amber-400 transition-colors">
              {currentLang === 'tr' ? 'İletişim' : 'Contact'}
            </a>
          </div>

          {/* Scroll to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Scroll to top"
          >
            <span>{currentLang === 'tr' ? 'Yukarı Çık' : 'Back to Top'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <p>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. {currentLang === 'tr' ? 'Tüm hakları saklıdır.' : 'All rights reserved.'}
          </p>
          <div className="flex items-center gap-4">
            <a href={PERSONAL_INFO.vimeo} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 transition-colors">
              Vimeo
            </a>
            <span aria-hidden="true" className="text-zinc-800">/</span>
            <a href={PERSONAL_INFO.artstation} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 transition-colors">
              ArtStation
            </a>
            <span aria-hidden="true" className="text-zinc-800">/</span>
            <a href={PERSONAL_INFO.bionluk} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 transition-colors">
              Bionluk
            </a>
            <span aria-hidden="true" className="text-zinc-800">/</span>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 transition-colors">
              LinkedIn
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
