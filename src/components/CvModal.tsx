import { useEffect } from 'react';
import { X, Printer, Mail, Phone, MapPin, ExternalLink, Globe, Briefcase } from 'lucide-react';
import { PERSONAL_INFO, WORK_EXPERIENCE, LANGUAGES, SOFTWARE_SKILLS } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: 'tr' | 'en';
}

export default function CvModal({ isOpen, onClose, currentLang }: CvModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-[#121316] border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Action Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-[#16171b]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
            <h3 className="text-base font-bold text-white font-display">
              {PERSONAL_INFO.name} · {currentLang === 'tr' ? 'Profesyonel Özgeçmiş (CV)' : 'Professional Resume (CV)'}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-zinc-200 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors cursor-pointer"
              title="Yazdır veya PDF Kaydet"
            >
              <Printer className="w-3.5 h-3.5 text-amber-400" />
              <span>{currentLang === 'tr' ? 'Yazdır / PDF' : 'Print / PDF'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
              aria-label="Close CV modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable CV Document Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-[#0e0f12] text-zinc-200 print:bg-white print:text-black">
          
          {/* Header section */}
          <div className="border-b border-zinc-800 pb-6 print:border-black/20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-white print:text-black font-display tracking-tight">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-sm font-semibold text-amber-400 print:text-amber-700 mt-1">
                  {currentLang === 'tr' ? PERSONAL_INFO.titleTr : PERSONAL_INFO.titleEn}
                </p>
                <p className="text-xs text-zinc-400 print:text-zinc-600 mt-0.5">
                  {currentLang === 'tr' ? PERSONAL_INFO.leadTitleTr : PERSONAL_INFO.leadTitleEn}
                </p>
              </div>

              {/* Contact metadata */}
              <div className="text-xs text-zinc-300 print:text-zinc-700 space-y-1">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span className="font-mono">{PERSONAL_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-amber-400" />
                  <span className="font-mono">{PERSONAL_INFO.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-amber-400 print:text-amber-700 uppercase tracking-widest font-mono">
              {currentLang === 'tr' ? 'Özet & Profesyonel Profil' : 'Executive Summary'}
            </h2>
            <p className="text-xs leading-relaxed text-zinc-300 print:text-zinc-800">
              {currentLang === 'tr' ? PERSONAL_INFO.aboutTr : PERSONAL_INFO.aboutEn}
            </p>
          </div>

          {/* Work Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-amber-400 print:text-amber-700 uppercase tracking-widest font-mono flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5" />
              <span>{currentLang === 'tr' ? 'İş Deneyimi' : 'Professional Experience'}</span>
            </h2>

            <div className="space-y-6">
              {WORK_EXPERIENCE.map((exp) => (
                <div key={exp.id} className="space-y-1.5 border-l-2 border-zinc-800 pl-4 print:border-zinc-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                    <span className="font-bold text-white print:text-black">
                      {currentLang === 'tr' ? exp.roleTr : exp.roleEn} — <span className="text-amber-400 print:text-zinc-800">{exp.company}</span>
                    </span>
                    <span className="font-mono text-zinc-400 print:text-zinc-600 text-[11px]">
                      {currentLang === 'tr' ? exp.periodTr : exp.periodEn} · {exp.location}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-300 print:text-zinc-700 leading-relaxed">
                    {currentLang === 'tr' ? exp.descriptionTr : exp.descriptionEn}
                  </p>
                  <ul className="list-disc list-inside text-[11px] text-zinc-400 print:text-zinc-600 space-y-0.5">
                    {(currentLang === 'tr' ? exp.highlightsTr : exp.highlightsEn).map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-amber-400 print:text-amber-700 uppercase tracking-widest font-mono">
              {currentLang === 'tr' ? 'Konuştuğu Diller' : 'Languages'}
            </h3>
            <ul className="text-xs text-zinc-300 print:text-zinc-700 space-y-1">
              {LANGUAGES.map((l, i) => (
                <li key={i} className="flex justify-between">
                  <span className="font-medium text-white print:text-black">{currentLang === 'tr' ? l.languageTr : l.languageEn}</span>
                  <span className="text-zinc-400">{currentLang === 'tr' ? l.levelTr : l.levelEn}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Software Stack */}
          <div className="pt-2 border-t border-zinc-800 print:border-zinc-300">
            <h3 className="text-xs font-bold text-amber-400 print:text-amber-700 uppercase tracking-widest font-mono mb-2">
              {currentLang === 'tr' ? 'Yazılım & Program Yetkinlikleri' : 'Production Software Stack'}
            </h3>
            <div className="flex flex-wrap gap-2 text-xs">
              {SOFTWARE_SKILLS.map((s, i) => (
                <span key={i} className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 text-zinc-200 print:border-zinc-400 print:text-black rounded">
                  {s.name} ({s.experienceYears})
                </span>
              ))}
            </div>
          </div>

          {/* Portfolio Links */}
          <div className="pt-4 border-t border-zinc-800 print:border-zinc-300 text-xs text-zinc-400 print:text-zinc-700 flex flex-wrap gap-4">
            <a href={PERSONAL_INFO.vimeo} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">
              Vimeo: {PERSONAL_INFO.vimeo}
            </a>
            <a href={PERSONAL_INFO.artstation} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">
              ArtStation: {PERSONAL_INFO.artstation}
            </a>
            <a href={PERSONAL_INFO.bionluk} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">
              Bionluk: {PERSONAL_INFO.bionluk}
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}
