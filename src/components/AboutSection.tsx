import { Languages, FileText, ArrowUpRight, Palette, Sparkles, Video, Box, PenTool } from 'lucide-react';
import { PERSONAL_INFO, LANGUAGES } from '../data/portfolioData';
import YunusPortrait from './YunusPortrait';

interface AboutSectionProps {
  currentLang: 'tr' | 'en';
  onOpenCvModal: () => void;
}

export default function AboutSection({ currentLang, onOpenCvModal }: AboutSectionProps) {
  const creativePillars = currentLang === 'tr' ? [
    {
      icon: Video,
      title: 'Post-Prodüksiyon & Dinamik Kurgu',
      desc: 'İzleyiciyi ekranda tutan ritmik kurgu, doğru renk derecelendirme (color grading), ses miksajı ve hikaye akışı yönetimi.',
    },
    {
      icon: Sparkles,
      title: 'CGI, VFX & Kamera Takibi',
      desc: 'Canlı çekim görüntülere 3D nesnelerin ve parçacıkların kusursuz entegrasyonu, fotogerçekçi gölge ve ışık eşleştirmesi.',
    },
    {
      icon: Box,
      title: '3D Modelleme & Fotogerçekçi Render',
      desc: 'Ürün, mekan ve ambalajların milimetrik hassasiyetle 3D modellenmesi ve e-ticaret/katalog için stüdyo aydınlatması.',
    },
    {
      icon: PenTool,
      title: 'Görsel Kimlik & Ambalaj Tasarımı',
      desc: 'Baskıya hazır ambalaj bıçak izi, endüstriyel etiketler, kurumsal kataloglar ve yüksek çözünürlüklü dijital kreatifler.',
    },
  ] : [
    {
      icon: Video,
      title: 'Post-Production & Dynamic Editing',
      desc: 'High-retention rhythmic editing, color grading, multi-track audio design, and narrative pacing.',
    },
    {
      icon: Sparkles,
      title: 'CGI, VFX & Camera Tracking',
      desc: 'Seamless matchmoving, live-action integration of 3D objects, and photorealistic lighting alignment.',
    },
    {
      icon: Box,
      title: '3D Modeling & Photoreal Renders',
      desc: 'Precision hard-surface modeling, luxury packaging, and 4K commercial studio lighting setups.',
    },
    {
      icon: PenTool,
      title: 'Visual Identity & Packaging Design',
      desc: 'Press-ready die-cut packaging, industrial labels, sales catalogs, and digital brand collateral.',
    },
  ];

  return (
    <section id="hakkimda" className="py-24 bg-[#09090b] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
            <span>04. {currentLang === 'tr' ? 'Hakkımda & Stüdyo' : 'About & Studio'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display text-balance">
            {currentLang === 'tr' ? 'Yaratıcı Vizyon ve Kusursuz İş Akışı' : 'Creative Vision & Seamless Workflow'}
          </h2>
          <p className="text-base text-zinc-300">
            {currentLang === 'tr' 
              ? 'Tasarım ve video projelerini yalnızca estetik bir bakışla değil, izleyiciyi yakalayan ve markayı öne çıkaran stratejik bir anlayışla üretiyorum.'
              : 'Delivering design and video projects with a strategic focus that engages audiences and elevates brand presence.'
            }
          </p>
        </div>

        {/* 2-Column Grid: Bio & Image Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          
          {/* Left Column: Personal Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#121316] border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
                <h3 className="text-xl font-bold text-white font-display">
                  {currentLang === 'tr' ? 'Yunus Aydın Kimdir?' : 'Who is Yunus Aydın?'}
                </h3>
                <span className="text-xs font-mono text-amber-400 font-medium">
                  {currentLang === 'tr' ? 'Multidisipliner Tasarımcı' : 'Multidisciplinary Designer'}
                </span>
              </div>
              
              <div className="space-y-4 text-sm text-zinc-300 leading-relaxed">
                <p>
                  {currentLang === 'tr' ? PERSONAL_INFO.aboutTr : PERSONAL_INFO.aboutEn}
                </p>
                <p>
                  {currentLang === 'tr'
                    ? 'Yıllara dayanan pratik prodüksiyon tecrübemle hem 50\'den fazla markanın ve ajansın yüksek hacimli viral reklam kampanyalarını (1000+ viral UGC performans videosu) aksatmadan yönetiyor hem de sinema filmleri ve TV çizgi dizilerindeki en ince compositing ve renk katmanlarına sanatsal bir titizlikle odaklanıyorum.'
                    : 'With extensive hands-on production expertise, I seamlessly manage high-volume viral campaigns for over 50 global and local brands (1000+ viral UGC performance edits) while maintaining meticulous artistic craftsmanship for feature films and animated series.'
                  }
                </p>
              </div>

              {/* Quick links & CV button */}
              <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center gap-3">
                <button
                  onClick={onOpenCvModal}
                  className="px-4 py-2.5 text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{currentLang === 'tr' ? 'Özgeçmişi (CV) Görüntüle' : 'View Curriculum Vitae'}</span>
                </button>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 rounded-xl transition-colors flex items-center gap-1.5"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={PERSONAL_INFO.artstation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 rounded-xl transition-colors flex items-center gap-1.5"
                >
                  <span>ArtStation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Language Proficiencies */}
            <div className="bg-[#121316] border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2">
                <Languages className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold text-white font-display">
                  {currentLang === 'tr' ? 'Konuştuğu Diller & Küresel İletişim' : 'Languages & Global Communication'}
                </h3>
              </div>

              <div className="space-y-4">
                {LANGUAGES.map((lang, lIdx) => (
                  <div key={lIdx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">
                        {currentLang === 'tr' ? lang.languageTr : lang.languageEn}
                      </span>
                      <span className="text-zinc-400">
                        {currentLang === 'tr' ? lang.levelTr : lang.levelEn}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-amber-400 transition-all duration-500"
                        style={{ width: `${lang.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Visual Portrait Showcase (The uploaded studio photo) */}
          <div className="lg:col-span-6 space-y-6">
            <YunusPortrait currentLang={currentLang} />

            {/* Production Principles */}
            <div className="bg-[#121316] border border-zinc-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/80">
                <Palette className="w-4 h-4 text-amber-400" />
                <h4 className="text-sm font-bold text-white font-display">
                  {currentLang === 'tr' ? 'Üretim Disiplini & Yaklaşımım' : 'Production Principles'}
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {creativePillars.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={idx} className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800/80 space-y-1 hover:border-zinc-700 transition-colors">
                      <div className="flex items-center gap-1.5 text-white font-bold text-xs">
                        <Icon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">{pillar.title}</span>
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-snug">
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Trust Callout */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-950/20 via-zinc-900 to-black border border-amber-500/20 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-400 tracking-wider uppercase block">
                  {currentLang === 'tr' ? 'Kanıtlanmış Teslim Gücü' : 'Proven Track Record'}
                </span>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {currentLang === 'tr'
                    ? 'TRT Diyanet Çocuk, Tabii, Enza Home, Şekerci Cafer Erol, Fuka Coffee ve küresel markalar için 3,000+ video ve görsel teslimi.'
                    : '3,000+ completed deliverables for broadcast channels (TRT, Tabii), top tier brands (Enza Home, Cafer Erol), and global DTC agencies.'
                  }
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
