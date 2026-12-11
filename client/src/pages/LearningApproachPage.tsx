import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2, Terminal, Layers, Laptop, Compass, Shield, Code, Cpu
} from 'lucide-react';

interface LearningApproachPageProps {
  onOpenAdvisorModal: () => void;
}

export const LearningApproachPage: React.FC<LearningApproachPageProps> = ({ onOpenAdvisorModal }) => {
  const [activeStage, setActiveStage] = useState(0);

  const approachStages = [
    {
      stage: '01',
      title: 'Structured Curriculum',
      subtitle: 'Engineered for progressive mastery',
      desc: 'Each learning track is systematically partitioned into modular tiers. Rather than wandering through random concepts, you build from foundational mechanics up to enterprise architectures with clear prerequisites.',
      icon: Layers,
      details: [
        'Clear learning objectives for every weekly module',
        'Scaffolded cognitive difficulty preventing overwhelm',
        'Direct mapping to modern engineering competencies'
      ]
    },
    {
      stage: '02',
      title: 'Conceptual Understanding',
      subtitle: 'Principles that endure beyond framework lifecycles',
      desc: 'Frameworks shift, but underlying computational abstractions endure. We teach how distributed systems coordinate, how databases execute transaction logs, and how networking protocols operate under load.',
      icon: Cpu,
      details: [
        'Memory management and runtime lifecycles',
        'System design trade-offs and CAP theorem application',
        'Security threat modeling and input sanitization'
      ]
    },
    {
      stage: '03',
      title: 'Guided Practice',
      subtitle: 'Immediate hands-on laboratory exercises',
      desc: 'Theory without synthesis fades quickly. Learners immediately apply concepts in browser sandboxes and local IDE setups, writing tests and resolving deliberate edge cases.',
      icon: Terminal,
      details: [
        'Interactive diagnostic exercises with unit test verification',
        'Debugging puzzles mimicking real production incidents',
        'Command-line workflow habits and Git version control'
      ]
    },
    {
      stage: '04',
      title: 'Real-World Case Studies',
      subtitle: 'Deconstructing industry production challenges',
      desc: 'Analyze how engineering teams navigate outages, architectural migrations, database sharding, and security incidents. Understand the commercial context behind technical decisions.',
      icon: Laptop,
      details: [
        'Architecture teardowns of scalable cloud deployments',
        'Post-mortem outage analyses and recovery runbooks',
        'Optimization bottlenecks and indexing profiles'
      ]
    },
    {
      stage: '05',
      title: 'Project-Based Learning',
      subtitle: 'Creating demonstrable portfolio artifacts',
      desc: 'You progress from synthetic exercises to building end-to-end applications. From database schema design to automated CI/CD deployment, you construct software you can defend in depth.',
      icon: Code,
      details: [
        'Cloud-native microservices with authenticated API endpoints',
        'Predictive machine learning pipelines deployed as REST APIs',
        'Defensive network monitoring and vulnerability audit logs'
      ]
    },
    {
      stage: '06',
      title: 'Assessments & Feedback',
      subtitle: 'Constructive review by domain practitioners',
      desc: 'Submissions are reviewed against professional engineering rubrics: code readability, computational efficiency, security standards, and test coverage.',
      icon: CheckCircle2,
      details: [
        'Line-by-line pull request reviews from experienced developers',
        'Feedback on architecture anti-patterns and performance',
        'Structured rubrics highlighting strengths and growth areas'
      ]
    },
    {
      stage: '07',
      title: 'Portfolio Development',
      subtitle: 'Translating capability into presentation',
      desc: 'We assist you in documenting your GitHub repositories, crafting concise architecture diagrams, and writing README documentation that demonstrates your problem-solving process.',
      icon: Compass,
      details: [
        'Professional README curation and deployment links',
        'Architecture decision record (ADR) writing',
        'Interactive demo hosting on modern cloud infrastructure'
      ]
    },
    {
      stage: '08',
      title: 'Ongoing Career Support',
      subtitle: 'Sustained guidance through professional milestones',
      desc: 'Placement assistance is structured as continuous support: mock interviews, technical whiteboard practice, and resume guidance to help you navigate your career pathway.',
      icon: Shield,
      details: [
        'Technical mock interviews with experienced interviewers',
        'ATS-ready resume and LinkedIn optimization sessions',
        'Strategic job-search planning and application feedback'
      ]
    }
  ];

  const current = approachStages[activeStage];

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      {/* Header Banner */}
      <section className="desk-surface border-b border-rule py-14 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-ink">
              How you learn: the Astra methodology
            </h1>
            <p className="lead text-ink-2">
              Eight structured stages train you to think, architect, and build production systems.
            </p>
          </div>
        </div>
      </section>

      <div className="container-shell pt-16 space-y-20">
        {/* Interactive 8-Stage Switcher */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
                The 8-stage learning lifecycle
              </h2>
              <p className="text-sm text-ink-2 mt-1">
                Select any stage to inspect the pedagogy, practical deliverables, and support provided.
              </p>
            </div>
            <span className="num text-xs text-muted">
              Stage {current.stage} of 08
            </span>
          </div>

          <div className="groove-well p-1.5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5" role="tablist" aria-label="Learning stages">
            {approachStages.map((st, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStage(idx)}
                  className={`min-h-[48px] p-2.5 rounded-[var(--radius-card)] text-left transition-colors ${
                    isSelected
                      ? 'bg-cotton text-ink shadow-[var(--shadow-card)]'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  <span className={`num block text-xs ${isSelected ? 'text-accent-2 font-medium' : 'text-muted'}`}>
                    {st.stage}
                  </span>
                  <span className="text-xs font-semibold truncate block mt-0.5">
                    {st.title.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detailed Spotlight */}
          {current && (
            <div className="board-surface p-6 sm:p-9 rounded-[var(--radius-card)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-board-type">
                  <span className="num">Stage {current.stage}</span>
                  <span className="text-board-muted">{current.subtitle}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-medium text-board-type">
                  {current.title}
                </h3>

                <p className="text-base text-board-muted leading-relaxed">
                  {current.desc}
                </p>

                <div className="space-y-2.5 pt-2">
                  {current.details.map((d, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2.5 text-sm sm:text-base text-board-type">
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-diff-add-ink)] shrink-0" aria-hidden="true" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-board-rule lg:pl-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-board-rule space-y-4">
                <div className="w-12 h-12 rounded-[var(--radius-card)] bg-board-2 flex items-center justify-center text-board-type border border-board-rule">
                  {React.createElement(current.icon, { className: 'w-6 h-6', 'aria-hidden': true })}
                </div>
                <div>
                  <h4 className="text-base font-medium text-board-type">{current.title}</h4>
                  <p className="text-sm text-board-muted mt-1 leading-relaxed">
                    Embedded across all Astra Pathways academic curricula.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenAdvisorModal}
                  className="btn-board btn-card-sm w-full justify-center whitespace-nowrap"
                >
                  Discuss with an advisor
                </button>
              </div>
            </div>
          )}
        </section>

        {/* All Stages Blueprint */}
        <section className="space-y-8">
          <div className="max-w-2xl">
            <h2 className="text-ink">Comprehensive stage blueprint</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {approachStages.map((st, idx) => (
              <div
                key={idx}
                className="bg-cotton p-6 rounded-[var(--radius-card)] border border-rule flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="num text-xs font-medium text-accent-2 bg-paper-2 px-2.5 py-1 rounded-[var(--radius-input)] border border-rule">
                      Stage {st.stage}
                    </span>
                    <span className="text-xs text-muted">{st.subtitle}</span>
                  </div>

                  <h3 className="text-lg font-semibold text-ink mb-2">{st.title}</h3>
                  <p className="text-sm text-ink-2 leading-relaxed mb-4">{st.desc}</p>
                </div>

                <div className="space-y-2 pt-3 border-t border-rule text-xs text-ink-2">
                  {st.details.slice(0, 2).map((det, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent-2 shrink-0" aria-hidden="true" />
                      <span>{det}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to action */}
        <section className="pt-12 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-semibold text-ink">
              Experience our practical approach firsthand
            </h2>
            <p className="text-sm text-ink-2">
              Explore our featured programs or schedule a discussion with an advisor.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to="/programs" className="btn-ink">
              Explore programs
            </Link>
            <button type="button" onClick={onOpenAdvisorModal} className="btn-card">
              Speak with an advisor
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
