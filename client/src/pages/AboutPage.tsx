import React from 'react';
import { Link } from 'react-router-dom';
import {
  Target, Shield, Users, Terminal, CheckCircle2,
  MessageSquare, ExternalLink
} from 'lucide-react';

const LinkedInIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

interface AboutPageProps {
  onOpenAdvisorModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenAdvisorModal }) => {
  const coreValues = [
    {
      title: 'Practical rigor first',
      desc: 'We prioritize working code, real datasets, and functional architectures over rote memorization of theoretical trivia.',
      icon: Terminal,
    },
    {
      title: 'Uncompromising transparency',
      desc: 'We never publish exaggerated placement statistics, deceptive guarantees, or hidden fees. We believe in honest education.',
      icon: Shield,
    },
    {
      title: 'Self-sufficient learners',
      desc: 'Our role is providing structured pathways, diagnostic feedback, and mentorship so learners build lasting problem-solving habits.',
      icon: Users,
    },
    {
      title: 'Continuous industry relevance',
      desc: 'Our curricula evolve to align with current tooling, frameworks, security practices, and engineering workflows.',
      icon: Target,
    }
  ];

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      {/* Header Banner */}
      <section className="desk-surface border-b border-rule py-14 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex flex-wrap items-center gap-4 px-4 py-2.5 rounded-[var(--radius-card)] bg-cotton border border-rule shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-2.5">
                <div className="w-11 h-11 rounded-[var(--radius-card)] overflow-hidden border border-rule shrink-0">
                  <img src="/logo.png" alt="Astra Pathways logo" className="w-full h-full object-cover" width={44} height={44} />
                </div>
                <span className="text-base font-semibold text-ink">Astra Pathways</span>
              </div>
              <span className="text-rule font-light" aria-hidden="true">|</span>
              <div className="flex items-center gap-2.5">
                <img src="/madyan-holdings.png" alt="Madyan Holdings" className="h-9 w-auto object-contain rounded-[4px]" width={80} height={36} />
                <span className="text-xs font-medium text-ink-2">Operated by Madyan Holdings LLC</span>
              </div>
            </div>

            <h1 className="text-ink">
              Building careers through practical technical education
            </h1>
            <p className="lead text-ink-2">
              Hands-on technical education anchored in real codebases and transparent outcomes.
            </p>
          </div>
        </div>
      </section>

      <div className="container-shell pt-16 space-y-24">
        {/* Brand Story & Mission */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-ink">
              Bridging theory and practical competence
            </h2>
            <p className="text-base text-ink-2 leading-relaxed">
              Learners are routinely caught between abstract university courses and superficial online tutorials. While tutorials show syntax, they rarely cultivate the debugging resilience, architectural judgment, and systems thinking required in production workplaces.
            </p>
            <p className="text-base text-ink-2 leading-relaxed">
              Astra Pathways creates structured learning pathways centered around practical laboratory milestones. Learners do not merely watch instructors code; they design schemas, configure containerized deployments, optimize model pipelines, and defend applications against vulnerabilities.
            </p>
          </div>

          <div className="lg:col-span-6 stock-surface p-7 sm:p-9 space-y-7">
            <div className="border-b border-rule pb-6 space-y-2">
              <h3 className="text-xl font-semibold text-ink">
                Our mission: make capability accessible
              </h3>
              <p className="text-sm text-ink-2 leading-relaxed">
                To equip driven individuals with demonstrable technical skills, structured mentorship, and professional career readiness to navigate their career pathways.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-ink">
                Our vision: a transparent learning standard
              </h3>
              <p className="text-sm text-ink-2 leading-relaxed">
                A standard where educational quality is measured by genuine competence, verified project artifacts, and transparent learner outcomes rather than hollow claims.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="space-y-10">
          <div className="max-w-2xl">
            <h2 className="text-ink">Values that guide Astra Pathways</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div key={idx} className="pt-5 border-t border-rule space-y-2.5">
                  <div className="flex items-center gap-2.5 text-ink">
                    <Icon className="w-4 h-4 text-accent-2 shrink-0" aria-hidden="true" />
                    <h3 className="text-lg font-semibold">{val.title}</h3>
                  </div>
                  <p className="text-sm text-ink-2 leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Commitment to Practical Education */}
        <section className="board-surface rounded-[var(--radius-stock)] p-6 sm:p-12">
          <div className="max-w-3xl space-y-6">
            <div>
              <h2 className="text-board-type">
                Our pledge to every learner
              </h2>
            </div>
            <div className="space-y-3.5 text-base text-board-muted leading-relaxed">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-diff-add-ink)] shrink-0 mt-1" aria-hidden="true" />
                <span>We teach current industry frameworks, paradigms, and security conventions.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-diff-add-ink)] shrink-0 mt-1" aria-hidden="true" />
                <span>Every curriculum includes verified milestone projects designed for portfolio presentation.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-diff-add-ink)] shrink-0 mt-1" aria-hidden="true" />
                <span>We provide structured placement assistance, mock technical interviews, and resume coaching.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-diff-add-ink)] shrink-0 mt-1" aria-hidden="true" />
                <span>We never make false claims, guaranteed job promises, or deceptive salary representations.</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenAdvisorModal}
                className="btn-board whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 text-board-type" aria-hidden="true" />
                <span>Book advisor call</span>
              </button>
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section id="leadership-team" className="scroll-mt-24 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-ink">Leadership team</h2>
            <p className="lead text-ink-2">
              Guiding the strategic vision, organizational governance, and technical training excellence of Astra Pathways.
            </p>
          </div>

          <div className="space-y-10">
            {/* 1. Mohammad Shoaib */}
            <article className="stock-surface p-6 sm:p-10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-4 min-w-0">
                  <figure
                    className="aspect-[4/5] rounded-[var(--radius-card)] overflow-hidden m-0 border border-rule"
                    data-slot="leader-shoaib"
                    data-alt="Portrait of Mohammad Shoaib, Founder and Director"
                  >
                    <img
                      src="/images/team/mohammad-shoaib.jpg"
                      alt="Mohammad Shoaib, Founder and Director"
                      className="w-full h-full object-cover object-top m-zoom-img"
                      width={640}
                      height={800}
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  </figure>
                </div>

                <div className="md:col-span-8 space-y-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-xs font-medium px-2.5 py-1 rounded-[var(--radius-input)] bg-accent text-accent-ink">
                        Founder &amp; Director
                      </span>
                      <span className="text-xs font-medium px-2.5 py-1 rounded-[var(--radius-input)] bg-paper-2 text-ink border border-rule">
                        Chief of Everything
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-semibold text-ink">
                      Mohammad Shoaib
                    </h3>
                    <p className="text-sm font-medium text-accent-2 mt-1">
                      Founder and Director
                    </p>

                    <p className="text-sm sm:text-base text-ink-2 leading-relaxed mt-4">
                      As Founder, Director, and Chief of Everything, Mohammad Shoaib serves as the top authority directing the overall vision, corporate strategy, cross-departmental operations, and governance of Madyan Holdings and Astra Pathways. With a steadfast focus on institutional integrity and student outcomes, he oversees company-wide execution, strategic expansion, and operational standards.
                    </p>
                  </div>

                  <div className="pt-2">
                    <span className="text-xs font-medium text-muted block mb-2">
                      Key areas of leadership
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Corporate Strategy & Vision',
                        'Cross-Departmental Operations',
                        'Institutional Governance',
                        'Global Expansion'
                      ].map(area => (
                        <span key={area} className="px-3 py-1 rounded-[var(--radius-input)] text-xs font-medium bg-paper-2 text-ink-2 border border-rule">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-rule">
                    <a
                      href="https://www.linkedin.com/in/mohammad-shoaib-61528b12b/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-card btn-card-sm"
                    >
                      <LinkedInIcon className="w-4 h-4 text-ink" />
                      <span>Connect on LinkedIn</span>
                      <ExternalLink className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>

            {/* 2. Pravesh Grewal */}
            <article className="stock-surface p-6 sm:p-10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-4 min-w-0">
                  <figure
                    className="aspect-[4/5] rounded-[var(--radius-card)] overflow-hidden m-0 border border-rule"
                    data-slot="leader-grewal"
                    data-alt="Portrait of Pravesh Grewal, Head of Training"
                  >
                    <img
                      src="/images/team/pravesh-grewal.jpg"
                      alt="Pravesh Grewal, Head of Training"
                      className="w-full h-full object-cover object-center m-zoom-img"
                      width={640}
                      height={800}
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  </figure>
                </div>

                <div className="md:col-span-8 space-y-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-xs font-medium px-2.5 py-1 rounded-[var(--radius-input)] bg-accent text-accent-ink">
                        Head of Training
                      </span>
                      <span className="text-xs font-medium px-2.5 py-1 rounded-[var(--radius-input)] bg-paper-2 text-ink border border-rule">
                        Curriculum &amp; Pedagogy Lead
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-semibold text-ink">
                      Pravesh Grewal
                    </h3>
                    <p className="text-sm font-medium text-accent-2 mt-1">
                      Head of Training &amp; Technical Pedagogy
                    </p>

                    <p className="text-sm sm:text-base text-ink-2 leading-relaxed mt-4">
                      Pravesh Grewal directs the technical training architecture and instructional rigor across Astra Pathways. A dedicated technology educator, he spearheads the end-to-end design and delivery of hands-on curricula across Artificial Intelligence, Data Science, Cybersecurity, Cloud Computing, and enterprise IT education.
                    </p>
                  </div>

                  <div className="pt-2">
                    <span className="text-xs font-medium text-muted block mb-2">
                      Technical training expertise
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Artificial Intelligence (AI)',
                        'Data Science & Analytics',
                        'Cybersecurity Operations',
                        'Cloud Computing & DevOps',
                        'IT Education'
                      ].map(area => (
                        <span key={area} className="px-3 py-1 rounded-[var(--radius-input)] text-xs font-medium bg-paper-2 text-ink-2 border border-rule">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-rule">
                    <a
                      href="https://www.linkedin.com/in/pravesh-grewal/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-card btn-card-sm"
                    >
                      <LinkedInIcon className="w-4 h-4 text-ink" />
                      <span>Connect on LinkedIn</span>
                      <ExternalLink className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* CTA section */}
        <section className="pt-12 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-semibold text-ink">
              Want to learn more about our curriculum?
            </h2>
            <p className="text-sm text-ink-2">
              Browse our program catalog or speak with an academic advisor regarding admissions and prerequisites.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to="/programs" className="btn-ink">
              Explore programs
            </Link>
            <button
              type="button"
              onClick={onOpenAdvisorModal}
              className="btn-card"
            >
              Contact advisory team
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
