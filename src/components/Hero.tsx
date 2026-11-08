import { Play, Sparkles, Video, ArrowDown, ExternalLink, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';

interface HeroProps {
  currentLang: 'tr' | 'en';
  onPlayFeaturedVideo: (projectId: string) => void;
  onOpenCvModal: () => void;
}

export default function Hero({ currentLang, onPlayFeaturedVideo }: HeroProps) {
  // Select the official Showreel as the featured showcase
  const featuredProject = PROJECTS.find(p => p.id === 'yunus-aydin-showreel') || PROJECTS[0];

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-48 right-10 w-[350px] h-[350px] bg-orange-600/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bold Typographic Hierarchy & Claims */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Clean unboxed kicker with separator */}
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-400 tracking-wide">
              <span>{PERSONAL_INFO.name}</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="text-zinc-300">
                {currentLang === 'tr' ? PERSONAL_INFO.titleTr : PERSONAL_INFO.titleEn}
              </span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="text-zinc-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
                {currentLang === 'tr' ? 'Yeni Projeler İçin Uygun' : 'Available for Work'}
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] text-balance">
              {currentLang === 'tr' ? (
                <>
                  Fikirleri <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-yellow-500">izlenen görsellere</span> çeviriyorum
                </>
              ) : (
                <>
                  Turning ideas into <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-yellow-500">visuals that get watched</span>
                </>
              )}
            </h1>

            {/* Sub-prose */}
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl font-normal">
              {currentLang === 'tr' ? (
                <>
                  Markalar, reklam kampanyaları ve yapımlar için 3D animasyon, CGI görsel efektler ve yüksek tempolu video kurguları üretiyorum.
                </>
              ) : (
                <>
                  Creating 3D animation, CGI visual effects, and high-impact video editing for commercial brands, advertising campaigns, and media productions.
                </>
              )}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projeler"
                className="px-6 py-3.5 text-sm font-semibold text-black bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg shadow-amber-400/20 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>{currentLang === 'tr' ? 'Çalışmaları İncele' : 'Explore Portfolio'}</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <button
                onClick={() => onPlayFeaturedVideo(featuredProject.id)}
                className="px-6 py-3.5 text-sm font-medium text-white bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700/80 hover:border-amber-400/60 rounded-xl active:scale-95 transition-all flex items-center gap-2.5 cursor-pointer group"
              >
                <div className="w-6 h-6 rounded-full bg-amber-400/20 flex items-center justify-center text-amber-400 group-hover:bg-amber-400 group-hover:text-black transition-colors">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>
                <span>{currentLang === 'tr' ? 'Showreeli İzle (1:06)' : 'Watch Showreel (1:06)'}</span>
              </button>
            </div>

            {/* Quick trust metrics adjacent to claim */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-zinc-800/80">
              {PERSONAL_INFO.metrics.map((metric, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white font-display tabular-nums tracking-tight">
                    {metric.value}
                  </div>
                  <div className="text-xs text-zinc-400 font-normal leading-snug">
                    {currentLang === 'tr' ? metric.labelTr : metric.labelEn}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Visual Showcase Frame / 3D Post-Production Stage */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer decorative glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-2xl blur-xl opacity-75" />

              {/* Main Card Frame */}
              <div className="relative rounded-2xl bg-[#121316] border border-zinc-800 p-5 shadow-2xl overflow-hidden">
                
                {/* Visual Viewport Header */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800 text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block animate-pulse" />
                    <span className="text-xs font-bold text-white font-display tracking-wide uppercase">
                      {currentLang === 'tr' ? 'Showreel · Seçilmiş Çalışma' : 'Showreel · Featured Work'}
                    </span>
                  </div>
                  <span className="text-[11px] text-amber-400 font-mono font-semibold">
                    2025 OFFICIAL
                  </span>
                </div>

                {/* Media Showcase Graphic Area */}
                <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-950 border border-zinc-700/50 flex flex-col justify-between p-4 group">
                  
                  {featuredProject.thumbnailUrl && (
                    <img
                      src={featuredProject.thumbnailUrl}
                      alt={featuredProject.title}
                      className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  )}

                  {/* Gradient Overlay for contrast and readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/60 group-hover:via-black/30 transition-colors" />

                  {/* Top Badge inside media */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-2.5 py-1 text-[11px] font-semibold tracking-wide text-amber-300 bg-black/60 border border-amber-500/30 rounded-md backdrop-blur-md">
                      {currentLang === 'tr' ? 'OFFICIAL SHOWREEL' : 'OFFICIAL SHOWREEL'}
                    </span>
                    <span className="text-[11px] text-zinc-300 font-mono px-2 py-0.5 rounded bg-black/50 backdrop-blur-sm border border-zinc-800">
                      50+ Marka · 1000+ Video · 8+ Yıl
                    </span>
                  </div>

                  {/* Center Play Button Trigger */}
                  <div className="relative z-10 my-auto text-center py-4">
                    <button
                      onClick={() => onPlayFeaturedVideo(featuredProject.id)}
                      className="mx-auto w-14 h-14 rounded-full bg-amber-400 text-black flex items-center justify-center shadow-xl shadow-amber-400/40 group-hover:scale-110 active:scale-95 transition-all cursor-pointer"
                      aria-label="Play showreel video"
                    >
                      <Play className="w-6 h-6 fill-current ml-1" />
                    </button>
                    <p className="text-sm text-white font-bold mt-3 drop-shadow-md">
                      {featuredProject.title}
                    </p>
                    <p className="text-[11px] text-amber-300/90 font-medium">
                      {currentLang === 'tr' ? 'Showreeli oynatmak için tıklayın' : 'Click to stream showreel'}
                    </p>
                  </div>

                  {/* Bottom bar inside media */}
                  <div className="relative z-10 flex items-center justify-between text-[11px] text-zinc-400 pt-2 border-t border-zinc-800/60">
                    <div className="flex items-center gap-1.5">
                      <Video className="w-3.5 h-3.5 text-amber-400" />
                      <span>{currentLang === 'tr' ? 'CGI · 3D · VFX · AI · UGC' : 'CGI · 3D · VFX · AI · UGC'}</span>
                    </div>
                    <span className="font-mono text-zinc-300">1:06 · 4K / HD</span>
                  </div>
                </div>

                {/* Software Mastery Strip */}
                <div className="mt-5 space-y-2">
                  <div className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider flex items-center justify-between">
                    <span>{currentLang === 'tr' ? 'Uzmanlık Yazılımları' : 'Core Production Stack'}</span>
                    <span className="text-amber-400/80 font-mono text-[10px]">VERIFIED PRO</span>
                  </div>

                  <div className="grid grid-cols-5 gap-2 text-center">
                    <div className="p-2 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-orange-500/50 transition-colors">
                      <div className="text-xs font-bold text-orange-400">Blender</div>
                      <div className="text-[10px] text-zinc-500">3D / CGI</div>
                    </div>
                    <div className="p-2 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-indigo-500/50 transition-colors">
                      <div className="text-xs font-bold text-indigo-400">Ae</div>
                      <div className="text-[10px] text-zinc-500">VFX / Mo</div>
                    </div>
                    <div className="p-2 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-purple-500/50 transition-colors">
                      <div className="text-xs font-bold text-purple-400">Pr</div>
                      <div className="text-[10px] text-zinc-500">Kurgu</div>
                    </div>
                    <div className="p-2 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-amber-500/50 transition-colors">
                      <div className="text-xs font-bold text-amber-400">Ai</div>
                      <div className="text-[10px] text-zinc-500">Vektörel</div>
                    </div>
                    <div className="p-2 rounded-lg bg-zinc-900/90 border border-zinc-800 hover:border-sky-500/50 transition-colors">
                      <div className="text-xs font-bold text-sky-400">Ps</div>
                      <div className="text-[10px] text-zinc-500">Tasarım</div>
                    </div>
                  </div>
                </div>

                {/* Direct Portfolio Channels */}
                <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
                  <span className="text-[11px] text-zinc-500">{currentLang === 'tr' ? 'Resmi Kanallar:' : 'Official Profiles:'}</span>
                  <div className="flex items-center gap-3">
                    <a
                      href={PERSONAL_INFO.vimeo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-amber-400 transition-colors flex items-center gap-1"
                    >
                      <span>Vimeo</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                    <span aria-hidden="true" className="text-zinc-700">·</span>
                    <a
                      href={PERSONAL_INFO.artstation}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-amber-400 transition-colors flex items-center gap-1"
                    >
                      <span>ArtStation</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                    <span aria-hidden="true" className="text-zinc-700">·</span>
                    <a
                      href={PERSONAL_INFO.bionluk}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-amber-400 transition-colors flex items-center gap-1"
                    >
                      <span>Bionluk</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
