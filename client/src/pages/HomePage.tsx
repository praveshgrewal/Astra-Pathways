import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight, CheckCircle2, MessageSquare, Shield,
  BookOpen, Briefcase, Terminal, AlertCircle
} from 'lucide-react';
import { api } from '../services/api';
import { Program, Blog, FAQ } from '../types';
import { CurriculumWorkspaceFrame } from '../components/visuals/CurriculumWorkspaceFrame';
import { EngineeringArtifactPreview } from '../components/visuals/EngineeringArtifactPreview';
import {
  DOMAIN_LABELS_BY_CATEGORY,
  LEARNERS_SERVICES_OFFERED,
  SKILL_TO_SCALE_SERVICES_OFFERED,
} from '../constants/catalogOptions';

interface HomePageProps {
  onOpenAdvisorModal: (programTitle?: string) => void;
}

const DOMAIN_TITLES: Record<string, string> = DOMAIN_LABELS_BY_CATEGORY;

export const HomePage: React.FC<HomePageProps> = ({ onOpenAdvisorModal }) => {
  const [featuredPrograms, setFeaturedPrograms] = useState<Program[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [heroTrack, setHeroTrack] = useState<'learners' | 'scale'>('learners');
  const [activeDomainFilter, setActiveDomainFilter] = useState<string>('Artificial Intelligence and Machine Learning');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const loadHomepageData = useCallback(() => {
    setLoading(true);
    setLoadError('');
    Promise.all([
      api.getPrograms({ featured: true }),
      api.getBlogs(),
      api.getFaqs(),
    ])
      .then(([progRes, blogRes, faqRes]) => {
        if (progRes.success) {
          setFeaturedPrograms(progRes.programs);
          const cats = Array.from(new Set(progRes.programs.map((p: Program) => p.category))) as string[];
          if (cats.length > 0 && !cats.includes('Artificial Intelligence and Machine Learning')) {
            setActiveDomainFilter(cats[0]);
          }
        } else {
          setLoadError('Unable to load featured programs right now.');
        }
        if (blogRes.success) setBlogs(blogRes.blogs.slice(0, 3));
        if (faqRes.success) setFaqs(faqRes.faqs.slice(0, 6));
      })
      .catch((err) => {
        console.error('Failed to load homepage data', err);
        setLoadError('Unable to reach the program catalog right now. Please try again.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    loadHomepageData();
  }, [loadHomepageData]);

  const learningSteps = [
    {
      step: '01',
      title: 'Select your target engineering domain',
      artifact: 'Track advisor call & syllabus fit',
      desc: 'Review the Learner’s (6-9 months) or Skill-to-Scale (12-15 months) track with an academic advisor to align pacing and prerequisites.',
    },
    {
      step: '02',
      title: 'Build computing and syntax foundations',
      artifact: 'Foundational systems & CLI setup',
      desc: 'Start from core computer operations, Git version control, Linux command lines, and structured problem solving before touching frameworks.',
    },
    {
      step: '03',
      title: 'Write and debug during live weekend labs',
      artifact: 'Sat & Sun sessions (1.5-2h)',
      desc: 'Practice live coding alongside instructors every Saturday and Sunday, with full class recordings and written transcripts archived for lifetime access.',
    },
    {
      step: '04',
      title: 'Ship complete applications and APIs',
      artifact: 'Deployed services & notebooks',
      desc: 'Assemble production-grade backends, vector search services, CI/CD container pipelines, or defensive security monitors with automated test suites.',
    },
    {
      step: '05',
      title: 'Pass 1-on-1 practitioner pull-request reviews',
      artifact: 'Code quality & security sign-off',
      desc: 'Instructors inspect your GitHub commits, schema validation, error handling, and architecture choices with actionable written line feedback.',
    },
    {
      step: '06',
      title: 'Prepare your portfolio and interviews',
      artifact: 'Resume, LinkedIn & mock drills',
      desc: 'Refine technical resumes, structure repository READMEs, and rehearse whiteboard architecture and live coding challenges without empty claims.',
    },
  ];

  const featuredBuilds = [
    {
      program: 'Cloud & DevOps',
      title: 'Containerized CI/CD Delivery Service',
      desc: 'Multi-stage Docker builds, automated integration checks, and zero-downtime Kubernetes rollouts.',
      categoryQuery: 'Cloud Computing and DevOps',
    },
    {
      program: 'Applied AI Engineer',
      title: 'Cited Document Retrieval Assistant',
      desc: 'Chunked technical indexing pipeline with hybrid retrieval and typed schema verification in Python.',
      categoryQuery: 'Applied AI Engineer',
    },
    {
      program: 'Cyber Security',
      title: 'Application Security & Audit Lab',
      desc: 'Signature-verified JWT checks, parameterized SQL enforcement, and structured access telemetry.',
      categoryQuery: 'Cybersecurity',
    },
  ];

  const domainCategories = Array.from(new Set(featuredPrograms.map((p) => p.category)));
  const visibleDomains =
    activeDomainFilter === 'All'
      ? domainCategories
      : domainCategories.filter((c) => c === activeDomainFilter);

  const heroLedgerDomains =
    domainCategories.length > 0
      ? domainCategories
      : [
          'Artificial Intelligence and Machine Learning',
          'Data Science',
          'Cybersecurity',
          'Cloud Computing and DevOps',
          'Applied AI Engineer',
          'Agentic AI',
        ];

  return (
    <div>
      {/* ================= SCREEN 1: HERO (Split Composition on Frost Daylight) ================= */}
      <section className="desk-surface border-b border-rule py-10 lg:py-12 min-h-[calc(100svh-116px)] flex items-center">
        <div className="container-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 5 columns: Concrete category H1, hard-fact subline, actions, institutional mark */}
            <div className="lg:col-span-5 min-w-0 space-y-6">
              <h1 className="text-ink">
                <span className="hero-line-mask">
                  <span>AI, Cloud &amp; Cybersecurity </span>
                </span>
                <span className="hero-line-mask hero-line-delay-1">
                  <span>training for builders.</span>
                </span>
              </h1>

              <p className="lead text-ink-2 hero-settle-1">
                Live weekend labs across six domains with 1-on-1 code reviews and portfolios.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1 hero-settle-2">
                <Link to="/programs" className="btn-ink">
                  <span>Browse training tracks</span>
                </Link>
                <button
                  type="button"
                  onClick={() => onOpenAdvisorModal()}
                  className="btn-card"
                >
                  <MessageSquare className="w-4 h-4 text-accent-2" aria-hidden="true" />
                  <span>Book advisor call</span>
                </button>
              </div>

              <div className="inline-flex flex-wrap items-center gap-3.5 px-4 py-2.5 rounded-[var(--radius-card)] bg-cotton border border-rule shadow-[var(--shadow-card)] text-xs text-ink-2 hero-settle-3">
                <img
                  src="/logo.png"
                  alt="Astra Pathways"
                  className="h-9 w-9 object-cover rounded-[var(--radius-input)] border border-rule shrink-0"
                  width={36}
                  height={36}
                />
                <span className="text-rule font-light" aria-hidden="true">|</span>
                <img
                  src="/madyan-holdings.png"
                  alt="Madyan Holdings"
                  className="h-9 sm:h-10 w-auto object-contain rounded-[4px]"
                  width={84}
                  height={40}
                />
                <span className="font-medium text-ink">
                  Astra Pathways <span className="text-muted font-normal">· by Madyan Holdings LLC</span>
                </span>
              </div>
            </div>

            {/* Right 7 columns: Live Interactive Curriculum Workspace */}
            <div className="lg:col-span-7 min-w-0">
              <CurriculumWorkspaceFrame
                heroTrack={heroTrack}
                onTrackChange={setHeroTrack}
                domains={heroLedgerDomains}
                domainTitles={DOMAIN_TITLES}
                programs={featuredPrograms}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= SCREEN 2: TWO STRUCTURED TRACKS (Surface-Pairs) ================= */}
      <section className="py-16 lg:py-24 bg-paper-2">
        <div className="container-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
            <div className="lg:col-span-7">
              <h2 className="text-ink">Two paced tracks across every domain</h2>
            </div>
            <div className="lg:col-span-5">
              <p className="lead text-ink-2">
                Choose weekend skill acquisition or add comprehensive career transition coaching and mock interview prep.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Track 01: Learner's Program */}
            <div className="bg-paper border border-rule rounded-[var(--radius-stock)] p-5 sm:p-9 flex flex-col justify-between min-w-0">
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-rule">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                    <BookOpen className="w-4 h-4 text-accent-2" aria-hidden="true" />
                    <span>Track 01: Core Technical</span>
                  </span>
                  <span className="num text-xs font-medium text-ink bg-cotton px-3 py-1 rounded-[var(--radius-input)] border border-rule">
                    6-9 Months
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-medium text-ink">
                    1) Learner’s Program
                  </h3>
                  <p className="text-sm font-medium text-accent-2 mt-1">
                    Duration: 6–9 Months
                  </p>
                  <p className="text-base text-ink-2 mt-2.5 leading-relaxed">
                    Designed for beginners and working professionals building hands-on proficiency and earning technical certifications at a manageable weekend pace.
                  </p>
                </div>

                <div className="pt-4 border-t border-rule space-y-2.5">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Services Offered
                  </span>
                  <ol className="space-y-2 text-sm text-ink-2 list-none p-0 m-0">
                    {LEARNERS_SERVICES_OFFERED.map((srv, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="num text-xs font-semibold text-accent-2 mt-0.5 shrink-0">
                          {idx + 1})
                        </span>
                        <span className="text-ink leading-snug">{srv}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="pt-6 mt-6">
                <button
                  type="button"
                  onClick={() => onOpenAdvisorModal("Learner's Program (6-9 Months)")}
                  className="btn-card w-full justify-center whitespace-nowrap"
                >
                  <span>Enquire for Learner’s</span>
                </button>
              </div>
            </div>

            {/* Track 02: Skill-to-Scale Program */}
            <div className="stock-surface border-t-2 border-t-accent p-5 sm:p-9 flex flex-col justify-between min-w-0">
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-rule">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-accent-2">
                    <Briefcase className="w-4 h-4" aria-hidden="true" />
                    <span>Track 02: Career Accelerator</span>
                  </span>
                  <span className="num text-xs font-medium text-accent-ink bg-accent px-3 py-1 rounded-[var(--radius-input)]">
                    12-15 Months
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-medium text-ink">
                    2) Skill-to-Scale Program
                  </h3>
                  <p className="text-sm font-medium text-accent-2 mt-1">
                    Duration: 12–15 Months
                  </p>
                  <p className="text-base text-ink-2 mt-2.5 leading-relaxed">
                    Built for career switchers seeking the complete technical roadmap paired with Career Transition Services and post-placement support up to 6 months.
                  </p>
                </div>

                <div className="pt-4 border-t border-rule space-y-2.5">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Services Offered
                  </span>
                  <ol className="space-y-2 text-sm text-ink-2 list-none p-0 m-0">
                    {SKILL_TO_SCALE_SERVICES_OFFERED.map((srv, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="num text-xs font-semibold text-accent-2 mt-0.5 shrink-0">
                          {idx + 1})
                        </span>
                        <span className="text-ink leading-snug">{srv}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="pt-6 mt-6">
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
        </div>
      </section>

      {/* ================= SCREEN 3: 6 CORE DOMAINS INTERACTIVE SHOWCASE ================= */}
      <section className="py-24 lg:py-32 bg-paper">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-ink">Six core engineering domains</h2>
              <p className="lead text-ink-2 mt-2">
                Select a discipline to inspect both paced tracks, project counts, and core stack.
              </p>
            </div>
            <Link to="/programs" className="btn-card shrink-0 whitespace-nowrap">
              <span>View full catalog</span>
            </Link>
          </div>

          {domainCategories.length > 0 && (
            <div className="flex sm:flex-wrap gap-2 mb-10 overflow-x-auto pb-2 sm:pb-0 -mx-1 px-1" role="tablist" aria-label="Filter programs by domain">
              {domainCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeDomainFilter === cat}
                  onClick={() => setActiveDomainFilter(cat)}
                  className={`min-h-[42px] px-3.5 sm:px-4 py-2 rounded-[var(--radius-input)] text-sm font-medium text-center whitespace-nowrap shrink-0 transition-colors border ${
                    activeDomainFilter === cat
                      ? 'bg-accent text-accent-ink border-accent'
                      : 'bg-cotton text-ink border-rule hover:bg-paper-2'
                  }`}
                >
                  {DOMAIN_TITLES[cat] || cat}
                </button>
              ))}
              <button
                type="button"
                role="tab"
                aria-selected={activeDomainFilter === 'All'}
                onClick={() => setActiveDomainFilter('All')}
                className={`min-h-[42px] px-3.5 sm:px-4 py-2 rounded-[var(--radius-input)] text-sm font-medium text-center whitespace-nowrap shrink-0 transition-colors border ${
                  activeDomainFilter === 'All'
                    ? 'bg-accent text-accent-ink border-accent'
                    : 'bg-cotton text-ink border-rule hover:bg-paper-2'
                }`}
              >
                Show all 5 domains
              </button>
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[1, 2].map((n) => (
                <div key={n} className="h-72 rounded-[var(--radius-stock)] bg-cotton border border-rule animate-pulse" />
              ))}
            </div>
          ) : loadError ? (
            <div className="stock-surface p-8 text-center max-w-lg mx-auto" role="alert">
              <AlertCircle className="w-9 h-9 text-error mx-auto mb-3" aria-hidden="true" />
              <h3 className="text-lg font-medium text-ink">Unable to load domains</h3>
              <p className="text-sm text-ink-2 mt-1.5 mb-5">{loadError}</p>
              <button type="button" onClick={loadHomepageData} className="btn-ink btn-ink-sm">
                Retry loading programs
              </button>
            </div>
          ) : (
            <div className="space-y-10">
              {visibleDomains.map((domainCategory) => {
                const domainPrograms = featuredPrograms.filter((p) => p.category === domainCategory);
                return (
                  <div key={domainCategory} className="space-y-5">
                    {activeDomainFilter === 'All' && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-rule">
                        <h3 className="text-xl font-medium text-ink">
                          {DOMAIN_TITLES[domainCategory] || domainCategory}
                        </h3>
                        <span className="num text-xs text-muted">2 tracks available</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {domainPrograms.map((prog) => {
                        const isSkillToScale =
                          prog.level.toLowerCase().includes('skill-to-scale') ||
                          prog.id.includes('skill-to-scale');
                        return (
                          <article
                            key={prog.id}
                            className={`stock-surface p-6 sm:p-8 flex flex-col justify-between ${
                              isSkillToScale ? 'border-t-2 border-t-accent' : ''
                            }`}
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
                                  {isSkillToScale ? 'Skill-to-Scale (12-15 mo)' : 'Learner’s (6-9 mo)'}
                                </span>
                                <span className="num text-xs text-muted">
                                  {prog.curriculum_modules.length} modules, {prog.sample_projects.length} projects
                                </span>
                              </div>

                              <h3 className="text-xl font-medium text-ink mb-2.5 leading-snug">
                                <Link
                                  to={`/programs/${prog.id}`}
                                  className="no-underline hover:text-accent-2 transition-colors"
                                >
                                  {prog.title}
                                </Link>
                              </h3>

                              <p className="text-base text-ink-2 leading-relaxed mb-5 line-clamp-2">
                                {prog.short_description}
                              </p>

                              {prog.curriculum_modules.length > 0 && (
                                <div className="pt-3 pb-4 mb-4 border-t border-b border-rule space-y-1.5 text-sm text-ink-2">
                                  {prog.curriculum_modules.slice(0, 2).map((mod, mIdx) => (
                                    <div key={mIdx} className="flex items-baseline gap-2.5 truncate">
                                      <span className="num text-xs font-medium text-accent-2 shrink-0">0{mIdx + 1}</span>
                                      <span className="truncate">{mod.title}</span>
                                    </div>
                                  ))}
                                </div>
                              )}

                              <div className="flex flex-wrap gap-1.5 mb-5">
                                {prog.skills_covered.slice(0, 4).map((skill, sIdx) => (
                                  <span
                                    key={sIdx}
                                    className="text-xs px-2.5 py-1 rounded-[var(--radius-input)] bg-paper-2 text-ink-2 border border-rule"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="pt-5 border-t border-rule grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <Link
                                to={`/programs/${prog.id}`}
                                className="btn-card btn-card-sm justify-center whitespace-nowrap"
                              >
                                View syllabus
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
                );
              })}

              {/* Custom & Career Switcher Track */}
              <div className="stock-surface p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl space-y-2">
                  <h3 className="text-xl font-medium text-ink">
                    Custom and corporate team study plans
                  </h3>
                  <p className="text-base text-ink-2 leading-relaxed">
                    Switching from a non-technical field or onboarding an engineering cohort? Work with our curriculum leads to configure pacing across any of the 5 core domains.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full lg:w-auto lg:min-w-[220px]">
                  <button
                    type="button"
                    onClick={() => onOpenAdvisorModal('Custom & Corporate Track')}
                    className="btn-ink btn-ink-sm justify-center"
                  >
                    Request custom track
                  </button>
                  <Link to="/programs" className="btn-card btn-card-sm justify-center">
                    Compare all tracks
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================= SCREEN 4: ENGINEERING ARTIFACTS (Single Contrast Dark Band) ================= */}
      <section className="py-16 lg:py-24 board-surface">
        <div className="container-shell space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-board-type">
                Built software, reviewed line by line
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="lead text-board-muted">
                Inspect real deployment architectures and mentor pull-request feedback workflows you practice inside every cohort.
              </p>
            </div>
          </div>

          <EngineeringArtifactPreview />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-board-rule">
            {featuredBuilds.map((item) => (
              <Link
                key={item.title}
                to={`/programs?category=${encodeURIComponent(item.categoryQuery)}`}
                className="group no-underline p-5 rounded-[var(--radius-card)] bg-board-2/70 hover:bg-board-2 border border-board-rule hover:border-board-rule-2 transition-colors flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-board-muted">{item.program}</span>
                    <ArrowUpRight className="w-4 h-4 text-board-muted group-hover:text-board-type transition-colors" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-medium text-board-type">{item.title}</h3>
                  <p className="text-base text-board-muted leading-relaxed">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SCREEN 5: 6-STEP LEARNING JOURNEY (Pinned Chapters Split) ================= */}
      <section className="py-24 lg:py-32 bg-paper">
        <div className="container-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <h2 className="text-ink">From fundamentals to deployed work in six steps</h2>
              <p className="lead text-ink-2">
                No passive video binges. Every weekend builds sequentially toward inspected repositories and portfolio defense.
              </p>
              <div className="pt-2">
                <Link to="/learning-approach" className="btn-card btn-card-sm whitespace-nowrap">
                  <span>Explore methodology</span>
                </Link>
              </div>
            </div>

            <ol className="lg:col-span-7 divide-y divide-rule border-t border-b border-rule list-none p-0 m-0">
              {learningSteps.map((item) => (
                <li key={item.step} className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
                  <div className="sm:col-span-4">
                    <span className="num text-2xl font-semibold text-accent-2 block leading-none">{item.step}</span>
                    <span className="text-xs font-medium text-muted block mt-1.5">{item.artifact}</span>
                  </div>
                  <div className="sm:col-span-8 space-y-1.5">
                    <h3 className="text-lg font-medium text-ink">{item.title}</h3>
                    <p className="text-base text-ink-2 leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ================= SCREEN 6: CAREER SUPPORT & POLICY DISCLOSURE ================= */}
      <section className="py-16 lg:py-24 bg-paper-2">
        <div className="container-shell space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6">
              <h2 className="text-ink">Structured career &amp; interview preparation</h2>
            </div>
            <div className="lg:col-span-6">
              <p className="lead text-ink-2">
                Skill-to-Scale tracks and advisory support convert completed technical work into clear hiring-ready profiles.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Technical resume audit', desc: 'Translate architectures, API deliverables, and capstone metrics into clean ATS-ready engineering resumes.' },
              { title: 'GitHub & LinkedIn structure', desc: 'Clean commit histories, deployment previews, and README documentation hiring engineers inspect first.' },
              { title: 'Mock interview simulations', desc: 'Timed algorithmic problem solving, debugging sessions, and architectural trade-off defense.' },
              { title: 'Guided job-search outreach', desc: 'Organized role evaluation, application tailoring, and honest offer preparation without false promises.' },
            ].map((support, idx) => (
              <div key={support.title} className="pt-5 border-t border-rule space-y-2">
                <span className="num text-xs font-medium text-accent-2 block">0{idx + 1}</span>
                <h3 className="text-lg font-medium text-ink">{support.title}</h3>
                <p className="text-base text-ink-2 leading-relaxed">{support.desc}</p>
              </div>
            ))}
          </div>

          {/* Real Criteria Rubric + Verbatim Institutional Transparency Statement (Aligned to full wrap) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 stock-surface p-6 sm:p-8 flex items-start gap-4">
              <Shield className="w-5 h-5 text-accent-2 shrink-0 mt-1" aria-hidden="true" />
              <div className="space-y-2.5">
                <h3 className="text-lg font-medium text-ink">Our Placement Assistance Policy</h3>
                <p className="text-base leading-relaxed text-ink-2">
                  “We support learners in preparing for career opportunities through structured guidance, interview preparation, resume support, and placement assistance. Employment outcomes depend on individual skills, preparation, eligibility, and employer requirements.”
                </p>
                <p className="text-sm text-muted">
                  Madyan Holdings and Astra Pathways never advertise fabricated guarantees or artificial employment percentages.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 stock-surface border-t-2 border-t-accent p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-2 text-sm font-medium text-accent-2">
                <Terminal className="w-4 h-4" aria-hidden="true" />
                <span>Evaluation rubric used in every review</span>
              </div>
              <ul className="divide-y divide-rule border-t border-b border-rule text-base text-ink-2 list-none p-0 m-0">
                <li className="py-2.5 flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                  <span>Typed inputs, boundary guards &amp; error paths</span>
                </li>
                <li className="py-2.5 flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                  <span>Modular architecture &amp; schema trade-offs</span>
                </li>
                <li className="py-2.5 flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                  <span>Reproducible tests &amp; live README documentation</span>
                </li>
              </ul>
              <Link to="/career-support" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink link-draw pt-1">
                <span>View career services details</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SCREEN 7: FACULTY GUIDES ================= */}
      {blogs.length > 0 && (
        <section className="py-20 lg:py-28 bg-paper">
          <div className="container-shell">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <h2 className="text-ink">Faculty guides &amp; technical articles</h2>
                <p className="lead text-ink-2 mt-2">
                  Architecture tutorials and career roadmaps authored by Astra instructors.
                </p>
              </div>
              <Link to="/resources" className="btn-card btn-card-sm shrink-0 whitespace-nowrap">
                <span>Browse all articles</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogs.map((b) => (
                <article key={b.id} className="stock-surface border-t-2 border-t-accent flex flex-col justify-between p-6 sm:p-7">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-muted">
                      <span className="font-medium text-accent-2">{b.category}</span>
                      <span className="num">{b.read_time}</span>
                    </div>
                    <h3 className="text-lg font-medium text-ink leading-snug">
                      <Link to={`/resources/${b.slug}`} className="no-underline hover:text-accent-2 transition-colors">
                        {b.title}
                      </Link>
                    </h3>
                    <p className="text-base text-ink-2 line-clamp-3 leading-relaxed">
                      {b.summary}
                    </p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-rule flex items-center justify-between text-sm">
                    <span className="text-muted">{b.author_name}</span>
                    <Link
                      to={`/resources/${b.slug}`}
                      className="font-medium text-accent-2 link-draw inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>Read guide</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= SCREEN 8: OPEN FAQ & CLOSING ACTION ================= */}
      <section className="py-16 lg:py-24 bg-paper-2 border-t border-rule space-y-16">
        <div className="container-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-ink">Common questions, answered openly</h2>
              <p className="text-base text-ink-2 leading-relaxed">
                Key policies, schedules, and prerequisite expectations before enrolling.
              </p>
              <Link
                to="/faq"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-2 link-draw"
              >
                <span>Search complete FAQ archive</span>
              </Link>
            </div>

            <dl className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 m-0">
              {faqs.map((faq) => (
                <div key={faq.id} className="pt-4 border-t border-rule space-y-2">
                  <dt className="text-base font-medium text-ink">{faq.question}</dt>
                  <dd className="text-base text-ink-2 leading-relaxed m-0">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Clean Aligned Close Row before Dark Footer */}
        <div className="container-shell pt-8">
          <div className="stock-surface border-l-4 border-l-accent p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-ink">Ready to choose your engineering track?</h2>
              <p className="lead text-ink-2">
                Inspect full module syllabi or talk through prerequisites with an Astra academic advisor.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 shrink-0">
              <Link to="/programs" className="btn-ink whitespace-nowrap">
                <span>Browse training tracks</span>
              </Link>
              <button
                type="button"
                onClick={() => onOpenAdvisorModal()}
                className="btn-card whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 text-accent-2" aria-hidden="true" />
                <span>Book advisor call</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
