import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2, ChevronDown, ChevronUp, ArrowLeft,
  Download, MessageSquare, Terminal, Users, Target, Shield, Layers,
  Laptop, AlertCircle
} from 'lucide-react';
import { api } from '../services/api';
import { Program } from '../types';
import { EnquiryModal } from '../components/common/EnquiryModal';
import { ProgramQualifyWizard } from '../components/common/ProgramQualifyWizard';
import {
  LEARNERS_SERVICES_OFFERED,
  SKILL_TO_SCALE_SERVICES_OFFERED,
} from '../constants/catalogOptions';
import { applyDocumentSeo, formatProgramSeo } from '../utils/seo';

interface ProgramDetailPageProps {
  onOpenAdvisorModal: (programTitle?: string) => void;
}

export const ProgramDetailPage: React.FC<ProgramDetailPageProps> = ({ onOpenAdvisorModal }) => {
  const { id } = useParams<{ id: string }>();
  const [program, setProgram] = useState<Program | null>(null);
  const [relatedPrograms, setRelatedPrograms] = useState<Program[]>([]);
  const [openModuleIndex, setOpenModuleIndex] = useState<number | null>(0);
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [syllabusModalOpen, setSyllabusModalOpen] = useState(false);
  const [syllabusUnlocked, setSyllabusUnlocked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setSyllabusModalOpen(false);
    setSyllabusUnlocked(false);
    setDownloadSuccess(false);
    setLoading(true);
    api.getProgram(id)
      .then((res) => {
        if (res.success && res.program) {
          setProgram(res.program);
          applyDocumentSeo(formatProgramSeo(res.program));
          api.getPrograms({ category: res.program.category })
            .then((relRes) => {
              if (relRes.success) {
                setRelatedPrograms(relRes.programs.filter((p: Program) => p.id !== res.program.id).slice(0, 2));
              }
            })
            .catch(() => {});
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  const performSyllabusDownload = useCallback(async () => {
    if (!program || downloading) return;
    setDownloading(true);

    try {
      const response = await fetch(api.getProgramSyllabusUrl(program.id));
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && contentType.includes('application/pdf')) {
        const blob = await response.blob();
        const disposition = response.headers.get('content-disposition') || '';
        const match = disposition.match(/filename="?([^"]+)"?/i);
        const filename = match?.[1] || `${program.id}-curriculum.pdf`;

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);

        setDownloadSuccess(true);
        setTimeout(() => setDownloadSuccess(false), 4000);
        return;
      }
    } catch (err) {
      console.error('Failed to download curriculum PDF, falling back to outline:', err);
    } finally {
      setDownloading(false);
    }

    const syllabusText = `ASTRA PATHWAYS — OFFICIAL CURRICULUM OVERVIEW
Program: ${program.title}
Category: ${program.category}
Level: ${program.level}
Learning Format: ${program.learning_format}

OVERVIEW:
${program.full_overview}

PROGRAM DELIVERY TRACKS:
1. Learner's Program (6–9 Months)
- Best For: Beginners and working professionals looking to build practical tech skills and earn industry certifications at a manageable pace.
- Schedule & Format: Live weekend classes on Saturday & Sunday (1.5–2 hours per session), with recordings and transcripts included.
- Curriculum & Hands-On Practice: Structured basic-to-advanced progression—starting with foundational computer operation sessions—paired with live projects, labs, and hands-on exercises.
- Ongoing Access & Credentials: Lifetime access to class recordings and study materials, plus certification support.

2. Skill-to-Scale Program (12–15 Months)
- Best For: Career switchers and job seekers who want the full technical roadmap plus structured job-readiness and career transition support.
- Schedule & Format: Live weekend classes on Saturday & Sunday (1.5–2 hours per session), with recordings and transcripts included.
- Curriculum & Hands-On Practice: Full basic-to-advanced technical training—starting with foundational computer operation sessions—backed by live projects, labs, and hands-on practice.
- Ongoing Access & Credentials: Lifetime access to class recordings and study materials, plus certification support.
- Career Transition Services: Resume & cover letter writing, LinkedIn & GitHub profile optimization, mock interview drills & screening tests, profile marketing support.

PREREQUISITES:
${program.prerequisites.map((p) => `• ${p}`).join('\n')}

LEARNING OBJECTIVES:
${program.learning_objectives.map((o) => `• ${o}`).join('\n')}

SKILLS COVERED:
${program.skills_covered.join(', ')}

TOOLS & TECHNOLOGIES:
${program.tools_technologies.join(', ')}

CURRICULUM MODULES:
${program.curriculum_modules.map((m, i) => `Module ${i + 1}: ${m.title}\n${m.description}\nTopics:\n${m.topics.map((t) => `  - ${t}`).join('\n')}`).join('\n\n')}

SAMPLE PRACTICAL PROJECTS:
${program.sample_projects.map((p) => `• ${p.title} (${p.tags.join(', ')}):\n  ${p.description}`).join('\n')}

PEDAGOGY & METHODOLOGY:
${program.learning_methodology}

MENTORSHIP & SUPPORT:
${program.mentorship_support}

CAREER SUPPORT & PLACEMENT ASSISTANCE:
${program.placement_support_info}

Note: Astra Pathways is operated by Madyan Holdings. We provide career support and placement assistance without guaranteeing job placement or employment outcomes.
Contact: info@madyanholdings.com | Phone: 1-307-317-7151 | Office: 30 N Gould St, STE N, Sheridan, WY, USA - 82801
Availability: Monday to Sunday (7 days a week), 9am to 9pm EST.`;

    const blob = new Blob([syllabusText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${program.id}-curriculum-syllabus.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 4000);
  }, [program, downloading]);

  const handleDownloadCurriculum = () => {
    if (!program) return;
    if (syllabusUnlocked) {
      void performSyllabusDownload();
      return;
    }
    setSyllabusModalOpen(true);
  };

  const handleSyllabusFormSubmitted = useCallback(async () => {
    setSyllabusUnlocked(true);
    await performSyllabusDownload();
  }, [performSyllabusDownload]);

  const handleCloseSyllabusModal = useCallback(() => {
    setSyllabusModalOpen(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-paper py-24 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-9 h-9 border-2 border-accent-2 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-medium text-muted">Loading program curriculum details…</p>
        </div>
      </div>
    );
  }

  if (!program) {
    return (
      <div className="min-h-screen bg-paper py-24 flex items-center justify-center px-4">
        <div className="text-center stock-surface p-8 max-w-md mx-auto">
          <AlertCircle className="w-10 h-10 text-error mx-auto mb-3" aria-hidden="true" />
          <h2 className="text-xl font-medium text-ink">Program not found</h2>
          <p className="text-base text-ink-2 mt-2 mb-6">The requested curriculum pathway does not exist or has been updated.</p>
          <Link to="/programs" className="btn-ink">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to programs</span>
          </Link>
        </div>
      </div>
    );
  }

  const isCurrentSkillToScale =
    program.level.toLowerCase().includes('skill-to-scale') || program.id.includes('skill-to-scale');
  const siblingProgram = relatedPrograms[0];

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      {/* Program Header Banner */}
      <section className="desk-surface border-b border-rule py-14 sm:py-20">
        <div className="container-shell space-y-6">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink transition-colors link-draw"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to all programs</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-ink bg-cotton px-3 py-1 rounded-[var(--radius-input)] border border-rule">
              {program.category}
            </span>
            <span className="text-xs font-medium text-ink-2 bg-paper-2 px-3 py-1 rounded-[var(--radius-input)] border border-rule">
              Level: {program.level}
            </span>
            <span className="text-xs font-medium text-success bg-cotton px-3 py-1 rounded-[var(--radius-input)] border border-rule">
              {program.learning_format}
            </span>
          </div>

          <h1 className="text-ink">{program.title}</h1>

          <p className="lead text-ink-2 max-w-3xl">
            {program.full_overview}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => onOpenAdvisorModal(program.title)}
              className="btn-ink whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>Enquire now</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadCurriculum}
              disabled={downloading}
              aria-busy={downloading}
              className="btn-card whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-accent-2" aria-hidden="true" />
              <span>{downloading ? 'Downloading…' : downloadSuccess ? 'Downloaded' : 'Download syllabus'}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="container-shell pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main 8-Column Content */}
          <div className="lg:col-span-8 space-y-12">
            {/* Who It's For & Prerequisites */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="stock-surface p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <Users className="w-4 h-4 text-accent-2 shrink-0" aria-hidden="true" />
                  <h2 className="text-lg font-medium text-ink">Who this is for</h2>
                </div>
                <ul className="space-y-2.5 text-base text-ink-2 list-none p-0 m-0">
                  {program.who_is_it_for.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-accent-2 shrink-0 mt-1" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="stock-surface p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <Layers className="w-4 h-4 text-accent-2 shrink-0" aria-hidden="true" />
                  <h2 className="text-lg font-medium text-ink">Prerequisites</h2>
                </div>
                <ul className="space-y-2.5 text-base text-ink-2 list-none p-0 m-0">
                  {program.prerequisites.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-accent-2 shrink-0 mt-1" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Learning Objectives (Flattened single layer) */}
            <div className="pt-8 border-t border-rule space-y-5">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-accent-2 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-2xl font-medium text-ink">Key learning objectives</h2>
                  <p className="text-sm text-muted mt-0.5">Measurable technical capabilities developed through the track.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {program.learning_objectives.map((obj, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 rounded-[var(--radius-input)] bg-cotton border border-rule">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-1" aria-hidden="true" />
                    <span className="text-base text-ink-2">{obj}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Module Curriculum */}
            <div className="pt-8 border-t border-rule space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-medium text-ink">Detailed module curriculum</h2>
                  <p className="text-sm text-muted mt-0.5">Inspect each phase, lab exercises, and practical topics covered.</p>
                </div>
                <span className="num text-xs font-medium text-ink bg-cotton px-3 py-1 rounded-[var(--radius-input)] border border-rule shrink-0">
                  {program.curriculum_modules.length} modules
                </span>
              </div>

              <div className="divide-y divide-rule border-t border-b border-rule bg-cotton px-5 sm:px-6 rounded-[var(--radius-card)] border-x">
                {program.curriculum_modules.map((mod, idx) => {
                  const isOpen = openModuleIndex === idx;
                  return (
                    <div key={idx}>
                      <button
                        type="button"
                        onClick={() => setOpenModuleIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        aria-controls={`module-panel-${idx}`}
                        className="w-full text-left py-4 flex items-center justify-between gap-4 font-medium text-base text-ink hover:text-accent-2 transition-colors min-h-[48px]"
                      >
                        <div className="flex items-start sm:items-center gap-3 min-w-0">
                          <span className="num w-7 h-7 rounded-[var(--radius-input)] bg-paper-2 border border-rule text-xs font-medium text-ink-2 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                            {idx + 1}
                          </span>
                          <span className="text-left leading-snug">{mod.title}</span>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-accent-2 shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-muted shrink-0" aria-hidden="true" />
                        )}
                      </button>

                      {isOpen && (
                        <div id={`module-panel-${idx}`} className="pb-5 pt-2 space-y-4">
                          <p className="text-base text-ink-2 leading-relaxed">
                            {mod.description}
                          </p>
                          <div>
                            <span className="block text-xs font-medium text-muted mb-2">
                              Core topics &amp; guided labs
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {mod.topics.filter((t) => !t.startsWith('You build:')).map((t, tIdx) => (
                                <div key={tIdx} className="flex items-center gap-2 text-sm text-ink-2 bg-paper-2 p-2.5 rounded-[var(--radius-input)]">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-accent-2 shrink-0" aria-hidden="true" />
                                  <span>{t}</span>
                                </div>
                              ))}
                            </div>
                            {mod.topics
                              .filter((t) => t.startsWith('You build:'))
                              .map((buildLine, bIdx) => (
                                <div
                                  key={bIdx}
                                  className="mt-3 p-3 rounded-[var(--radius-input)] bg-paper-2 border border-accent/25 text-sm text-ink"
                                >
                                  <strong className="font-semibold text-accent-2">You build:</strong>{' '}
                                  <span>{buildLine.replace(/^You build:\s*/i, '')}</span>
                                </div>
                              ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Practical Projects */}
            <div className="pt-8 border-t border-rule space-y-6">
              <div className="flex items-center gap-3">
                <Laptop className="w-5 h-5 text-accent-2 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-2xl font-medium text-ink">Practical milestone projects</h2>
                  <p className="text-sm text-muted mt-0.5">Representative portfolio deliverables created in this program.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {program.sample_projects.map((proj, idx) => (
                  <div key={idx} className="p-5 rounded-[var(--radius-card)] bg-cotton border border-rule flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-ink mb-2">{proj.title}</h3>
                      <p className="text-base text-ink-2 leading-relaxed mb-4">{proj.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tags.map((t, tIdx) => (
                        <span key={tIdx} className="text-xs px-2.5 py-0.5 rounded-[var(--radius-input)] bg-paper-2 text-ink-2 border border-rule">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pedagogy, Mentorship & Assessment Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="stock-surface p-5 space-y-2">
                <Terminal className="w-5 h-5 text-accent-2" aria-hidden="true" />
                <h3 className="text-base font-medium text-ink">Methodology</h3>
                <p className="text-base text-ink-2 leading-relaxed">{program.learning_methodology}</p>
              </div>

              <div className="stock-surface p-5 space-y-2">
                <Users className="w-5 h-5 text-accent-2" aria-hidden="true" />
                <h3 className="text-base font-medium text-ink">Mentorship &amp; support</h3>
                <p className="text-base text-ink-2 leading-relaxed">{program.mentorship_support}</p>
              </div>

              <div className="stock-surface p-5 space-y-2">
                <CheckCircle2 className="w-5 h-5 text-success" aria-hidden="true" />
                <h3 className="text-base font-medium text-ink">Assessment approach</h3>
                <p className="text-base text-ink-2 leading-relaxed">{program.assessment_approach}</p>
              </div>
            </div>

            {/* Services Offered in this Track */}
            <div className="pt-8 border-t border-rule space-y-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-accent-2 block mb-1">
                  Track Delivery &amp; Inclusions
                </span>
                <h2 className="text-2xl font-medium text-ink">
                  Services Offered — {isCurrentSkillToScale ? 'Skill-to-Scale Program (12–15 Months)' : "Learner's Program (6–9 Months)"}
                </h2>
              </div>
              <div className="stock-surface p-6">
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0 m-0 text-sm text-ink">
                  {(isCurrentSkillToScale ? SKILL_TO_SCALE_SERVICES_OFFERED : LEARNERS_SERVICES_OFFERED).map(
                    (srv, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 p-2.5 rounded-[var(--radius-input)] bg-paper-2 border border-rule">
                        <span className="num text-xs font-semibold text-accent-2 mt-0.5 shrink-0">
                          {idx + 1})
                        </span>
                        <span className="leading-snug">{srv}</span>
                      </li>
                    )
                  )}
                </ol>
              </div>
            </div>

            {/* Career Support & Placement Assistance Policy */}
            <div className="board-surface p-6 sm:p-8 rounded-[var(--radius-stock)]">
              <div className="flex items-start gap-4">
                <Shield className="w-5 h-5 text-board-type shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-board-type">Career pathways &amp; placement assistance</h3>
                  <div className="flex flex-wrap gap-2">
                    {program.career_pathways.map((path, idx) => (
                      <span key={idx} className="text-xs font-medium px-2.5 py-1 rounded-[var(--radius-input)] bg-board-2 text-board-type border border-board-rule">
                        {path}
                      </span>
                    ))}
                  </div>
                  <p className="text-base text-board-muted leading-relaxed">
                    {program.placement_support_info}
                  </p>
                  <p className="text-xs text-board-muted border-t border-board-rule pt-3">
                    Disclosure: Astra Pathways provides interview coaching, resume optimization, and placement assistance support. We do not provide guaranteed employment, job guarantees, or fixed salary packages. Outcomes depend on individual capability, dedication, and hiring organization requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar / Sticky Enrollment Card */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="sticky top-[88px] stock-surface p-6 space-y-6">
              <div>
                <h3 className="text-xl font-medium text-ink">Ready to enroll?</h3>
                <p className="text-base text-ink-2 mt-1.5 leading-relaxed">
                  Connect with our academic team to discuss syllabus details, lab schedules, and enrollment availability.
                </p>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-rule">
                <button
                  type="button"
                  onClick={() => onOpenAdvisorModal(program.title)}
                  className="btn-ink w-full justify-center"
                >
                  Enquire now
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCurriculum}
                  disabled={downloading}
                  aria-busy={downloading}
                  className="btn-card w-full justify-center whitespace-nowrap"
                >
                  <Download className="w-4 h-4 text-accent-2" aria-hidden="true" />
                  <span>{downloading ? 'Downloading…' : downloadSuccess ? 'Downloaded' : 'Download syllabus'}</span>
                </button>
              </div>

              {/* Sibling Track Switcher */}
              <div className="pt-4 border-t border-rule space-y-2.5">
                <span className="block text-xs font-medium text-muted">
                  Two programs in this course
                </span>

                {!isCurrentSkillToScale ? (
                  <div className="pl-3.5 border-l-2 border-accent py-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-ink">1. Learner’s Program</span>
                      <span className="num text-xs font-medium text-accent-2">Active (6-9 mo)</span>
                    </div>
                    <p className="text-sm text-ink-2 mt-1 leading-snug">
                      Weekend live classes (Sat &amp; Sun, 1.5-2h), basic-to-advanced labs, lifetime access &amp; certification support.
                    </p>
                  </div>
                ) : siblingProgram ? (
                  <Link
                    to={`/programs/${siblingProgram.id}`}
                    className="block pl-3.5 border-l-2 border-rule hover:border-accent py-1 transition-colors no-underline"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-ink">1. Learner’s Program</span>
                      <span className="num text-xs font-medium text-accent-2">Switch (6-9 mo)</span>
                    </div>
                    <p className="text-sm text-ink-2 mt-1 leading-snug">
                      Compare our 6-9 month weekend foundational-to-advanced track with certification support.
                    </p>
                  </Link>
                ) : null}

                {isCurrentSkillToScale ? (
                  <div className="pl-3.5 border-l-2 border-accent py-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-ink">2. Skill-to-Scale Program</span>
                      <span className="num text-xs font-medium text-accent-2">Active (12-15 mo)</span>
                    </div>
                    <p className="text-sm text-ink-2 mt-1 leading-snug">
                      Full technical labs plus career transition services: resume, LinkedIn/GitHub, mock interviews &amp; profile marketing.
                    </p>
                  </div>
                ) : siblingProgram ? (
                  <Link
                    to={`/programs/${siblingProgram.id}`}
                    className="block pl-3.5 border-l-2 border-rule hover:border-accent py-1 transition-colors no-underline"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-ink">2. Skill-to-Scale Program</span>
                      <span className="num text-xs font-medium text-accent-2">Switch (12-15 mo)</span>
                    </div>
                    <p className="text-sm text-ink-2 mt-1 leading-snug">
                      Upgrade to the 12-15 month career track with resume, LinkedIn/GitHub, mock interviews &amp; profile marketing.
                    </p>
                  </Link>
                ) : null}
              </div>

              {/* Tools & Tech Covered */}
              <div className="pt-4 border-t border-rule">
                <span className="block text-xs font-medium text-muted mb-2">
                  Tools &amp; technologies
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {program.tools_technologies.map((tool, idx) => (
                    <span key={idx} className="text-xs px-2.5 py-1 rounded-[var(--radius-input)] bg-paper-2 text-ink-2 border border-rule">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Skills Developed */}
              <div className="pt-4 border-t border-rule">
                <span className="block text-xs font-medium text-muted mb-2">
                  Skills developed
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {program.skills_covered.map((skill, idx) => (
                    <span key={idx} className="text-xs px-2.5 py-0.5 rounded-[var(--radius-input)] bg-paper text-ink border border-rule">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-rule text-sm text-ink-2 space-y-1">
                <span className="font-medium text-ink block">Need guidance?</span>
                <p>Speak with an academic advisor to confirm whether this track matches your prior experience.</p>
              </div>
            </div>
          </aside>
        </div>

        {/* Interactive 3-Step Eligibility Check */}
        <section className="mt-16 pt-12 border-t border-rule">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="text-2xl font-medium text-ink">Check if {program.category} fits your background</h2>
              <p className="text-base text-ink-2 leading-relaxed">
                Answer three quick questions so our admissions advisor can confirm your starting cohort and prerequisite track options the same day.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ProgramQualifyWizard defaultDomainLabel={program.category} />
            </div>
          </div>
        </section>

        {/* Related Programs */}
        {relatedPrograms.length > 0 && (
          <div className="mt-20 pt-12 border-t border-rule">
            <h2 className="text-2xl font-medium text-ink mb-8">Related learning programs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPrograms.map((rel) => (
                <div key={rel.id} className="stock-surface p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-medium text-accent-2">
                      {rel.category}
                    </span>
                    <h3 className="text-lg font-medium text-ink mt-1.5 mb-2">{rel.title}</h3>
                    <p className="text-base text-ink-2 line-clamp-2 leading-relaxed mb-4">{rel.short_description}</p>
                  </div>
                  <Link
                    to={`/programs/${rel.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-2 link-draw self-start"
                  >
                    <span>Explore program</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Contact Form Gate Before Syllabus Download */}
      <EnquiryModal
        isOpen={syllabusModalOpen}
        onClose={handleCloseSyllabusModal}
        initialProgram={program.title}
        source="Program Syllabus Download Form"
        mode="syllabus"
        onSubmitted={handleSyllabusFormSubmitted}
        onDownloadSyllabus={performSyllabusDownload}
        downloadingSyllabus={downloading}
      />
    </div>
  );
};
