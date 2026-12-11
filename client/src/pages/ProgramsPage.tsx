import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, CheckCircle2, BookOpen, Calendar, Award, Briefcase, GraduationCap, FileCheck, Layers, X, AlertCircle } from 'lucide-react';
import { api } from '../services/api';
import { Program } from '../types';

interface ProgramsPageProps {
  onOpenAdvisorModal: (programTitle?: string) => void;
}

const DOMAIN_LABELS: Record<string, string> = {
  'Artificial Intelligence and Machine Learning': '1. Artificial Intelligence & Machine Learning',
  'Data Science': '2. Data Science & Business Analytics',
  'Cybersecurity': '3. Cyber Security',
  'Cloud Computing and DevOps': '4. Cloud & DevOps',
  'Applied AI Engineer': '5. Applied AI Engineer',
};

export const ProgramsPage: React.FC<ProgramsPageProps> = ({ onOpenAdvisorModal }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [programs, setPrograms] = useState<Program[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'All');
  const [selectedTrack, setSelectedTrack] = useState<string>(searchParams.get('track') || 'All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [submittedSearch, setSubmittedSearch] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string>('');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramTrack = searchParams.get('track');
    if (paramCat) setSelectedCategory(paramCat);
    if (paramTrack) setSelectedTrack(paramTrack);
  }, [searchParams]);

  useEffect(() => {
    api.getCategories()
      .then((res) => {
        if (res.success && res.categories) setCategories(res.categories);
      })
      .catch(() => {});
  }, []);

  const fetchPrograms = useCallback(() => {
    setLoading(true);
    setLoadError('');
    api.getPrograms({
      category: selectedCategory !== 'All' ? selectedCategory : undefined,
      level: selectedTrack !== 'All' ? selectedTrack : undefined,
      search: submittedSearch.trim() || undefined,
    })
      .then((res) => {
        if (res.success) setPrograms(res.programs);
        else setLoadError('Unable to load programs right now.');
      })
      .catch((err) => {
        console.error(err);
        setLoadError('Unable to load programs right now. Please try again.');
      })
      .finally(() => setLoading(false));
  }, [selectedCategory, selectedTrack, submittedSearch]);

  useEffect(() => {
    fetchPrograms();
  }, [fetchPrograms]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const handleTrackChange = (track: string) => {
    setSelectedTrack(track);
    const next = new URLSearchParams(searchParams);
    if (track === 'All') next.delete('track');
    else next.set('track', track);
    setSearchParams(next, { replace: true });
  };

  const groupedPrograms = useMemo(() => {
    const groups: Record<string, Program[]> = {};
    for (const prog of programs) {
      if (!groups[prog.category]) groups[prog.category] = [];
      groups[prog.category].push(prog);
    }
    return groups;
  }, [programs]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedSearch(searchQuery);
  };

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setSelectedTrack('All');
    setSearchQuery('');
    setSubmittedSearch('');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      {/* Header Banner */}
      <section className="desk-surface border-b border-rule py-14 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-ink">Training programs across five domains</h1>
            <p className="lead text-ink-2">
              Filter by engineering specialty, pacing track, or technical skill.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="max-w-xl pt-3 flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  type="text"
                  aria-label="Search programs"
                  placeholder="Search programs, topics, or skills (e.g. Python, Cloud)"
                  value={searchQuery}
                  onChange={(e) => {
                    const next = e.target.value;
                    setSearchQuery(next);
                    if (!next.trim() && submittedSearch) setSubmittedSearch('');
                  }}
                  className={`field-input pl-10 ${searchQuery ? 'pr-10' : ''}`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSubmittedSearch('');
                    }}
                    aria-label="Clear program search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted hover:text-ink rounded-[var(--radius-input)] transition-colors"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              <button type="submit" className="btn-ink shrink-0">
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container-shell pt-14 space-y-14">
        {/* Track Delivery Framework */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6">
              <h2 className="text-ink">Two structured delivery tracks</h2>
            </div>
            <div className="lg:col-span-6">
              <p className="lead text-ink-2">
                Every core domain runs in both foundational and career-accelerator paces.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* 1. Learner's Program */}
            <div className="stock-surface p-5 sm:p-9 flex flex-col justify-between min-w-0">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-rule">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                    <BookOpen className="w-4 h-4 text-accent-2" aria-hidden="true" />
                    <span>Track 01</span>
                  </span>
                  <span className="num text-xs font-medium text-ink bg-paper-2 px-3 py-1 rounded-[var(--radius-input)] border border-rule">
                    6-9 Months
                  </span>
                </div>

                <h3 className="text-2xl font-medium text-ink">
                  1. Learner’s Program (6-9 Months)
                </h3>

                <p className="text-base text-ink-2 leading-relaxed">
                  <strong className="text-ink font-medium">Best for:</strong> Beginners and working professionals building practical tech skills and earning certifications at a manageable weekend pace.
                </p>

                <div className="space-y-3.5 pt-2 text-base">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-accent-2 shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-ink-2">
                      Live weekend classes on <strong className="text-ink font-medium">Saturday &amp; Sunday</strong> (1.5-2 hours per session), with recordings and transcripts included.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Layers className="w-4 h-4 text-accent-2 shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-ink-2">
                      <strong className="text-ink font-medium">Basic-to-advanced</strong> curriculum starting with foundational computer operation sessions, plus live projects and labs.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="w-4 h-4 text-accent-2 shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-ink-2">
                      <strong className="text-ink font-medium">Lifetime access</strong> to class recordings and study materials, plus certification support.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-rule mt-8">
                <button
                  type="button"
                  onClick={() => onOpenAdvisorModal("Learner's Program (6-9 Months)")}
                  className="btn-card w-full justify-center whitespace-nowrap"
                >
                  <span>Enquire for Learner’s</span>
                </button>
              </div>
            </div>

            {/* 2. Skill-to-Scale Program */}
            <div className="stock-surface p-5 sm:p-9 flex flex-col justify-between border-accent/35 min-w-0">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-rule">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-accent-2">
                    <Briefcase className="w-4 h-4" aria-hidden="true" />
                    <span>Track 02: Career Accelerator</span>
                  </span>
                  <span className="num text-xs font-medium text-accent-ink bg-accent px-3 py-1 rounded-[var(--radius-input)]">
                    12-15 Months
                  </span>
                </div>

                <h3 className="text-2xl font-medium text-ink">
                  2. Skill-to-Scale Program (12-15 Months)
                </h3>

                <p className="text-base text-ink-2 leading-relaxed">
                  <strong className="text-ink font-medium">Best for:</strong> Career switchers and job seekers who want the full technical roadmap plus structured job-readiness and transition support.
                </p>

                <div className="space-y-3.5 pt-2 text-base">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-accent-2 shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-ink-2">
                      Live weekend classes on <strong className="text-ink font-medium">Saturday &amp; Sunday</strong> (1.5-2 hours per session), with recordings and transcripts.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Layers className="w-4 h-4 text-accent-2 shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-ink-2">
                      Full <strong className="text-ink font-medium">basic-to-advanced</strong> training starting from foundational computer sessions, backed by projects and labs.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="w-4 h-4 text-accent-2 shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-ink-2">
                      <strong className="text-ink font-medium">Lifetime access</strong> to recordings and materials, certification support, plus dedicated career transition prep.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-rule">
                    <div className="flex items-center gap-2 mb-2 text-accent-2 font-medium text-sm">
                      <FileCheck className="w-4 h-4" aria-hidden="true" />
                      <span>Career transition services included</span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-ink list-none p-0 m-0">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
                        <span>Resume &amp; cover letter writing</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
                        <span>LinkedIn &amp; GitHub optimization</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
                        <span>Mock interview drills &amp; screening</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
                        <span>Profile marketing support</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-rule mt-8">
                <button
                  type="button"
                  onClick={() => onOpenAdvisorModal('Skill-to-Scale Program (12-15 Months)')}
                  className="btn-ink w-full justify-center whitespace-nowrap"
                >
                  <span>Enquire: Skill-to-Scale</span>
                </button>
              </div>
            </div>
          </div>

          {/* 5 Core Domains Quick Selector */}
          <div className="bg-cotton rounded-[var(--radius-card)] p-6 border border-rule">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <span className="text-base font-medium text-ink block">
                  Jump to a domain catalog (two tracks each)
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleCategoryChange('Artificial Intelligence and Machine Learning')}
                  className={`min-h-[42px] px-3.5 sm:px-4 py-2 rounded-[var(--radius-input)] text-sm font-medium border transition-colors text-left sm:text-center ${
                    selectedCategory === 'Artificial Intelligence and Machine Learning'
                      ? 'bg-accent text-accent-ink border-accent'
                      : 'bg-paper text-ink border-rule hover:bg-paper-2'
                  }`}
                >
                  1. Artificial Intelligence &amp; Machine Learning
                </button>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('Data Science')}
                  className={`min-h-[42px] px-3.5 sm:px-4 py-2 rounded-[var(--radius-input)] text-sm font-medium border transition-colors text-left sm:text-center ${
                    selectedCategory === 'Data Science'
                      ? 'bg-accent text-accent-ink border-accent'
                      : 'bg-paper text-ink border-rule hover:bg-paper-2'
                  }`}
                >
                  2. Data Science &amp; Business Analytics
                </button>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('Cybersecurity')}
                  className={`min-h-[42px] px-3.5 sm:px-4 py-2 rounded-[var(--radius-input)] text-sm font-medium border transition-colors text-left sm:text-center ${
                    selectedCategory === 'Cybersecurity'
                      ? 'bg-accent text-accent-ink border-accent'
                      : 'bg-paper text-ink border-rule hover:bg-paper-2'
                  }`}
                >
                  3. Cyber Security
                </button>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('Cloud Computing and DevOps')}
                  className={`min-h-[42px] px-3.5 sm:px-4 py-2 rounded-[var(--radius-input)] text-sm font-medium border transition-colors text-center whitespace-nowrap ${
                    selectedCategory === 'Cloud Computing and DevOps'
                      ? 'bg-accent text-accent-ink border-accent'
                      : 'bg-paper text-ink border-rule hover:bg-paper-2'
                  }`}
                >
                  4. Cloud &amp; DevOps
                </button>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('Applied AI Engineer')}
                  className={`min-h-[42px] px-3.5 sm:px-4 py-2 rounded-[var(--radius-input)] text-sm font-medium border transition-colors text-center whitespace-nowrap ${
                    selectedCategory === 'Applied AI Engineer'
                      ? 'bg-accent text-accent-ink border-accent'
                      : 'bg-paper text-ink border-rule hover:bg-paper-2'
                  }`}
                >
                  5. Applied AI Engineer
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Controls */}
        <div className="bg-cotton rounded-[var(--radius-card)] p-5 border border-rule space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted flex items-center gap-1.5 shrink-0 mr-1">
              <Filter className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Course domain</span>
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`min-h-[38px] px-3.5 py-2 rounded-[var(--radius-input)] text-xs font-medium text-left sm:text-center transition-colors ${
                  selectedCategory === cat
                    ? 'bg-accent text-accent-ink'
                    : 'bg-paper-2 text-ink-2 hover:bg-paper-3'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-rule">
            <span className="text-xs font-medium text-muted flex items-center gap-1.5 shrink-0 mr-1">
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Program track</span>
            </span>
            {[
              { value: 'All', label: 'All tracks (both per course)' },
              { value: "Learner's Program (6–9 Months)", label: "1. Learner’s Program (6-9 Months)" },
              { value: 'Skill-to-Scale Program (12–15 Months)', label: '2. Skill-to-Scale Program (12-15 Months)' },
            ].map((trackOpt) => (
              <button
                key={trackOpt.value}
                type="button"
                onClick={() => handleTrackChange(trackOpt.value)}
                className={`min-h-[38px] px-3.5 py-2 rounded-[var(--radius-input)] text-xs font-medium text-left sm:text-center transition-colors ${
                  selectedTrack === trackOpt.value
                    ? 'bg-accent text-accent-ink'
                    : 'bg-paper-2 text-ink-2 hover:bg-paper-3'
                }`}
              >
                {trackOpt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-ink-2">
          <span>
            Showing <strong className="text-ink num">{programs.length}</strong> programs across{' '}
            <strong className="text-ink num">{Object.keys(groupedPrograms).length}</strong>{' '}
            {Object.keys(groupedPrograms).length === 1 ? 'course domain' : 'course domains'}
          </span>
          {(selectedCategory !== 'All' || selectedTrack !== 'All' || searchQuery || submittedSearch) && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-sm font-medium text-accent-2 link-draw"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Programs Grid Grouped by Course */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-96 rounded-[var(--radius-stock)] bg-cotton border border-rule animate-pulse" />
            ))}
          </div>
        ) : loadError ? (
          <div className="text-center py-16 stock-surface p-8 max-w-lg mx-auto" role="alert">
            <AlertCircle className="w-10 h-10 text-error mx-auto mb-3" aria-hidden="true" />
            <h2 className="text-xl font-medium text-ink">Unable to load programs</h2>
            <p className="text-base text-ink-2 mt-2 mb-6 leading-relaxed">{loadError}</p>
            <button type="button" onClick={fetchPrograms} className="btn-ink">
              Try again
            </button>
          </div>
        ) : programs.length === 0 ? (
          <div className="text-center py-20 stock-surface p-8 max-w-lg mx-auto">
            <BookOpen className="w-10 h-10 text-muted mx-auto mb-4" aria-hidden="true" />
            <h2 className="text-xl font-medium text-ink">No programs match your criteria</h2>
            <p className="text-base text-ink-2 mt-2 mb-6 leading-relaxed">
              Adjust your search terms or clear filters to browse the full curriculum catalog.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="btn-ink"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {Object.entries(groupedPrograms).map(([domainCategory, domainPrograms]) => (
              <div key={domainCategory} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-rule">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-medium text-ink">
                      {DOMAIN_LABELS[domainCategory] || domainCategory}
                    </h2>
                  </div>
                  <span className="text-xs font-medium text-ink-2 bg-cotton px-3 py-1 rounded-[var(--radius-input)] border border-rule self-start sm:self-auto num">
                    {domainPrograms.length === 2
                      ? '2 program tracks available'
                      : `${domainPrograms.length} program`}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {domainPrograms.map((prog) => {
                    const isSkillToScale =
                      prog.level.toLowerCase().includes('skill-to-scale') || prog.id.includes('skill-to-scale');
                    return (
                      <article
                        key={prog.id}
                        className="stock-surface p-6 sm:p-8 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                            <span
                              className={`num text-xs font-medium px-2.5 py-1 rounded-[var(--radius-input)] border ${
                                isSkillToScale
                                  ? 'bg-accent/10 text-accent-2 border-accent/25'
                                  : 'bg-paper-2 text-ink border-rule'
                              }`}
                            >
                              {isSkillToScale ? '2. Skill-to-Scale (12-15 Months)' : "1. Learner’s Program (6-9 Months)"}
                            </span>
                            <span className="num text-xs text-muted">
                              {prog.curriculum_modules.length} modules, {prog.sample_projects.length} projects
                            </span>
                          </div>

                          <h3 className="text-xl font-medium text-ink mb-2.5 leading-snug">
                            <Link to={`/programs/${prog.id}`} className="no-underline hover:text-accent-2 transition-colors">
                              {prog.title}
                            </Link>
                          </h3>

                          <p className="text-base text-ink-2 leading-relaxed mb-5">
                            {prog.short_description}
                          </p>

                          <div className="flex flex-wrap gap-1.5 mb-5">
                            {prog.skills_covered.slice(0, 5).map((skill, sIdx) => (
                              <span key={sIdx} className="text-xs px-2.5 py-1 rounded-[var(--radius-input)] bg-paper-2 text-ink-2 border border-rule">
                                {skill}
                              </span>
                            ))}
                          </div>

                          <div className="pt-4 border-t border-rule text-sm text-ink-2 space-y-1.5">
                            <div>Live weekend classes (Sat &amp; Sun, 1.5-2 hrs) + recordings &amp; transcripts</div>
                            {isSkillToScale && (
                              <div className="text-ink font-medium">
                                Includes resume, LinkedIn/GitHub optimization, mock interviews &amp; profile marketing
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="pt-5 border-t border-rule grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                          <Link
                            to={`/programs/${prog.id}`}
                            className="btn-card btn-card-sm justify-center whitespace-nowrap"
                          >
                            View curriculum
                          </Link>
                          <button
                            type="button"
                            onClick={() => onOpenAdvisorModal(prog.title)}
                            className="btn-ink btn-ink-sm justify-center whitespace-nowrap"
                          >
                            Enquire now
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
