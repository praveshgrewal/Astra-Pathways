import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';

const ROLE_OPTIONS = [
  {
    title: 'Applied AI engineer',
    subtitle: 'AI features in products',
  },
  {
    title: 'Agentic AI developer',
    subtitle: 'Agents that use tools',
  },
  {
    title: 'RAG & AI platform',
    subtitle: 'Search, data, infrastructure',
  },
  {
    title: 'AI automation',
    subtitle: 'Business workflows',
  },
];

const EXPERIENCE_OPTIONS = [
  {
    title: 'None yet',
    subtitle: 'We start from Python basics',
  },
  {
    title: 'A little',
    subtitle: 'Courses or side projects',
  },
  {
    title: 'Working in tech',
    subtitle: 'IT, QA, support, data',
  },
  {
    title: 'Developer',
    subtitle: 'I write code at work',
  },
];

const START_OPTIONS = ['Next cohort', 'In 1–3 months'];

interface ProgramQualifyWizardProps {
  defaultDomainLabel?: string;
}

export const ProgramQualifyWizard: React.FC<ProgramQualifyWizardProps> = ({
  defaultDomainLabel = 'Agentic AI',
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedRole, setSelectedRole] = useState(ROLE_OPTIONS[1].title);
  const [selectedExperience, setSelectedExperience] = useState(EXPERIENCE_OPTIONS[0].title);
  const [selectedStart, setSelectedStart] = useState(START_OPTIONS[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [websiteHp, setWebsiteHp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim() || !email.trim()) {
      setErrorMessage('Please provide your full name and email address.');
      return;
    }

    setSubmitting(true);
    try {
      await api.submitLead({
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        program_of_interest: `${defaultDomainLabel} — Target Role: ${selectedRole}`,
        current_experience: selectedExperience,
        preferred_contact: phone.trim() ? 'Phone / Text & Email' : 'Email',
        best_time_to_connect: `Start Timeline: ${selectedStart}`,
        message: `Eligibility Check Wizard | Desired Role: ${selectedRole} | Coding Experience: ${selectedExperience} | Target Start: ${selectedStart} | Call/SMS Consent: ${consent ? 'Yes' : 'Not selected'}`,
        source: 'Program Eligibility Check (3-Step Wizard)',
        consent,
        website_hp: websiteHp,
      });
      setSubmitted(true);
    } catch (err: any) {
      setErrorMessage(err.message || 'Could not submit your eligibility check. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="stock-surface p-6 sm:p-8 max-w-xl w-full mx-auto">
      <div className="space-y-1.5 mb-5">
        <h3 className="text-2xl font-semibold text-ink tracking-tight">See if you qualify</h3>
        <p className="text-sm text-ink-2 m-0">
          Three quick questions. An admissions advisor follows up the same day.
        </p>
      </div>

      {/* 3-Step Progress Bar */}
      <div className="grid grid-cols-3 gap-2 mb-6" aria-label={`Step ${step} of 3`}>
        {[1, 2, 3].map((idx) => (
          <div
            key={idx}
            className={`h-1.5 rounded-full transition-colors ${
              idx <= step ? 'bg-accent' : 'bg-paper-2 border border-rule'
            }`}
          />
        ))}
      </div>

      {submitted ? (
        <div className="py-6 text-center space-y-4">
          <div className="w-12 h-12 rounded-[var(--radius-card)] bg-paper-2 border border-rule text-success flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h4 className="text-lg font-semibold text-ink">Eligibility assessment received</h4>
            <p className="text-sm text-ink-2 max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-ink">{fullName}</strong>. An admissions advisor will
              review your background (<span className="font-medium text-ink">{selectedRole}</span>)
              and reach out to <strong className="text-ink">{email}</strong> the same day.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/programs/agentic-ai-skill-to-scale" className="btn-ink btn-sm no-underline">
              <span>View Agentic AI syllabus</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setStep(1);
                setFullName('');
                setEmail('');
                setPhone('');
                setConsent(false);
              }}
              className="btn-card btn-card-sm"
            >
              Start another check
            </button>
          </div>
        </div>
      ) : (
        <>
          {errorMessage && (
            <div
              className="mb-4 p-3 rounded-[var(--radius-input)] bg-paper-2 border border-error text-xs text-error flex items-center gap-2"
              role="alert"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* PAGE 1 */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-ink m-0">Which role do you want?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ROLE_OPTIONS.map((opt) => {
                    const active = selectedRole === opt.title;
                    return (
                      <button
                        key={opt.title}
                        type="button"
                        onClick={() => setSelectedRole(opt.title)}
                        aria-pressed={active}
                        className={`p-3.5 rounded-[var(--radius-card)] border text-left transition-all min-h-[68px] ${
                          active
                            ? 'border-accent bg-cotton ring-2 ring-[var(--color-accent-2)]/20'
                            : 'border-rule bg-cotton hover:bg-paper-2'
                        }`}
                      >
                        <div className="text-sm font-semibold text-ink">{opt.title}</div>
                        <div className="text-xs text-ink-2 mt-0.5">{opt.subtitle}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="btn-ink w-full justify-center"
              >
                Continue
              </button>
            </div>
          )}

          {/* PAGE 2 */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-ink m-0">Your coding experience today?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EXPERIENCE_OPTIONS.map((opt) => {
                    const active = selectedExperience === opt.title;
                    return (
                      <button
                        key={opt.title}
                        type="button"
                        onClick={() => setSelectedExperience(opt.title)}
                        aria-pressed={active}
                        className={`p-3.5 rounded-[var(--radius-card)] border text-left transition-all min-h-[68px] ${
                          active
                            ? 'border-accent bg-cotton ring-2 ring-[var(--color-accent-2)]/20'
                            : 'border-rule bg-cotton hover:bg-paper-2'
                        }`}
                      >
                        <div className="text-sm font-semibold text-ink">{opt.title}</div>
                        <div className="text-xs text-ink-2 mt-0.5">{opt.subtitle}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold text-ink m-0">When could you start?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {START_OPTIONS.map((startOpt) => {
                    const active = selectedStart === startOpt;
                    return (
                      <button
                        key={startOpt}
                        type="button"
                        onClick={() => setSelectedStart(startOpt)}
                        aria-pressed={active}
                        className={`p-3.5 rounded-[var(--radius-card)] border text-left text-sm font-medium transition-all min-h-[48px] ${
                          active
                            ? 'border-accent bg-cotton ring-2 ring-[var(--color-accent-2)]/20 text-ink'
                            : 'border-rule bg-cotton hover:bg-paper-2 text-ink-2'
                        }`}
                      >
                        {startOpt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-card w-full justify-center"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="btn-ink w-full justify-center"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* PAGE 3 */}
          {step === 3 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteHp}
                  onChange={(e) => setWebsiteHp(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="qualify-name" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Full name
                </label>
                <input
                  id="qualify-name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="qualify-email" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Email
                </label>
                <input
                  id="qualify-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="qualify-phone" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Mobile phone
                </label>
                <input
                  id="qualify-phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="field-input"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-ink-2 leading-relaxed cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 rounded border-rule text-accent shrink-0"
                />
                <span>
                  I agree Astra Pathways may call and text me about this program, including by
                  automated means. Consent isn&apos;t required to enroll. Reply STOP to opt out.
                </span>
              </label>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-card w-full justify-center"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className="btn-ink w-full justify-center whitespace-nowrap"
                >
                  {submitting ? 'Checking…' : 'Check my eligibility'}
                </button>
              </div>
            </form>
          )}

          <p className="text-center text-xs text-muted mt-4 m-0">
            Free · No payment details · Takes 2 minutes
          </p>
        </>
      )}
    </div>
  );
};
