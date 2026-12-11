import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertCircle, Copy, Check, Send } from 'lucide-react';
import { api } from '../../services/api';

export const InquiryFormPage: React.FC = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    program_name: 'Artificial Intelligence & Machine Learning',
    background: 'Career Switcher (Non-Tech)',
    start_timing: 'Next Available Cohort',
    preferred_contact: 'Email',
    best_time_to_connect: '',
    questions: '',
    website_hp: ''
  });

  const [loading, setLoading] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const programs = [
    'Artificial Intelligence & Machine Learning',
    'Data Science & Business Analytics',
    'Cybersecurity & Defensive Engineering',
    'Cloud Computing & DevOps Engineering',
    'Applied AI Engineer',
    "Learner's Program (6–9 Months)",
    'Skill-to-Scale Program (12–15 Months)',
    'General Educational Consultation'
  ];

  const backgrounds = [
    'Complete Beginner (No prior coding experience)',
    'Career Switcher (Non-Tech to Tech)',
    'University Student / Recent Graduate',
    'Working Professional / Engineer Upskilling',
    'Other'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      const res = await api.submitForm({
        form_type: 'inquiry',
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        program_name: formData.program_name,
        priority: 'Standard',
        payload: {
          background: formData.background,
          start_timing: formData.start_timing,
          preferred_contact: formData.preferred_contact,
          best_time_to_connect: formData.best_time_to_connect,
          questions: formData.questions
        },
        website_hp: formData.website_hp
      });

      if (res.success) {
        setSubmittedRef(res.reference_number);
      } else {
        setErrorMessage(res.message || 'Failed to submit inquiry.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyRef = () => {
    if (submittedRef) {
      navigator.clipboard.writeText(submittedRef);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      <section className="desk-surface border-b border-rule py-14 sm:py-16">
        <div className="container-shell">
          <div className="max-w-3xl space-y-4">
            <Link to="/forms" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink transition-colors no-underline">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Student Forms Hub</span>
            </Link>
            <h1 className="text-ink">Program Inquiry Form</h1>
            <p className="lead text-ink-2">
              Ask an academic advisor about prerequisites, pacing, and tuition plans.
            </p>
          </div>
        </div>
      </section>

      <div className="container-shell pt-10">
        <div className="max-w-3xl stock-surface p-6 sm:p-10">
          {submittedRef ? (
            <div className="text-center py-8 space-y-6">
              <div className="w-14 h-14 rounded-[var(--radius-card)] bg-paper-2 border border-rule text-success flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold text-ink">Inquiry received</h2>
                <p className="text-sm text-ink-2 max-w-md mx-auto">
                  An Astra Pathways admissions advisor will contact you within 24 hours via your preferred contact method.
                </p>
              </div>

              <div className="inline-flex items-center gap-3 py-2 px-4 border-l-2 border-accent-2 bg-paper-2/60">
                <span className="num font-medium text-base text-ink">{submittedRef}</span>
                <button type="button" onClick={copyRef} className="btn-card btn-card-sm">
                  {copied ? <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="pt-4 flex flex-wrap justify-center gap-3">
                <Link to="/programs" className="btn-card">Browse program catalog</Link>
                <Link to="/forms" className="btn-ink">Forms Hub</Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMessage && (
                <div className="p-3.5 rounded-[var(--radius-input)] bg-paper-2 border border-error text-xs sm:text-sm text-error flex items-start gap-2" role="alert">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <input
                type="text"
                name="website_hp"
                value={formData.website_hp}
                onChange={e => setFormData({ ...formData, website_hp: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-name" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Your full name (required)
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                    placeholder="Taylor Reed"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="inq-email" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Email address (required)
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="taylor@example.com"
                    className="field-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-phone" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Phone number
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="inq-program" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Program of interest (required)
                  </label>
                  <select
                    id="inq-program"
                    value={formData.program_name}
                    onChange={e => setFormData({ ...formData, program_name: e.target.value })}
                    className="field-input"
                  >
                    {programs.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-bg" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Current experience / background (required)
                  </label>
                  <select
                    id="inq-bg"
                    value={formData.background}
                    onChange={e => setFormData({ ...formData, background: e.target.value })}
                    className="field-input"
                  >
                    {backgrounds.map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="inq-timing" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Target start timing
                  </label>
                  <select
                    id="inq-timing"
                    value={formData.start_timing}
                    onChange={e => setFormData({ ...formData, start_timing: e.target.value })}
                    className="field-input"
                  >
                    <option value="Next Available Cohort">Next Available Cohort</option>
                    <option value="Within 30 Days">Within 30 Days</option>
                    <option value="In 2 to 3 Months">In 2 to 3 Months</option>
                    <option value="Just Exploring Options">Just Exploring Options</option>
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-ink-2 mb-2">
                  Preferred contact method
                </span>
                <div className="groove-well p-1.5 grid grid-cols-3 gap-1.5">
                  {['Email', 'Phone Call', 'WhatsApp'].map(m => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => setFormData({ ...formData, preferred_contact: m })}
                      className={`min-h-[44px] px-3 rounded-[var(--radius-card)] text-xs font-medium transition-colors ${
                        formData.preferred_contact === m
                          ? 'bg-cotton text-ink shadow-[var(--shadow-card)]'
                          : 'text-muted hover:text-ink'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="inq-time" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Best time to connect
                </label>
                <input
                  id="inq-time"
                  type="text"
                  placeholder="12–2pm EST, morning, weekday afternoons"
                  value={formData.best_time_to_connect}
                  onChange={e => setFormData({ ...formData, best_time_to_connect: e.target.value })}
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="inq-q" className="block text-xs font-medium text-ink-2 mb-1.5">
                  What questions can we answer for you?
                </label>
                <textarea
                  id="inq-q"
                  rows={4}
                  value={formData.questions}
                  onChange={e => setFormData({ ...formData, questions: e.target.value })}
                  placeholder="Ask about curriculum depth, mentorship office hours, tuition installment plans, prerequisites..."
                  className="field-input min-h-[7rem] resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="btn-ink w-full justify-center whitespace-nowrap"
              >
                {loading ? (
                  <span>Sending…</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send inquiry</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
