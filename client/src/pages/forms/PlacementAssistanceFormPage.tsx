import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertCircle, Shield, Copy, Check, Send } from 'lucide-react';
import { api } from '../../services/api';
import { DocumentUploadField, UploadedDocumentItem } from '../../components/common/DocumentUploadField';
import {
  OFFERED_DOMAINS,
  PROGRAM_TRACKS,
  formatTrackAndDomainSelection,
} from '../../constants/catalogOptions';

export const PlacementAssistanceFormPage: React.FC = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    student_id: '',
    program_track: PROGRAM_TRACKS[1].value,
    offered_domain: OFFERED_DOMAINS[0].label,
    best_time_to_connect: '',
    graduation_date: '',
    target_roles: '',
    work_authorization: 'US Citizen / Permanent Resident',
    location_preference: 'Remote (Any Location)',
    linkedin_url: '',
    github_url: '',
    resume_link: '',
    services_requested: {
      resume_review: true,
      portfolio_critique: true,
      mock_technical_interview: false,
      linkedin_optimization: false,
      employer_outreach_strategy: false
    },
    transparency_accepted: false,
    website_hp: ''
  });

  const [uploadedDocs, setUploadedDocs] = useState<UploadedDocumentItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const domains = OFFERED_DOMAINS.map((d) => d.label);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.transparency_accepted) {
      setErrorMessage('Please acknowledge the Educational Transparency Notice to proceed.');
      return;
    }

    setLoading(true);
    try {
      const combinedProgram = formatTrackAndDomainSelection(
        formData.program_track,
        formData.offered_domain
      );
      const res = await api.submitForm({
        form_type: 'placement_assistance',
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        program_name: combinedProgram,
        priority: 'Important',
        payload: {
          program_track: formData.program_track,
          offered_domain: formData.offered_domain,
          student_id: formData.student_id,
          graduation_date: formData.graduation_date,
          target_roles: formData.target_roles,
          work_authorization: formData.work_authorization,
          location_preference: formData.location_preference,
          linkedin_url: formData.linkedin_url,
          github_url: formData.github_url,
          resume_link: formData.resume_link,
          services_requested: formData.services_requested,
          best_time_to_connect: formData.best_time_to_connect,
          uploaded_documents: uploadedDocs,
          transparency_accepted: formData.transparency_accepted
        },
        website_hp: formData.website_hp
      });

      if (res.success) {
        setSubmittedRef(res.reference_number);
      } else {
        setErrorMessage(res.message || 'Failed to submit placement assistance application.');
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
            <h1 className="text-ink">Placement Assistance Request Form</h1>
            <p className="lead text-ink-2">
              Apply for career coaching, mock interviews, resume review, and portfolio critique.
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
                <h2 className="text-2xl font-semibold text-ink">Career support request assigned</h2>
                <p className="text-sm text-ink-2 max-w-md mx-auto">
                  Your placement assistance file has been queued for assignment with our career talent advisors. Your reference ticket ID:
                </p>
              </div>

              <div className="inline-flex items-center gap-3 py-2 px-4 border-l-2 border-accent-2 bg-paper-2/60">
                <span className="num font-medium text-base text-ink">{submittedRef}</span>
                <button type="button" onClick={copyRef} className="btn-card btn-card-sm">
                  {copied ? <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="p-4 border-l-2 border-rule-2 bg-paper-2/60 text-left text-xs sm:text-sm text-ink-2 space-y-2">
                <span className="font-semibold text-ink block">Career readiness next steps</span>
                <p>1. A career advisor will review your GitHub repositories, LinkedIn profile, and resume draft within <strong>2 business days</strong>.</p>
                <p>2. You will receive an invitation to book a 45-minute 1-on-1 strategy session and mock technical interview schedule.</p>
              </div>

              <div className="pt-4 flex flex-wrap justify-center gap-3">
                <Link to="/career-support" className="btn-card">Explore Career Support</Link>
                <Link to="/forms" className="btn-ink">Forms Hub</Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="p-4 border-l-2 border-accent-2 bg-paper-2/60 text-xs sm:text-sm text-ink-2 space-y-1.5">
                <span className="font-semibold flex items-center gap-2 text-ink">
                  <Shield className="w-4 h-4 text-accent-2" aria-hidden="true" />
                  <span>Transparency Notice (No Guaranteed Jobs)</span>
                </span>
                <p>
                  Placement assistance consists of dedicated career advisory services (resume coaching, mock technical interviews, portfolio refinement, and outreach guidance). Astra Pathways does not offer guaranteed jobs or salary promises.
                </p>
              </div>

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

              <div className="border-b border-rule pb-2">
                <h2 className="text-base font-semibold text-ink">1. Candidate Information</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pl-name" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Your full name (required)
                  </label>
                  <input
                    id="pl-name"
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                    placeholder="Sam Rivera"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="pl-email" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Registered email address (required)
                  </label>
                  <input
                    id="pl-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sam@example.com"
                    className="field-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="pl-phone" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Phone number
                  </label>
                  <input
                    id="pl-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="pl-id" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Student ID (if enrolled)
                  </label>
                  <input
                    id="pl-id"
                    type="text"
                    value={formData.student_id}
                    onChange={e => setFormData({ ...formData, student_id: e.target.value })}
                    placeholder="AST-10492"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="pl-track" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Program track (required)
                  </label>
                  <select
                    id="pl-track"
                    value={formData.program_track}
                    onChange={e => setFormData({ ...formData, program_track: e.target.value })}
                    className="field-input"
                  >
                    {PROGRAM_TRACKS.map(t => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="pl-domain" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Offered domain (required)
                </label>
                <select
                  id="pl-domain"
                  value={formData.offered_domain}
                  onChange={e => setFormData({ ...formData, offered_domain: e.target.value })}
                  className="field-input"
                >
                  {domains.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="pl-time" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Best time to connect
                </label>
                <input
                  id="pl-time"
                  type="text"
                  placeholder="12–2pm EST, morning, weekday afternoons"
                  value={formData.best_time_to_connect}
                  onChange={e => setFormData({ ...formData, best_time_to_connect: e.target.value })}
                  className="field-input"
                />
              </div>

              <div className="border-b border-rule pt-3 pb-2">
                <h2 className="text-base font-semibold text-ink">2. Target Opportunities &amp; Portfolios</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pl-roles" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Target job roles (required)
                  </label>
                  <input
                    id="pl-roles"
                    type="text"
                    required
                    value={formData.target_roles}
                    onChange={e => setFormData({ ...formData, target_roles: e.target.value })}
                    placeholder="AI Engineer, Data Analyst, Cloud DevOps"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="pl-auth" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Work authorization status (required)
                  </label>
                  <select
                    id="pl-auth"
                    value={formData.work_authorization}
                    onChange={e => setFormData({ ...formData, work_authorization: e.target.value })}
                    className="field-input"
                  >
                    <option value="US Citizen / Permanent Resident">US Citizen / Permanent Resident</option>
                    <option value="F-1 OPT / STEM OPT Eligible">F-1 OPT / STEM OPT Eligible</option>
                    <option value="H-1B / Work Authorized">H-1B / Work Authorized</option>
                    <option value="International / Remote Global Contractor">International / Remote Global Contractor</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pl-li" className="block text-xs font-medium text-ink-2 mb-1.5">
                    LinkedIn profile URL
                  </label>
                  <input
                    id="pl-li"
                    type="url"
                    value={formData.linkedin_url}
                    onChange={e => setFormData({ ...formData, linkedin_url: e.target.value })}
                    placeholder="https://linkedin.com/in/username"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="pl-gh" className="block text-xs font-medium text-ink-2 mb-1.5">
                    GitHub / portfolio website URL
                  </label>
                  <input
                    id="pl-gh"
                    type="url"
                    value={formData.github_url}
                    onChange={e => setFormData({ ...formData, github_url: e.target.value })}
                    placeholder="https://github.com/username"
                    className="field-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="pl-res" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Resume link (Google Drive / Dropbox link with viewer permission)
                </label>
                <input
                  id="pl-res"
                  type="url"
                  value={formData.resume_link}
                  onChange={e => setFormData({ ...formData, resume_link: e.target.value })}
                  placeholder="https://drive.google.com/file/d/..."
                  className="field-input"
                />
              </div>

              <div className="border-b border-rule pt-3 pb-2">
                <h2 className="text-base font-semibold text-ink">3. Services Requested</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-ink-2">
                <label className="flex items-center gap-2.5 p-3 rounded-[var(--radius-input)] border border-rule hover:bg-paper-2 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={formData.services_requested.resume_review}
                    onChange={e => setFormData({
                      ...formData,
                      services_requested: { ...formData.services_requested, resume_review: e.target.checked }
                    })}
                    className="rounded-[var(--radius-input)] accent-accent-2"
                  />
                  <span>Technical Resume Review &amp; ATS Keyword Optimization</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-[var(--radius-input)] border border-rule hover:bg-paper-2 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={formData.services_requested.portfolio_critique}
                    onChange={e => setFormData({
                      ...formData,
                      services_requested: { ...formData.services_requested, portfolio_critique: e.target.checked }
                    })}
                    className="rounded-[var(--radius-input)] accent-accent-2"
                  />
                  <span>Project Artifact &amp; GitHub Code Review</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-[var(--radius-input)] border border-rule hover:bg-paper-2 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={formData.services_requested.mock_technical_interview}
                    onChange={e => setFormData({
                      ...formData,
                      services_requested: { ...formData.services_requested, mock_technical_interview: e.target.checked }
                    })}
                    className="rounded-[var(--radius-input)] accent-accent-2"
                  />
                  <span>Mock Technical Interview (Coding / System Design)</span>
                </label>

                <label className="flex items-center gap-2.5 p-3 rounded-[var(--radius-input)] border border-rule hover:bg-paper-2 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={formData.services_requested.linkedin_optimization}
                    onChange={e => setFormData({
                      ...formData,
                      services_requested: { ...formData.services_requested, linkedin_optimization: e.target.checked }
                    })}
                    className="rounded-[var(--radius-input)] accent-accent-2"
                  />
                  <span>LinkedIn Presence &amp; Brand Optimization</span>
                </label>
              </div>

              <DocumentUploadField
                value={uploadedDocs}
                onChange={setUploadedDocs}
                label="Upload resume, cover letter, or portfolio document (optional)"
                helperText="Upload your current CV/resume, cover letter, or certificates for career review (PDF, DOC/DOCX, PNG, JPG)."
              />

              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.transparency_accepted}
                    onChange={e => setFormData({ ...formData, transparency_accepted: e.target.checked })}
                    className="mt-1 w-4 h-4 rounded-[var(--radius-input)] accent-accent-2"
                  />
                  <span className="text-xs text-ink-2 leading-relaxed">
                    I understand that placement assistance refers exclusively to career coaching, portfolio refinement, mock interviews, and application strategy. I acknowledge that Astra Pathways does not offer guaranteed jobs, salary packages, or employment assurances as outlined in Section 4 of the <Link to="/terms" target="_blank" className="text-accent-2 underline font-medium">Terms and Conditions</Link>.
                  </span>
                </label>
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
                    <span>Submit request</span>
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
