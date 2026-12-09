import { useEffect } from 'react';
import { X, ExternalLink, Film, CheckCircle2, Share2 } from 'lucide-react';
import { ProjectItem } from '../types';

interface VideoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  currentLang: 'tr' | 'en';
}

export default function VideoModal({ project, onClose, currentLang }: VideoModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isVertical = project.aspectRatio === '9:16';
  const isInstagram = project.videoType === 'instagram';
  const isDirectVideo = project.videoType === 'direct' || Boolean(project.videoUrl && (project.videoUrl.endsWith('.mp4') || project.videoUrl.startsWith('/assets/')));

  // Build embed URL based on videoType
  let embedUrl = '';
  if (project.videoType === 'vimeo' && project.videoId) {
    embedUrl = `https://player.vimeo.com/video/${project.videoId}?autoplay=1&title=0&byline=0&portrait=0`;
  } else if (project.videoType === 'youtube' && project.videoId) {
    embedUrl = `https://www.youtube.com/embed/${project.videoId}?autoplay=1&rel=0&modestbranding=1`;
  } else if (project.videoType === 'instagram' && project.videoId) {
    const igPath = project.videoUrl?.includes('/p/') ? 'p' : 'reel';
    embedUrl = `https://www.instagram.com/${igPath}/${project.videoId}/embed/`;
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: project.title,
        text: currentLang === 'tr' ? project.descriptionTr : project.descriptionEn,
        url: project.videoUrl || project.externalUrl || window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(project.videoUrl || project.externalUrl || window.location.href);
      alert(currentLang === 'tr' ? 'Bağlantı kopyalandı!' : 'Link copied to clipboard!');
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md animate-fadeIn overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className={`relative w-full ${
          isInstagram
            ? 'max-w-md'
            : isVertical
            ? 'max-w-md md:max-w-lg'
            : 'max-w-4xl'
        } bg-[#121316] border border-zinc-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92vh]`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-zinc-800 bg-[#16171b] shrink-0">
          <div className="flex items-center gap-2 truncate pr-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block shrink-0" />
            <h3 className="text-sm sm:text-base font-bold text-white font-display truncate">
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={handleShare}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
              title={currentLang === 'tr' ? 'Paylaş / Kopyala' : 'Share / Copy Link'}
              aria-label="Share project"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto flex flex-col">
          {/* Media / Video Container */}
          <div 
            className={`relative bg-black flex items-center justify-center shrink-0 w-full ${
              isInstagram
                ? 'min-h-[480px] sm:min-h-[540px] py-2 bg-zinc-950'
                : isVertical 
                ? 'h-[58vh] sm:h-[65vh] max-h-[620px]' 
                : 'aspect-video min-h-[260px] sm:min-h-[400px]'
            }`}
          >
            {isDirectVideo && project.videoUrl ? (
              <div className="w-full h-full flex items-center justify-center bg-black p-1 sm:p-2">
                <video
                  src={project.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  poster={project.thumbnailUrl}
                  className={`w-full ${isVertical ? 'max-w-[380px] max-h-[75vh]' : 'max-h-[75vh]'} object-contain rounded-xl shadow-2xl bg-black`}
                >
                  <source src={project.videoUrl} type="video/mp4" />
                  Tarayıcınız video oynatmayı desteklemiyor.
                </video>
              </div>
            ) : embedUrl ? (
              isInstagram ? (
                <div className="w-full flex items-center justify-center p-1 sm:p-3 bg-zinc-950">
                  <iframe
                    src={embedUrl}
                    className="w-full max-w-[380px] sm:max-w-[400px] h-[580px] sm:h-[660px] border-0 rounded-xl bg-black shadow-2xl"
                    allowTransparency={true}
                    scrolling="no"
                    allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                    allowFullScreen
                    title={project.title}
                  />
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-black">
                  <iframe
                    src={embedUrl}
                    className={`border-0 ${
                      isVertical
                        ? 'w-full h-full max-w-[380px] object-contain shadow-2xl'
                        : 'w-full h-full'
                    }`}
                    allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                    allowFullScreen
                    title={project.title}
                  />
                </div>
              )
            ) : project.thumbnailUrl ? (
              <div className="relative w-full h-full flex items-center justify-center bg-black group min-h-[300px]">
                <img
                  src={project.thumbnailUrl}
                  alt={project.title}
                  className="w-full h-full object-contain max-h-[60vh]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4 sm:p-6">
                  <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-center">
                    {project.externalUrl && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 rounded-xl transition-all shadow-lg flex items-center gap-1.5"
                      >
                        <span>{project.externalUrl.includes('artstation') ? 'ArtStation Portfolyosu' : 'Bionluk Portfolyosu'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.driveUrl && (
                      <a
                        href={project.driveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-white bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700 rounded-xl transition-all shadow-lg flex items-center gap-1.5"
                      >
                        <span>Google Drive Dosyası</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center space-y-4">
                <Film className="w-12 h-12 text-amber-400 mx-auto" />
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-white">{project.title}</h4>
                  <p className="text-xs text-zinc-400 max-w-md mx-auto">
                    {currentLang === 'tr' ? project.descriptionTr : project.descriptionEn}
                  </p>
                </div>
                {project.externalUrl && (
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 rounded-lg transition-all"
                  >
                    <span>{currentLang === 'tr' ? 'Detayları Görüntüle' : 'View Details'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Modal Info Footer */}
          <div className="p-4 sm:p-5 bg-[#121316] border-t border-zinc-800 space-y-3 shrink-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-zinc-400">
              {/* Clean unboxed metadata with separators */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="font-semibold text-white">{project.client}</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="text-amber-400">
                  {currentLang === 'tr' ? project.roleTr : project.roleEn}
                </span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span>{currentLang === 'tr' ? project.categoryNameTr : project.categoryNameEn}</span>
                {project.metrics && (
                  <>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span className="text-zinc-300 font-medium">{project.metrics}</span>
                  </>
                )}
              </div>

              {/* External link if exists */}
              {(project.videoUrl || project.externalUrl) && (
                <a
                  href={project.videoUrl || project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-semibold transition-colors shrink-0"
                >
                  <span>{currentLang === 'tr' ? 'Orijinal Kaynakta Aç' : 'Open Source Link'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {currentLang === 'tr' ? project.descriptionTr : project.descriptionEn}
            </p>

            {/* Software used */}
            <div className="flex items-center gap-2 pt-2 border-t border-zinc-800/80">
              <span className="text-xs text-zinc-500 font-mono">
                {currentLang === 'tr' ? 'Yazılımlar:' : 'Software:'}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {project.software.map((sw, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-zinc-300 bg-zinc-800 border border-zinc-700/60 rounded"
                  >
                    {sw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
