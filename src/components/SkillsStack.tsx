import { useState } from 'react';
import { Layers, Film, Box, PenTool, CheckCircle, Cpu, SlidersHorizontal, Sparkles } from 'lucide-react';
import { SOFTWARE_SKILLS } from '../data/portfolioData';

interface SkillsStackProps {
  currentLang: 'tr' | 'en';
}

export default function SkillsStack({ currentLang }: SkillsStackProps) {
  const [selectedSkill, setSelectedSkill] = useState<string>(SOFTWARE_SKILLS[0].name);

  const activeSoftware = SOFTWARE_SKILLS.find(s => s.name === selectedSkill) || SOFTWARE_SKILLS[0];

  const workflowServices = currentLang === 'tr' ? [
    {
      icon: Film,
      title: 'Post Prodüksiyon & Video Montaj',
      description: 'Haber bültenlerinden YouTube belgesellerine, sinema filmlerinden dikey Reels/Shorts kurgularına kadar ritmik, hikaye odaklı video kurgusu ve renk düzeltme.',
      keyPoints: ['35+ global ve ulusal marka ile iş birliği', 'Lumetri Color ile profesyonel renklendirme', 'Dinamik altyazı & ses senkronizasyonu'],
    },
    {
      icon: Layers,
      title: 'CGI, VFX & 3D Animasyon',
      description: 'Gerçek çekim sahnelerine kamera takibi (matchmoving) ile 3D nesnelerin kusursuz entegrasyonu, fotogerçekçi ışıklandırma ve viral sosyal medya reklamları.',
      keyPoints: ['Enza Home, Cafer Erol, Clasy Care viral reklamları', 'Sinema & Tabii çocuk dizisi compositing', 'Parçacık, duman ve sıvı simülasyonları'],
    },
    {
      icon: Box,
      title: '3D Modelleme & Ürün Görselleştirme',
      description: 'Endüstriyel ürünler, kozmetik şişeleri, mimari mekanlar ve stilize karakterlerin milimetrik CAD/poligon modellemesi ve 4K stüdyo renderları.',
      keyPoints: ['DeWalt el aletleri & mekanik parçalar', 'Fuka Coffee & Milagro şişe/ambalaj renderları', 'Mimari banyo & modern mekan atmosferleri'],
    },
    {
      icon: PenTool,
      title: 'Grafik & Ambalaj Tasarımı',
      description: 'Baskıya hazır ambalaj bıçak izi, endüstriyel etiketler, kurumsal kataloglar, açık hava tabelaları ve 300+ mobil oyun uygulama ikonları.',
      keyPoints: ['Fuka Coffee & Alessman etiket/ambalajları', '300+ Çince öğrenme oyunu vektörel ikonu', 'Aydıner Vinç 100+ sosyal medya post seti'],
    },
  ] : [
    {
      icon: Film,
      title: 'Post-Production & Video Editing',
      description: 'Rhythmic, narrative-driven editing from news analysis to YouTube history documentaries, theatrical features, and vertical short-form reels.',
      keyPoints: ['35+ commercial brands and clients served', 'Professional Lumetri Color workflows', 'Dynamic subtitle & audio track mixing'],
    },
    {
      icon: Layers,
      title: 'CGI, VFX & 3D Animation',
      description: 'Camera tracking, matchmoving, seamless 3D element integration into real footage, photorealistic lighting, and viral social media ads.',
      keyPoints: ['Enza Home, Cafer Erol, Clasy Care viral ads', 'Theatrical feature compositing passes', 'Fluid, cloth, and particle dynamics'],
    },
    {
      icon: Box,
      title: '3D Modeling & Product Visualization',
      description: 'Hard-surface industrial CAD modeling, cosmetic bottles, architectural interiors, and stylized characters with 4K studio rendering.',
      keyPoints: ['DeWalt power tools & mechanical models', 'Fuka Coffee & Milagro packaging renders', 'Architectural interior spaces & lighting'],
    },
    {
      icon: PenTool,
      title: 'Graphic & Packaging Design',
      description: 'Press-ready die-cut packaging, industrial labels, corporate catalogs, billboards, and 300+ vector game application icons.',
      keyPoints: ['Fuka Coffee & Alessman label designs', '300+ educational game vector icons', '100+ industrial social media creative sets'],
    },
  ];

  return (
    <section id="yetenekler" className="py-24 bg-[#0c0d10] border-y border-zinc-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
            <span>01. {currentLang === 'tr' ? 'Yetenekler & İş Akışı' : 'Capabilities & Workflow'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display text-balance">
            {currentLang === 'tr' ? 'Konseptten Yayına Eksiksiz Prodüksiyon Gücü' : 'End-to-End Production Powerhouse'}
          </h2>
          <p className="text-base text-zinc-300 leading-relaxed">
            {currentLang === 'tr' 
              ? 'Fikir aşamasından son render karesine kadar; markaların ihtiyaç duyduğu güçlü görsel dili, dinamik kurguyu ve yüksek prodüksiyon kalitesini bir araya getiriyorum.'
              : 'From initial concept to final render; combining compelling visual identity, dynamic pacing, and high production value.'
            }
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {workflowServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="bg-[#121316] border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-700/60 flex items-center justify-center text-amber-400 mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white font-display mb-3">
                    {service.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 space-y-2">
                  {service.keyPoints.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2 text-[11px] text-zinc-300">
                      <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Software Stack Deep-Dive */}
        <div className="bg-[#111215] border border-zinc-800 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-zinc-800 gap-4">
            <div>
              <h3 className="text-xl font-bold text-white font-display">
                {currentLang === 'tr' ? 'Kullandığım Yazılımlar & Teknik Yetkinlikler' : 'Software Mastery & Toolchain'}
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                {currentLang === 'tr' ? 'Detayları görmek için aşağıdaki yazılımlardan birini seçin.' : 'Select a program below to review production specialization.'}
              </p>
            </div>

            {/* Segmented Interactive Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-900 border border-zinc-800 rounded-xl">
              {SOFTWARE_SKILLS.map((skill) => (
                <button
                  key={skill.name}
                  onClick={() => setSelectedSkill(skill.name)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    selectedSkill === skill.name
                      ? 'bg-amber-400 text-black shadow-sm'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                  }`}
                >
                  {skill.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active Skill Focus Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span 
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-base shadow-md"
                  style={{ backgroundColor: activeSoftware.color }}
                >
                  {activeSoftware.badge}
                </span>
                <div>
                  <h4 className="text-2xl font-bold text-white font-display flex items-center gap-2">
                    <span>{activeSoftware.name}</span>
                    <span className="text-xs font-mono font-normal text-zinc-400">· {activeSoftware.experienceYears}</span>
                  </h4>
                  <p className="text-xs text-amber-400 font-medium">
                    {currentLang === 'tr' ? activeSoftware.categoryTr : activeSoftware.categoryEn}
                  </p>
                </div>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed pt-2">
                {currentLang === 'tr' ? activeSoftware.descriptionTr : activeSoftware.descriptionEn}
              </p>

              {/* Proficiency Level Bar */}
              <div className="pt-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400 font-medium">
                    {currentLang === 'tr' ? 'Üretim Yetkinlik Düzeyi' : 'Production Proficiency'}
                  </span>
                  <span className="font-mono text-amber-400 font-bold tabular-nums">
                    %{activeSoftware.level}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-500"
                    style={{ 
                      width: `${activeSoftware.level}%`,
                      backgroundColor: activeSoftware.color 
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Quick stats box for the active software */}
            <div className="lg:col-span-4 bg-zinc-900/80 border border-zinc-800 rounded-xl p-5 space-y-3">
              <div className="text-xs font-semibold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{currentLang === 'tr' ? 'Öne Çıkan Çıktılar' : 'Key Deliverables'}</span>
              </div>
              <ul className="text-xs text-zinc-400 space-y-2 leading-relaxed">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>{currentLang === 'tr' ? 'Endüstriyel ürün & ambalaj görselleştirmeleri' : 'Industrial product & packaging assets'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>{currentLang === 'tr' ? 'Yüksek çözünürlüklü sosyal medya kreatifleri' : 'High-impact social media creatives'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>{currentLang === 'tr' ? 'Broadcast & Web standartlarında master render' : 'Broadcast & web standard final masters'}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
