import { useState, useMemo, useEffect } from 'react';
import { Play, ExternalLink, Search, Sparkles, Filter, Video, Box, PenTool } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCategory, ProjectItem } from '../types';

interface PortfolioGridProps {
  currentLang: 'tr' | 'en';
  onSelectProject: (project: ProjectItem) => void;
  externalSearch?: { query: string; token: number } | null;
}

export default function PortfolioGrid({
  currentLang,
  onSelectProject,
  externalSearch,
}: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (externalSearch && externalSearch.token > 0) {
      setActiveCategory('all');
      setSearchQuery(externalSearch.query);
    }
  }, [externalSearch]);

  const categories = currentLang === 'tr' ? [
    { id: 'all', label: 'Tüm Çalışmalar', count: PROJECTS.length },
    { id: 'ai-video', label: 'AI & Yapay Zeka', count: PROJECTS.filter(p => p.category === 'ai-video').length },
    { id: 'cgi-vfx', label: 'CGI & 3D Animasyon', count: PROJECTS.filter(p => p.category === 'cgi-vfx').length },
    { id: 'post-production', label: 'Post Prodüksiyon & Kurgu', count: PROJECTS.filter(p => p.category === 'post-production').length },
    { id: 'social-reels', label: 'Sosyal Medya & UGC Reels', count: PROJECTS.filter(p => p.category === 'social-reels').length },
    { id: 'modeling-render', label: '3D Modelleme & Render', count: PROJECTS.filter(p => p.category === 'modeling-render').length },
    { id: 'graphic-branding', label: 'Grafik & Ambalaj Tasarımı', count: PROJECTS.filter(p => p.category === 'graphic-branding').length },
  ] : [
    { id: 'all', label: 'All Projects', count: PROJECTS.length },
    { id: 'ai-video', label: 'AI & Generative Video', count: PROJECTS.filter(p => p.category === 'ai-video').length },
    { id: 'cgi-vfx', label: 'CGI & 3D Animation', count: PROJECTS.filter(p => p.category === 'cgi-vfx').length },
    { id: 'post-production', label: 'Post-Production & Edits', count: PROJECTS.filter(p => p.category === 'post-production').length },
    { id: 'social-reels', label: 'Social & UGC Reels', count: PROJECTS.filter(p => p.category === 'social-reels').length },
    { id: 'modeling-render', label: '3D Modeling & Renders', count: PROJECTS.filter(p => p.category === 'modeling-render').length },
    { id: 'graphic-branding', label: 'Graphic & Packaging', count: PROJECTS.filter(p => p.category === 'graphic-branding').length },
  ];

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || 
        project.title.toLowerCase().includes(q) ||
        project.client.toLowerCase().includes(q) ||
        project.descriptionTr.toLowerCase().includes(q) ||
        project.descriptionEn.toLowerCase().includes(q) ||
        project.software.some(s => s.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="projeler" className="py-24 bg-[#09090b] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
              <span>02. {currentLang === 'tr' ? 'Seçilmiş İşler' : 'Selected Works'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display text-balance">
              {currentLang === 'tr' ? 'Gerçek Markalar, Ölçülebilir Etki' : 'Commercial Craft & Creative Impact'}
            </h2>
            <p className="text-base text-zinc-300">
              {currentLang === 'tr'
                ? 'Televizyon yayınları, sinema projeleri, e-ticaret 3D görselleştirmeleri ve viral sosyal medya kampanyalarından derlenmiş portfolyo seçkisi.'
                : 'A curated showcase spanning broadcast documentaries, feature film compositing, 3D product visualization, and high-retention commercial campaigns.'
              }
            </p>
          </div>

          {/* Quick search input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder={currentLang === 'tr' ? 'Proje, marka veya yazılım ara...' : 'Search project, brand or tool...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-xs text-white bg-zinc-900 border border-zinc-700/80 rounded-xl focus:outline-none focus:border-amber-400 transition-colors"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white text-xs"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Platform Direct Channels Strip */}
        <div className="mb-10 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{currentLang === 'tr' ? 'Seçilmiş Çalışma Arşivleri & Orijinal Dosyalar:' : 'Selected Portfolio Repositories & Raw Files:'}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://drive.google.com/drive/folders/15UQKFrvEvkfhg129uU0R6qm7LjR1sY15?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-semibold text-amber-300 bg-amber-950/40 hover:bg-amber-900/60 border border-amber-500/30 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <span>📁 Google Drive</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://vimeo.com/user81894379"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:text-white bg-zinc-800/80 hover:bg-zinc-700 border border-zinc-700 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <span>🎬 Vimeo</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://www.artstation.com/alesmandesign"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:text-white bg-zinc-800/80 hover:bg-zinc-700 border border-zinc-700 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <span>🎨 ArtStation</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://bionluk.com/portfolyo/alesmanmedya"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:text-white bg-zinc-800/80 hover:bg-zinc-700 border border-zinc-700 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <span>💼 Bionluk</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Interactive Filter Control Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as ProjectCategory)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-amber-400 text-black shadow-md shadow-amber-400/20'
                  : 'bg-zinc-900/90 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                activeCategory === cat.id ? 'bg-black/20 text-black font-bold' : 'bg-zinc-800 text-zinc-400'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-zinc-900/40 rounded-2xl border border-zinc-800 space-y-3">
            <Filter className="w-10 h-10 text-zinc-500 mx-auto" />
            <p className="text-base font-semibold text-white">
              {currentLang === 'tr' ? 'Eşleşen proje bulunamadı' : 'No projects match your filter'}
            </p>
            <p className="text-xs text-zinc-400">
              {currentLang === 'tr' ? 'Filtreleri sıfırlayarak tüm portfolyoyu görüntüleyebilirsiniz.' : 'Clear search or category filters to view all works.'}
            </p>
            <button
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="px-4 py-2 text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 rounded-lg cursor-pointer transition-colors"
            >
              {currentLang === 'tr' ? 'Filtreleri Temizle' : 'Reset Filters'}
            </button>
          </div>
        )}

        {/* Projects Bento/Masonry Grid: 2 columns on mobile for compact scanning, 2 on md, 3 on lg */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {filteredProjects.map((project) => {
            const hasVideo = !!project.videoId || project.videoType === 'direct' || !!project.videoUrl;
            const isVertical = project.aspectRatio === '9:16';
            const primaryLink = project.videoUrl || project.externalUrl || project.driveUrl;

            return (
              <div
                key={project.id}
                className="group relative bg-[#121316] border border-zinc-800/90 hover:border-zinc-600 rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between"
              >
                {/* Media Preview Box with REAL image */}
                <div 
                  className={`relative w-full overflow-hidden bg-black flex flex-col justify-between p-2.5 sm:p-4 cursor-pointer ${
                    isVertical ? 'aspect-[4/5]' : 'aspect-video'
                  }`}
                  onClick={() => onSelectProject(project)}
                >
                  {/* Real Thumbnail Image */}
                  {project.thumbnailUrl && (
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  )}

                  {/* Gradient Overlay for contrast and readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/60 group-hover:via-black/25 transition-colors duration-300" />

                  {/* Top metadata strip */}
                  <div className="relative z-10 flex items-center justify-between gap-1">
                    <span 
                      className="px-1.5 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider rounded-md border backdrop-blur-md truncate max-w-[110px] sm:max-w-none"
                      style={{ 
                        color: project.accentColor,
                        borderColor: `${project.accentColor}50`,
                        backgroundColor: 'rgba(0,0,0,0.7)'
                      }}
                    >
                      {currentLang === 'tr' ? project.categoryNameTr : project.categoryNameEn}
                    </span>

                    {project.metrics && (
                      <span className="hidden sm:inline-block text-[10px] text-zinc-200 font-medium px-2 py-0.5 rounded bg-black/75 backdrop-blur-md border border-zinc-700/50 truncate max-w-[120px]">
                        {project.metrics}
                      </span>
                    )}
                  </div>

                  {/* Center Action Icon / Graphic */}
                  <div className="relative z-10 my-auto text-center py-2 sm:py-4">
                    <div 
                      className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-black/75 border border-zinc-700/80 group-hover:border-amber-400 group-hover:scale-110 flex items-center justify-center mx-auto transition-all duration-300 shadow-2xl backdrop-blur-sm"
                      style={{ boxShadow: `0 0 28px ${project.accentColor}40` }}
                    >
                      {hasVideo ? (
                        <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current text-white group-hover:text-amber-400 ml-0.5 transition-colors" />
                      ) : project.category === 'modeling-render' ? (
                        <Box className="w-4 h-4 sm:w-6 sm:h-6 text-white group-hover:text-amber-400 transition-colors" />
                      ) : (
                        <PenTool className="w-4 h-4 sm:w-6 sm:h-6 text-white group-hover:text-amber-400 transition-colors" />
                      )}
                    </div>
                    
                    <span className="inline-block mt-1.5 sm:mt-3 text-[10px] sm:text-xs font-semibold text-white group-hover:text-amber-300 transition-colors drop-shadow-md">
                      {hasVideo ? (currentLang === 'tr' ? 'İzle' : 'Watch') : (currentLang === 'tr' ? 'İncele' : 'View')}
                    </span>
                  </div>

                  {/* Bottom software preview badges */}
                  <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-[11px] pt-1.5 sm:pt-2 border-t border-zinc-700/50">
                    <div className="flex items-center gap-1 flex-wrap overflow-hidden max-h-5 sm:max-h-none">
                      {project.software.slice(0, 2).map((sw, idx) => (
                        <span key={idx} className="text-[9px] sm:text-[10px] font-mono px-1 py-0.5 rounded bg-black/80 text-zinc-200 border border-zinc-700/60 truncate">
                          {sw}
                        </span>
                      ))}
                    </div>
                    {project.videoType && (
                      <span className="text-[9px] sm:text-[10px] font-mono uppercase text-zinc-300 bg-black/60 px-1 py-0.5 rounded border border-zinc-800">
                        {project.videoType}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between space-y-2.5 sm:space-y-4">
                  <div className="space-y-1 sm:space-y-2">
                    {/* Unboxed clean metadata */}
                    <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-zinc-400 font-medium truncate">
                      <span className="text-zinc-200 font-semibold truncate">{project.client}</span>
                      <span aria-hidden="true" className="text-zinc-600">·</span>
                      <span className="text-amber-400/90 font-medium truncate">
                        {currentLang === 'tr' ? project.roleTr : project.roleEn}
                      </span>
                    </div>

                    <h3 
                      onClick={() => onSelectProject(project)}
                      className="text-xs sm:text-lg font-bold text-white font-display group-hover:text-amber-400 transition-colors cursor-pointer leading-tight sm:leading-snug line-clamp-2"
                    >
                      {project.title}
                    </h3>

                    <p className="text-[11px] sm:text-xs text-zinc-300 leading-relaxed line-clamp-2 sm:line-clamp-3">
                      {currentLang === 'tr' ? project.descriptionTr : project.descriptionEn}
                    </p>
                  </div>

                  {/* Card bottom actions with clear direct links */}
                  <div className="pt-2 sm:pt-3 border-t border-zinc-800 flex items-center justify-between gap-1.5 sm:gap-2 flex-wrap">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="text-[11px] sm:text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <span>{hasVideo ? (currentLang === 'tr' ? 'Oynat' : 'Play') : (currentLang === 'tr' ? 'Önizle' : 'Preview')}</span>
                      <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current ml-0.5" />
                    </button>

                    <div className="flex items-center gap-1 sm:gap-2">
                      {project.videoUrl && (
                        <a
                          href={project.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] sm:text-[11px] text-zinc-400 hover:text-white flex items-center gap-0.5 sm:gap-1 transition-colors px-1.5 sm:px-2 py-0.5 sm:py-1 rounded bg-zinc-800/60 hover:bg-zinc-800 border border-zinc-700/60"
                          title={project.videoType === 'youtube' ? 'YouTube üzerinde izle' : project.videoType === 'instagram' ? 'Instagram üzerinde izle' : 'Vimeo üzerinde izle'}
                        >
                          <span className="hidden xs:inline sm:inline">{project.videoType === 'youtube' ? 'YouTube' : project.videoType === 'instagram' ? 'Instagram' : 'Vimeo'}</span>
                          <span className="inline xs:hidden sm:hidden">{project.videoType === 'youtube' ? 'YT' : project.videoType === 'instagram' ? 'IG' : 'Vimeo'}</span>
                          <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        </a>
                      )}

                      {project.externalUrl && !project.videoUrl && (
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] sm:text-[11px] text-zinc-400 hover:text-white flex items-center gap-0.5 sm:gap-1 transition-colors px-1.5 sm:px-2 py-0.5 sm:py-1 rounded bg-zinc-800/60 hover:bg-zinc-800 border border-zinc-700/60"
                          title="Harici Bağlantı"
                        >
                          <span>{project.externalUrl.includes('artstation') ? 'ArtStation' : 'Bionluk'}</span>
                          <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        </a>
                      )}

                      {project.driveUrl && (
                        <a
                          href={project.driveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] sm:text-[11px] text-amber-400/90 hover:text-amber-300 flex items-center gap-0.5 sm:gap-1 transition-colors px-1.5 sm:px-2 py-0.5 sm:py-1 rounded bg-amber-950/30 hover:bg-amber-900/40 border border-amber-500/30"
                          title="Drive Dosyasını Gör"
                        >
                          <span>Drive</span>
                          <ExternalLink className="w-2 sm:w-2.5 h-2 sm:h-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Global Archive / Drive CTA */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#111215] border border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white font-display flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>{currentLang === 'tr' ? 'Seçilmiş Proje Arşivi & Drive Dosyaları' : 'Selected Project Archive & Raw Files'}</span>
            </h4>
            <p className="text-xs text-zinc-400">
              {currentLang === 'tr' 
                ? 'Yüksek çözünürlüklü video renderları, 3D sahneler ve proje dosyalarını içeren resmi Google Drive klasörüm.'
                : 'Access direct high-resolution video master cuts, 3D raw render files, and production archives on Google Drive.'
              }
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://drive.google.com/drive/folders/15UQKFrvEvkfhg129uU0R6qm7LjR1sY15?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-md"
            >
              <span>{currentLang === 'tr' ? 'Google Drive Klasörünü Aç' : 'Open Google Drive Folder'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://vimeo.com/user81894379"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-xs font-semibold text-zinc-200 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Vimeo Kanalı</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
