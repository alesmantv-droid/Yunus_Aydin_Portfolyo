import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight, Award } from 'lucide-react';
import { WORK_EXPERIENCE } from '../data/portfolioData';

interface ExperienceTimelineProps {
  currentLang: 'tr' | 'en';
}

export default function ExperienceTimeline({ currentLang }: ExperienceTimelineProps) {
  return (
    <section id="deneyim" className="py-24 bg-[#0c0d10] border-t border-zinc-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
            <span>03. {currentLang === 'tr' ? 'Kariyer & Deneyim' : 'Career & Experience'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display text-balance">
            {currentLang === 'tr' ? 'Sektörel Yolculuk & Üretim Kronolojisi' : 'Professional Journey & Milestones'}
          </h2>
          <p className="text-base text-zinc-300">
            {currentLang === 'tr'
              ? 'Televizyon dizilerinden uluslararası UGC video ajanslarına, haber kurgu merkezlerinden kurumsal 3D prodüksiyona uzanan profesyonel iş deneyimi.'
              : 'Proven track record across broadcast animation pipelines, fast-turnaround newsrooms, international UGC performance agencies, and creative 3D studios.'
            }
          </p>
        </div>

        {/* Timeline List */}
        <div className="relative border-l border-zinc-800 ml-4 sm:ml-8 space-y-12">
          {WORK_EXPERIENCE.map((item, idx) => (
            <div key={item.id} className="relative pl-6 sm:pl-10 group">
              
              {/* Timeline Pin/Dot */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#121316] border-2 border-amber-400 group-hover:bg-amber-400 group-hover:scale-125 transition-all duration-300" />

              {/* Experience Card */}
              <div className="bg-[#121316] border border-zinc-800/80 rounded-2xl p-6 sm:p-8 hover:border-zinc-700 transition-all space-y-4">
                
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-800/80">
                  <div>
                    <h3 className="text-xl font-bold text-white font-display flex items-center gap-2">
                      <span>{currentLang === 'tr' ? item.roleTr : item.roleEn}</span>
                      <span className="text-amber-400 font-medium text-base">@ {item.company}</span>
                    </h3>
                    
                    {/* Unboxed metadata with typographic separators */}
                    <div className="flex items-center gap-2 text-xs text-zinc-400 mt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-zinc-500" />
                        <span>{item.location}</span>
                      </span>
                      <span aria-hidden="true" className="text-zinc-600">·</span>
                      <span className="text-zinc-300 font-medium">
                        {currentLang === 'tr' ? item.typeTr : item.typeEn}
                      </span>
                    </div>
                  </div>

                  {/* Period tag */}
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700/80 text-xs font-mono text-amber-400/90 whitespace-nowrap self-start sm:self-auto">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{currentLang === 'tr' ? item.periodTr : item.periodEn}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {currentLang === 'tr' ? item.descriptionTr : item.descriptionEn}
                </p>

                {/* Highlights list */}
                <div className="space-y-2 pt-2">
                  {(currentLang === 'tr' ? item.highlightsTr : item.highlightsEn).map((hl, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>

                {/* Skills tags */}
                <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-zinc-500 font-mono">
                    {currentLang === 'tr' ? 'Teknolojiler:' : 'Skills:'}
                  </span>
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 text-xs font-medium text-zinc-300 bg-zinc-900 border border-zinc-800 rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
