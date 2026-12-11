import React from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, Compass, FileText, UserCheck, Video,
  Target, Award, CheckCircle2, MessageSquare, Briefcase
} from 'lucide-react';

interface CareerSupportPageProps {
  onOpenAdvisorModal: () => void;
}

export const CareerSupportPage: React.FC<CareerSupportPageProps> = ({ onOpenAdvisorModal }) => {
  const supportServices = [
    {
      title: 'Technical resume development',
      desc: 'Work with talent specialists to translate milestone projects, code contributions, and architectural problem-solving into ATS-compliant technical resumes.',
      icon: FileText,
    },
    {
      title: 'LinkedIn & GitHub profile guidance',
      desc: 'Ensure repositories feature clear READMEs, live deployment links, clean commits, and concise architectural diagrams.',
      icon: UserCheck,
    },
    {
      title: 'Mock technical interviews',
      desc: 'Simulate realistic coding interviews, whiteboard system design problems, and live debugging scenarios under timed constraints.',
      icon: Video,
    },
    {
      title: 'Behavioral & leadership prep',
      desc: 'Use the STAR structure to communicate past projects, team collaboration, and engineering trade-offs with clarity.',
      icon: Briefcase,
    },
    {
      title: 'Portfolio & code reviews',
      desc: 'Receive thorough critique on capstone projects before presenting to hiring teams, addressing code smells and security flaws.',
      icon: Target,
    },
    {
      title: 'Strategic job-search guidance',
      desc: 'Develop an organized search plan: evaluating suitable openings, identifying hiring trends, tailoring applications, and managing follow-ups.',
      icon: Compass,
    },
    {
      title: 'Career-readiness workshops',
      desc: 'Participate in workshops covering tech market dynamics, modern engineering interview loops, and offer evaluation principles.',
      icon: Award,
    },
    {
      title: 'Placement assistance',
      desc: 'Our career specialists provide guided support in identifying and preparing for appropriate industry roles tailored to your skillset.',
      icon: Shield,
    }
  ];

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      {/* Header Banner */}
      <section className="desk-surface border-b border-rule py-14 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-ink">
              Career support &amp; placement assistance
            </h1>
            <p className="lead text-ink-2">
              Dedicated guidance for portfolio presentation, mock interviews, and job-search execution.
            </p>
          </div>
        </div>
      </section>

      <div className="container-shell pt-16 space-y-20">
        {/* Educational Disclosure Card */}
        <section className="board-surface p-7 sm:p-10 rounded-[var(--radius-stock)] max-w-4xl">
          <div className="flex items-start gap-4">
            <Shield className="w-6 h-6 text-board-type shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-medium text-board-type">
                Our transparent career support philosophy
              </h2>
              <p className="text-base leading-relaxed text-board-type">
                “We support learners in preparing for career opportunities through structured guidance, interview preparation, resume support, and placement assistance. Employment outcomes depend on individual skills, preparation, eligibility, and employer requirements.”
              </p>
              <ul className="pt-3 border-t border-board-rule text-sm text-board-muted space-y-1.5 list-none p-0 m-0">
                <li>Astra Pathways does not promise, advertise, or guarantee job placements, interviews, or salaries.</li>
                <li>Our focus is delivering authentic education and dedicated preparatory career support.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 8 Support Services */}
        <section className="space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-ink">How we help you prepare</h2>
            <p className="lead text-ink-2">
              Structured career services integrated directly into your learning pathway.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {supportServices.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <div key={idx} className="pt-5 border-t border-rule space-y-2">
                  <div className="flex items-center gap-2.5 text-ink">
                    <Icon className="w-4 h-4 text-accent-2 shrink-0" aria-hidden="true" />
                    <h3 className="text-base font-semibold">{srv.title}</h3>
                  </div>
                  <p className="text-sm text-ink-2 leading-relaxed">{srv.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interview Simulation Breakdown */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-10 border-t border-rule">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
              Master coding &amp; systems design interviews
            </h2>
            <p className="text-sm sm:text-base text-ink-2 leading-relaxed">
              Technical interviews evaluate both problem-solving ability and verbal communication. Our mock interviews simulate real evaluation settings:
            </p>

            <div className="space-y-3 pt-2 text-sm text-ink-2">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-accent-2 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Live coding challenges with time complexity (Big-O) analysis.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-accent-2 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Architecture whiteboard sessions defending scalability and consistency trade-offs.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                <span>Detailed rubric scoring with specific recommendations for improvement.</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenAdvisorModal}
                className="btn-ink"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Ask about career support</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 board-surface p-6 sm:p-8 rounded-[var(--radius-stock)] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-board-rule">
              <span className="text-xs font-medium text-board-muted">Mock assessment framework</span>
              <span className="text-xs text-board-type font-medium">Qualitative rubric</span>
            </div>

            <div className="divide-y divide-board-rule text-sm">
              <div className="py-3.5 first:pt-1">
                <div className="flex justify-between font-medium mb-1 text-board-type">
                  <span>Algorithmic problem decomposition</span>
                  <span className="num text-board-muted">Step 01</span>
                </div>
                <p className="text-base text-board-muted">Explaining constraints, edge cases, and time/space trade-offs clearly before coding.</p>
              </div>

              <div className="py-3.5">
                <div className="flex justify-between font-medium mb-1 text-board-type">
                  <span>Code cleanliness &amp; edge handling</span>
                  <span className="num text-board-muted">Step 02</span>
                </div>
                <p className="text-base text-board-muted">Validating null inputs, enforcing explicit schemas, and organizing testable helpers.</p>
              </div>

              <div className="py-3.5 last:pb-1">
                <div className="flex justify-between font-medium mb-1 text-board-type">
                  <span>System architecture justification</span>
                  <span className="num text-board-muted">Step 03</span>
                </div>
                <p className="text-base text-board-muted">Articulating database schema indexing, caching boundaries, and failure recovery paths.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="pt-12 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-semibold text-ink">
              Ready to explore your career pathway?
            </h2>
            <p className="text-sm text-ink-2">
              Speak with an academic advisor today to discuss program curricula and support options.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to="/programs" className="btn-ink">
              Explore programs
            </Link>
            <button type="button" onClick={onOpenAdvisorModal} className="btn-card">
              Talk to an advisor
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
