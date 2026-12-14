import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertCircle, Copy, Check, Send } from 'lucide-react';
import { api } from '../../services/api';
import { DocumentUploadField, UploadedDocumentItem } from '../../components/common/DocumentUploadField';
import {
  OFFERED_DOMAINS,
  PROGRAM_TRACKS,
  formatTrackAndDomainSelection,
} from '../../constants/catalogOptions';

export const ComplaintFormPage: React.FC = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    relationship: 'Enrolled Student',
    program_track: PROGRAM_TRACKS[0].value,
    offered_domain: OFFERED_DOMAINS[0].label,
    best_time_to_connect: '',
    complaint_category: 'Billing / Payment Dispute',
    incident_date: '',
    previous_contact: '',
    description: '',
    desired_remedy: '',
    policy_acknowledgment: false,
    website_hp: ''
  });

  const [uploadedDocs, setUploadedDocs] = useState<UploadedDocumentItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const domains = [...OFFERED_DOMAINS.map((d) => d.label), 'General Advising'];

  const categories = [
    'Billing / Payment Dispute',
    'Academic / Curriculum Quality',
    'Instructor / Mentor Conduct',
    'Platform Access & LMS Technical Issue',
    'Career Support & Placement Guidance',
    'Policy Clarification or Other Concern'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.policy_acknowledgment) {
      setErrorMessage('Please confirm that you agree to the informal dispute resolution process.');
      return;
    }

    setLoading(true);
    try {
      const combinedProgram = formatTrackAndDomainSelection(
        formData.program_track,
        formData.offered_domain
      );
      const res = await api.submitForm({
        form_type: 'complaint',
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        program_name: combinedProgram,
        priority: 'Important',
        payload: {
          program_track: formData.program_track,
          offered_domain: formData.offered_domain,
          relationship: formData.relationship,
          complaint_category: formData.complaint_category,
          incident_date: formData.incident_date,
          previous_contact: formData.previous_contact,
          description: formData.description,
          desired_remedy: formData.desired_remedy,
          best_time_to_connect: formData.best_time_to_connect,
          uploaded_documents: uploadedDocs,
          policy_acknowledgment: formData.policy_acknowledgment
        },
        website_hp: formData.website_hp
      });

      if (res.success) {
        setSubmittedRef(res.reference_number);
      } else {
        setErrorMessage(res.message || 'Failed to submit complaint.');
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
            <h1 className="text-ink">Complaint &amp; Dispute Form</h1>
            <p className="lead text-ink-2">
              Submit an academic grievance or billing dispute under Section 14.2.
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
                <h2 className="text-2xl font-semibold text-ink">Grievance form received</h2>
                <p className="text-sm text-ink-2 max-w-md mx-auto">
                  Your complaint has been forwarded to academic leadership and legal compliance. Keep your formal reference number:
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
                <span className="font-semibold text-ink block">Informal dispute SLA</span>
                <p>• <strong>Astra Pathways Assessment:</strong> We will review your submission and provide an official response within <strong>15 business days</strong>.</p>
                <p>• <strong>Good-Faith Resolution Period:</strong> We will engage with you in good faith for 30 calendar days to reach an amicable solution before any formal arbitration is invoked.</p>
              </div>

              <div className="pt-4 flex flex-wrap justify-center gap-3">
                <Link to="/forms" className="btn-card">Return to Forms Hub</Link>
                <Link to="/dispute-resolution" className="btn-ink">View Dispute Resolution Policy</Link>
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
                  <label htmlFor="cmp-name" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Your full legal name (required)
                  </label>
                  <input
                    id="cmp-name"
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                    placeholder="Jordan Smith"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="cmp-email" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Contact email address (required)
                  </label>
                  <input
                    id="cmp-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jordan@example.com"
                    className="field-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cmp-phone" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Phone number
                  </label>
                  <input
                    id="cmp-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="cmp-rel" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Relationship to Astra Pathways (required)
                  </label>
                  <select
                    id="cmp-rel"
                    value={formData.relationship}
                    onChange={e => setFormData({ ...formData, relationship: e.target.value })}
                    className="field-input"
                  >
                    <option value="Enrolled Student">Enrolled Student</option>
                    <option value="Prospective Student">Prospective Student</option>
                    <option value="Parent / Legal Guardian">Parent / Legal Guardian</option>
                    <option value="Alumni / Past Student">Alumni / Past Student</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cmp-track" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Program track involved
                  </label>
                  <select
                    id="cmp-track"
                    value={formData.program_track}
                    onChange={e => setFormData({ ...formData, program_track: e.target.value })}
                    className="field-input"
                  >
                    {PROGRAM_TRACKS.map(t => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="cmp-domain" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Offered domain involved
                  </label>
                  <select
                    id="cmp-domain"
                    value={formData.offered_domain}
                    onChange={e => setFormData({ ...formData, offered_domain: e.target.value })}
                    className="field-input"
                  >
                    {domains.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="cmp-cat" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Grievance category (required)
                </label>
                <select
                    id="cmp-cat"
                    value={formData.complaint_category}
                    onChange={e => setFormData({ ...formData, complaint_category: e.target.value })}
                    className="field-input"
                  >
                    {categories.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

              <div>
                <label htmlFor="cmp-time" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Best time to connect
                </label>
                <input
                  id="cmp-time"
                  type="text"
                  placeholder="12–2pm EST, morning, weekday afternoons"
                  value={formData.best_time_to_connect}
                  onChange={e => setFormData({ ...formData, best_time_to_connect: e.target.value })}
                  className="field-input"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cmp-date" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Approximate date of incident / concern
                  </label>
                  <input
                    id="cmp-date"
                    type="date"
                    value={formData.incident_date}
                    onChange={e => setFormData({ ...formData, incident_date: e.target.value })}
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="cmp-prev" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Staff member / mentor contacted earlier
                  </label>
                  <input
                    id="cmp-prev"
                    type="text"
                    value={formData.previous_contact}
                    onChange={e => setFormData({ ...formData, previous_contact: e.target.value })}
                    placeholder="Instructor name or None"
                    className="field-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cmp-desc" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Detailed description of dispute or grievance (required)
                </label>
                <textarea
                  id="cmp-desc"
                  rows={4}
                  required
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="State clearly what occurred, relevant dates, transactions, and facts..."
                  className="field-input min-h-[7rem] resize-y"
                />
              </div>

              <div>
                <label htmlFor="cmp-remedy" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Desired remedy or resolution requested (required)
                </label>
                <textarea
                  id="cmp-remedy"
                  rows={2}
                  required
                  value={formData.desired_remedy}
                  onChange={e => setFormData({ ...formData, desired_remedy: e.target.value })}
                  placeholder="Specify what action would resolve this matter (e.g. billing adjustment, cohort transfer)..."
                  className="field-input min-h-[5rem] resize-y"
                />
              </div>

              <DocumentUploadField
                value={uploadedDocs}
                onChange={setUploadedDocs}
                label="Upload supporting evidence or documents (optional)"
                helperText="Attach invoices, email threads, screenshots, or documentation (PDF, PNG, JPG, DOC/DOCX)."
              />

              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.policy_acknowledgment}
                    onChange={e => setFormData({ ...formData, policy_acknowledgment: e.target.checked })}
                    className="mt-1 w-4 h-4 rounded-[var(--radius-input)] accent-accent-2"
                  />
                  <span className="text-xs text-ink-2 leading-relaxed">
                    I confirm that the details provided above are true to the best of my knowledge. I agree to participate in the informal dispute resolution process in good faith for 30 calendar days as specified in Section 14.2 of the <Link to="/terms" target="_blank" className="text-accent-2 underline font-medium">Astra Pathways Terms and Conditions</Link>.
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
                    <span>Submit notice</span>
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
