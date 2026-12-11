import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Terminal } from 'lucide-react';
import { Program } from '../../types';

interface CurriculumWorkspaceFrameProps {
  heroTrack: 'learners' | 'scale';
  onTrackChange: (track: 'learners' | 'scale') => void;
  domains: string[];
  domainTitles: Record<string, string>;
  programs: Program[];
}

export const CurriculumWorkspaceFrame: React.FC<CurriculumWorkspaceFrameProps> = ({
  heroTrack,
  onTrackChange,
  domains,
  domainTitles,
  programs,
}) => {
  return (
    <div
      className="hero-frame overflow-hidden hero-media-settle border-t-2 border-t-accent"
      data-slot="hero"
      data-kind="product"
      data-alt="Astra Pathways Curriculum and Lab Workspace across five engineering domains"
    >
      {/* Window Chrome */}
      <div className="px-5 py-3.5 bg-paper-2 border-b border-rule flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Terminal className="w-4 h-4 text-accent-2 shrink-0" aria-hidden="true" />
          <span className="text-xs font-medium text-ink truncate">
            portal.astrapathways.edu
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-2 bg-cotton px-2.5 py-0.5 rounded-[var(--radius-input)] border border-rule whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
          <span>Sat &amp; Sun live</span>
        </span>
      </div>

      <div className="p-5 sm:p-7 space-y-5">
        {/* Track Header + Sliding Indicator Segmented Switch */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-lg font-medium text-ink block">
              {heroTrack === 'learners' ? "Learner’s Program" : 'Skill-to-Scale Program'}
            </span>
          </div>
          <span className="num text-xs font-medium text-accent-2 px-2.5 py-1 rounded-[var(--radius-input)] bg-paper-2 whitespace-nowrap">
            {heroTrack === 'learners' ? '6-9 months' : '12-15 months'}
          </span>
        </div>

        <div
          className="relative p-1 bg-paper-2 rounded-[var(--radius-input)] grid grid-cols-2"
          role="tablist"
          aria-label="Compare program tracks"
        >
          <span
            aria-hidden="true"
            className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] bg-cotton rounded-[6px] transition-transform duration-[240ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] pointer-events-none"
            style={{
              transform: heroTrack === 'scale' ? 'translateX(100%)' : 'translateX(0)',
            }}
          />
          <button
            type="button"
            role="tab"
            aria-selected={heroTrack === 'learners'}
            onClick={() => onTrackChange('learners')}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                onTrackChange(heroTrack === 'learners' ? 'scale' : 'learners');
              }
            }}
            className={`relative z-10 min-h-[40px] px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium leading-tight text-center whitespace-nowrap transition-colors ${
              heroTrack === 'learners' ? 'text-ink' : 'text-muted hover:text-ink'
            }`}
          >
            Learner’s
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={heroTrack === 'scale'}
            onClick={() => onTrackChange('scale')}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                onTrackChange(heroTrack === 'learners' ? 'scale' : 'learners');
              }
            }}
            className={`relative z-10 min-h-[40px] px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium leading-tight text-center whitespace-nowrap transition-colors ${
              heroTrack === 'scale' ? 'text-ink' : 'text-muted hover:text-ink'
            }`}
          >
            Skill-to-Scale
          </button>
        </div>

        {/* Interactive 5-Domain Syllabus Rows */}
        <div className="divide-y divide-rule border-t border-b border-rule">
          {domains.map((cat, idx) => {
            const match = programs.find((p) => {
              const isScale =
                p.level.toLowerCase().includes('skill-to-scale') || p.id.includes('skill-to-scale');
              return p.category === cat && (heroTrack === 'scale' ? isScale : !isScale);
            });
            return (
              <Link
                key={cat}
                to={match ? `/programs/${match.id}` : `/programs?category=${encodeURIComponent(cat)}`}
                className="py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-4 no-underline group border-l-2 border-transparent hover:border-accent hover:bg-paper transition-colors px-2.5 rounded-r-[6px]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="num text-xs font-medium text-accent-2 shrink-0">0{idx + 1}</span>
                  <span className="text-sm sm:text-base font-medium text-ink group-hover:text-accent-2 sm:truncate transition-colors">
                    {domainTitles[cat] || cat}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0 pl-7 sm:pl-0">
                  <span className="num text-xs text-muted whitespace-nowrap">
                    {match
                      ? `${match.curriculum_modules.length} mod, ${match.sample_projects.length} proj`
                      : 'View syllabus'}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-accent-2 transition-colors" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer Deliverable Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
          <div className="inline-flex items-center gap-2 text-ink">
            <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
            <span>
              {heroTrack === 'learners'
                ? 'Computer foundations + labs + recordings + cert prep'
                : 'Full roadmap + PR code reviews + mock interviews'}
            </span>
          </div>
          <Link to="/programs" className="text-accent-2 font-medium link-draw whitespace-nowrap">
            All 10 tracks
          </Link>
        </div>
      </div>
    </div>
  );
};
