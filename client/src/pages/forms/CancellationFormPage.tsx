import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, CheckCircle2, AlertCircle, Shield, Copy, Check, Send
} from 'lucide-react';
import { api } from '../../services/api';
import { DocumentUploadField, UploadedDocumentItem } from '../../components/common/DocumentUploadField';
import {
  OFFERED_DOMAINS,
  PROGRAM_TRACKS,
  formatTrackAndDomainSelection,
} from '../../constants/catalogOptions';

export const CancellationFormPage: React.FC = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    program_track: PROGRAM_TRACKS[0].value,
    offered_domain: OFFERED_DOMAINS[0].label,
    best_time_to_connect: '',
    cohort: '',
    enrollment_date: '',
    payment_method: 'Cash Payment / Full Card Payment',
    cancellation_reason: 'Schedule conflict / Time constraints',
    reason_details: '',
    policy_acknowledgment: false,
    website_hp: ''
  });

  const [uploadedDocs, setUploadedDocs] = useState<UploadedDocumentItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const domains = [...OFFERED_DOMAINS.map((d) => d.label), 'General Advising'];

  const reasons = [
    'Schedule conflict / Time constraints',
    'Personal / Family health emergency',
    'Financial hardship',
    'Curriculum / Technical mismatch',
    'Enrolled in university or employer training',
    'Other personal circumstance'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.policy_acknowledgment) {
      setErrorMessage('Please acknowledge that you have reviewed the Refund and Cancellation Policy.');
      return;
    }

    setLoading(true);
    try {
      const combinedProgram = formatTrackAndDomainSelection(
        formData.program_track,
        formData.offered_domain
      );
      const res = await api.submitForm({
        form_type: 'cancellation',
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        program_name: combinedProgram,
        cohort: formData.cohort,
        priority: 'Important',
        payload: {
          program_track: formData.program_track,
          offered_domain: formData.offered_domain,
          enrollment_date: formData.enrollment_date,
          payment_method: formData.payment_method,
          cancellation_reason: formData.cancellation_reason,
          reason_details: formData.reason_details,
          best_time_to_connect: formData.best_time_to_connect,
          uploaded_documents: uploadedDocs,
          policy_acknowledgment: formData.policy_acknowledgment
        },
        website_hp: formData.website_hp
      });

      if (res.success) {
        setSubmittedRef(res.reference_number);
      } else {
        setErrorMessage(res.message || 'Failed to submit cancellation request.');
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
            <h1 className="text-ink">Program Cancellation Form</h1>
            <p className="lead text-ink-2">
              Withdraw from a cohort seat, pause billing, or cancel enrollment.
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
                <h2 className="text-2xl font-semibold text-ink">Cancellation request submitted</h2>
                <p className="text-sm text-ink-2 max-w-md mx-auto">
                  Your request has been logged and assigned to academic operations. Keep your reference number for tracking inquiries:
                </p>
              </div>

              <div className="inline-flex items-center gap-3 py-2 px-4 border-l-2 border-accent-2 bg-paper-2/60">
                <span className="num font-medium text-base text-ink">{submittedRef}</span>
                <button
                  type="button"
                  onClick={copyRef}
                  className="btn-card btn-card-sm"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="p-4 border-l-2 border-rule-2 bg-paper-2/60 text-left text-xs sm:text-sm text-ink-2 space-y-2">
                <span className="font-semibold text-ink block">Next steps &amp; refund processing</span>
                <p>
                  1. Academic operations will review your elapsed cohort timeline against our dynamic monthly pro-ration standard (Days 1–7 = 0.25 mo, Days 8–14 = 0.50 mo, etc.) and confirm eligibility within <strong>1 business day</strong>.
                </p>
                <p>
                  2. If you are eligible for financial reimbursement under Section 2 or 3 of our <Link to="/refunds" className="text-accent-2 underline font-medium">Refund Policy</Link>, you may also submit the <Link to="/forms/refund" className="text-accent-2 underline font-medium">Refund Request Form</Link> to provide payment disbursement details.
                </p>
                <p>
                  3. If you used a Third-Party Finance Partner, approved refunds/adjustments are remitted directly to your Finance Partner within <strong>7-10 business days</strong> to reduce or cancel your loan balance (Section 4.2).
                </p>
              </div>

              <div className="pt-4 flex flex-wrap justify-center gap-3">
                <Link to="/forms" className="btn-card">
                  Return to Forms Hub
                </Link>
                <Link to="/forms/refund" className="btn-ink">
                  Submit accompanying refund form
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="p-4 border-l-2 border-accent-2 bg-paper-2/60 text-xs text-ink-2 space-y-2.5">
                <span className="font-semibold text-ink flex items-center gap-2 text-sm">
                  <Shield className="w-4 h-4 text-accent-2" aria-hidden="true" />
                  <span>Policy Snapshot: Cancellation &amp; Refund Rules</span>
                </span>
                <div className="space-y-1.5 leading-relaxed">
                  <p>
                    • <strong>Cash / Upfront Payment:</strong> 100% full refund within <strong>72 hours</strong> of enrollment. Between 72 hours and 90 calendar days: refund issued minus a 10% administrative fee and dynamic monthly pro-rated charge: <code className="font-mono break-words">Refund = Total Paid − 10% Fee − (Months Elapsed × [Total Tuition ÷ Program Months])</code>. No refund after 90 days.
                  </p>
                  <p>
                    • <strong>Definition of Months Elapsed:</strong> Calculated on a 30-day cycle with weekly quarter-month pro-ration (Days 1–7 = 0.25 mo, Days 8–14 = 0.50 mo, Days 15–21 = 0.75 mo, Days 22–30 = 1.0 mo; e.g., Day 1 of Month 2 counts as 1.25 months elapsed, not 2 full months).
                  </p>
                  <p>
                    • <strong>In-House Installment Plan:</strong> Full refund within <strong>24 hours</strong> of enrollment. After 24 hours, payments are non-refundable and future installments are cancelled only upon covering the dynamic pro-rated service charge and 10% fee.
                  </p>
                  <p>
                    • <strong>Third-Party Financing (4.1):</strong> Pre-start &amp; rescission cancellation permitted risk-free within 4 business days of signing loan agreement or up until first day of class (whichever is longer), or within 5 business days of enrollment confirmation.
                  </p>
                  <p>
                    • <strong>Financing Refund Remittance (4.2 &amp; 4.3):</strong> For cancellations after 5 business days (up to 90 days), any approved refund is remitted directly by Madyan Holdings to the Finance Partner (not to the student) within 7–10 business days to reduce or cancel loan balance. No refund or loan adjustment from Madyan Holdings after 90 days.
                  </p>
                </div>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="can-name" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Student full legal name (required)
                  </label>
                  <input
                    id="can-name"
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="can-email" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Registered email address (required)
                  </label>
                  <input
                    id="can-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="field-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="can-phone" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Phone number
                  </label>
                  <input
                    id="can-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="can-track" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Program track enrolled in (required)
                  </label>
                  <select
                    id="can-track"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="can-domain" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Offered domain (required)
                  </label>
                  <select
                    id="can-domain"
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
                  <label htmlFor="can-time" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Best time to connect
                  </label>
                  <input
                    id="can-time"
                    type="text"
                    placeholder="12–2pm EST, morning, weekday afternoons"
                    value={formData.best_time_to_connect}
                    onChange={e => setFormData({ ...formData, best_time_to_connect: e.target.value })}
                    className="field-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="can-cohort" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Cohort / batch ID or start month
                  </label>
                  <input
                    id="can-cohort"
                    type="text"
                    value={formData.cohort}
                    onChange={e => setFormData({ ...formData, cohort: e.target.value })}
                    placeholder="Cohort 2026-B / October 2026"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="can-date" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Enrollment date
                  </label>
                  <input
                    id="can-date"
                    type="date"
                    value={formData.enrollment_date}
                    onChange={e => setFormData({ ...formData, enrollment_date: e.target.value })}
                    className="field-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="can-payment" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Payment method selected at enrollment (required)
                </label>
                <select
                  id="can-payment"
                  value={formData.payment_method}
                  onChange={e => setFormData({ ...formData, payment_method: e.target.value })}
                  className="field-input"
                >
                  <option value="Cash Payment / Full Card Payment">Cash Payment / Full Card Payment</option>
                  <option value="In-House Installment Payment Plan">In-House Installment Payment Plan</option>
                  <option value="Third-Party Finance Partner">Third-Party Finance Partner</option>
                  <option value="Employer / Sponsored Voucher">Employer / Sponsored Voucher</option>
                </select>
              </div>

              <div>
                <label htmlFor="can-reason" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Primary reason for cancellation (required)
                </label>
                <select
                  id="can-reason"
                  value={formData.cancellation_reason}
                  onChange={e => setFormData({ ...formData, cancellation_reason: e.target.value })}
                  className="field-input"
                >
                  {reasons.map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="can-details" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Additional context or feedback
                </label>
                <textarea
                  id="can-details"
                  rows={3}
                  value={formData.reason_details}
                  onChange={e => setFormData({ ...formData, reason_details: e.target.value })}
                  placeholder="Provide any relevant details or context regarding your withdrawal request..."
                  className="field-input min-h-[6rem] resize-y"
                />
              </div>

              <DocumentUploadField
                value={uploadedDocs}
                onChange={setUploadedDocs}
                label="Upload supporting documents (optional)"
                helperText="Attach enrollment confirmation, medical notes, or correspondence (PDF, PNG, JPG, DOC/DOCX)."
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
                    I confirm that I am requesting formal cancellation of my program enrollment. I have read and agree to the terms set forth in the <Link to="/refunds" target="_blank" className="text-accent-2 underline font-medium">Astra Pathways Refund and Cancellation Policy</Link>, including the applicable full-refund window, the dynamic pro-rated cancellation formula (Total Tuition ÷ Program Duration in Months, with weekly fractional pro-ration), and Third-Party Finance rules (Section 4.1 &amp; 4.2).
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
