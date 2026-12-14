import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, CheckCircle2, AlertCircle, Copy, Check, Calculator, Send
} from 'lucide-react';
import { api } from '../../services/api';
import { DocumentUploadField, UploadedDocumentItem } from '../../components/common/DocumentUploadField';
import {
  OFFERED_DOMAINS,
  PROGRAM_TRACKS,
  formatTrackAndDomainSelection,
} from '../../constants/catalogOptions';

export const RefundFormPage: React.FC = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    program_track: PROGRAM_TRACKS[0].value,
    offered_domain: OFFERED_DOMAINS[0].label,
    best_time_to_connect: '',
    cohort: '',
    transaction_id: '',
    payment_method: 'Cash Payment / Full Card Payment',
    total_amount_paid: '',
    refund_amount_requested: '',
    refund_destination: 'Original Payment Card / Method',
    account_details: '',
    refund_reason: 'Cancellation within 72-Hour Full Refund Window',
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

  const refundReasons = [
    'Cancellation within 72-Hour Full Refund Window',
    'Cancellation within 24-Hour Installment Refund Window',
    'Cancellation after 72 Hours within 90 Days (Pro-Rated Calculation)',
    'Third-Party Finance Cancellation (within 5 business days)',
    'Administrative Overcharge / Duplicate Transaction Correction',
    'Special Circumstance / Approved Medical Deferral'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.policy_acknowledgment) {
      setErrorMessage('Please acknowledge the terms of the Refund Policy.');
      return;
    }

    setLoading(true);
    try {
      const combinedProgram = formatTrackAndDomainSelection(
        formData.program_track,
        formData.offered_domain
      );
      const res = await api.submitForm({
        form_type: 'refund',
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        program_name: combinedProgram,
        cohort: formData.cohort,
        priority: 'Important',
        payload: {
          program_track: formData.program_track,
          offered_domain: formData.offered_domain,
          transaction_id: formData.transaction_id,
          payment_method: formData.payment_method,
          total_amount_paid: formData.total_amount_paid,
          refund_amount_requested: formData.refund_amount_requested,
          refund_destination: formData.refund_destination,
          account_details: formData.account_details,
          refund_reason: formData.refund_reason,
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
        setErrorMessage(res.message || 'Failed to submit refund request.');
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
            <h1 className="text-ink">Tuition Refund Request Form</h1>
            <p className="lead text-ink-2">
              Submit payment verification and refund claims under our Refund Policy.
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
                <h2 className="text-2xl font-semibold text-ink">Refund request submitted</h2>
                <p className="text-sm text-ink-2 max-w-md mx-auto">
                  Your refund claim has been forwarded to finance operations. Record your tracking reference:
                </p>
              </div>

              <div className="inline-flex items-center gap-3 p-3.5 rounded-[var(--radius-card)] bg-paper-2 border border-rule">
                <span className="num font-medium text-base text-ink">{submittedRef}</span>
                <button type="button" onClick={copyRef} className="btn-card btn-card-sm">
                  {copied ? <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="p-5 rounded-[var(--radius-card)] bg-paper-2 border border-rule text-left text-xs sm:text-sm text-ink-2 space-y-2">
                <span className="font-semibold text-ink block">Processing timeline &amp; remittance notice</span>
                <p>• <strong>Acknowledgment:</strong> Sent within 1 business day.</p>
                <p>• <strong>Audit &amp; Calculation:</strong> Verified against cohort start date using our weekly pro-rated formula within 3 business days.</p>
                <p>• <strong>Disbursement:</strong> Approved student funds are released to your original payment method within <strong>7-10 business days</strong>.</p>
                <p>• <strong>Third-Party Financed Enrollments (Section 4.2):</strong> Approved refunds on financed enrollments are remitted directly to your Finance Partner (not to the student) within <strong>7-10 business days</strong> to reduce or cancel your loan balance.</p>
              </div>

              <div className="pt-4 flex flex-wrap justify-center gap-3">
                <Link to="/forms" className="btn-card">Return to Forms Hub</Link>
                <Link to="/refunds" className="btn-ink">Review Refund Policy</Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="p-5 rounded-[var(--radius-card)] bg-paper-2 border border-rule text-xs text-ink-2 space-y-2.5">
                <span className="font-semibold flex items-center gap-2 text-ink text-sm">
                  <Calculator className="w-4 h-4 text-accent-2" aria-hidden="true" />
                  <span>Refund Calculation Reference &amp; Policy Guidelines</span>
                </span>
                <div className="p-2.5 rounded-[var(--radius-input)] bg-cotton border border-rule font-mono text-xs text-ink num">
                  Refund Amount = Total Paid − 10% Administrative Fee − (Months Elapsed × Dynamic Monthly Rate)
                </div>
                <div className="space-y-1.5 leading-relaxed">
                  <p>• <strong>Dynamic Monthly Rate:</strong> <code className="font-mono break-words">Total Program Tuition ÷ Program Duration in Months</code> (e.g. $500/month for 6-month tracks, $1,000/month for 3-month tracks).</p>
                  <p>• <strong>Definition of Months Elapsed:</strong> Elapsed time is measured on a weekly quarter-month basis (Days 1-7 = 0.25 mo, Days 8-14 = 0.50 mo, Days 15-21 = 0.75 mo, Days 22-30 = 1.0 mo; e.g., Day 1 of Month 2 counts as 1.25 months elapsed, not 2 full months).</p>
                  <p>• <strong>Third-Party Financing (Section 4.1 &amp; 4.2):</strong> Pre-start cancellation within 4 business days of signing loan agreement or up until first day of class (whichever is longer), or within 5 business days of enrollment confirmation. Approved refunds on financed enrollments are remitted directly to the Finance Partner within 7-10 business days to reduce or cancel your loan balance.</p>
                  <p>• <strong>Refund Windows:</strong> 100% full refund within 72 hours of initial enrollment (or 24 hours for In-House installment plans). No refund after 90 calendar days.</p>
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
                  <label htmlFor="ref-name" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Student full legal name (required)
                  </label>
                  <input
                    id="ref-name"
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="ref-email" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Registered email address (required)
                  </label>
                  <input
                    id="ref-email"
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
                  <label htmlFor="ref-phone" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Phone number
                  </label>
                  <input
                    id="ref-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="ref-track" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Program track enrolled in (required)
                  </label>
                  <select
                    id="ref-track"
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
                  <label htmlFor="ref-domain" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Offered domain (required)
                  </label>
                  <select
                    id="ref-domain"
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
                  <label htmlFor="ref-time" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Best time to connect
                  </label>
                  <input
                    id="ref-time"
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
                  <label htmlFor="ref-tx" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Transaction ID / invoice reference (required)
                  </label>
                  <input
                    id="ref-tx"
                    type="text"
                    required
                    value={formData.transaction_id}
                    onChange={e => setFormData({ ...formData, transaction_id: e.target.value })}
                    placeholder="INV-2026-8941"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="ref-cohort" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Cohort / batch ID
                  </label>
                  <input
                    id="ref-cohort"
                    type="text"
                    value={formData.cohort}
                    onChange={e => setFormData({ ...formData, cohort: e.target.value })}
                    placeholder="October 2026 Cohort"
                    className="field-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ref-paid" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Total amount paid to date in USD (required)
                  </label>
                  <input
                    id="ref-paid"
                    type="number"
                    step="any"
                    required
                    value={formData.total_amount_paid}
                    onChange={e => setFormData({ ...formData, total_amount_paid: e.target.value })}
                    placeholder="1500.00"
                    className="field-input num"
                  />
                </div>

                <div>
                  <label htmlFor="ref-req" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Refund amount requested in USD (required)
                  </label>
                  <input
                    id="ref-req"
                    type="number"
                    step="any"
                    required
                    value={formData.refund_amount_requested}
                    onChange={e => setFormData({ ...formData, refund_amount_requested: e.target.value })}
                    placeholder="1500.00"
                    className="field-input num"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ref-method" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Payment method used (required)
                  </label>
                  <select
                    id="ref-method"
                    value={formData.payment_method}
                    onChange={e => setFormData({ ...formData, payment_method: e.target.value })}
                    className="field-input"
                  >
                    <option value="Cash Payment / Full Card Payment">Cash Payment / Full Card Payment</option>
                    <option value="In-House Installment Payment Plan">In-House Installment Payment Plan</option>
                    <option value="Third-Party Finance Partner">Third-Party Finance Partner</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ref-dest" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Refund destination (required)
                  </label>
                  <select
                    id="ref-dest"
                    value={formData.refund_destination}
                    onChange={e => setFormData({ ...formData, refund_destination: e.target.value })}
                    className="field-input"
                  >
                    <option value="Original Payment Card / Method">Original Payment Card / Method</option>
                    <option value="Bank Wire / ACH Direct Deposit">Bank Wire / ACH Direct Deposit</option>
                    <option value="Tuition Credit for Future Cohort">Tuition Credit for Future Cohort</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="ref-reason" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Reason for refund request (required)
                </label>
                <select
                  id="ref-reason"
                  value={formData.refund_reason}
                  onChange={e => setFormData({ ...formData, refund_reason: e.target.value })}
                  className="field-input"
                >
                  {refundReasons.map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="ref-details" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Detailed explanation / account details (if ACH requested)
                </label>
                <textarea
                  id="ref-details"
                  rows={3}
                  value={formData.reason_details}
                  onChange={e => setFormData({ ...formData, reason_details: e.target.value })}
                  placeholder="Provide any additional explanation, date of cancellation, or bank wire coordinates if applicable..."
                  className="field-input min-h-[6rem] resize-y"
                />
              </div>

              <DocumentUploadField
                value={uploadedDocs}
                onChange={setUploadedDocs}
                label="Upload payment receipts / supporting documents (optional)"
                helperText="Attach tuition receipts, transaction screenshots, or cancellation notices (PDF, PNG, JPG, DOC/DOCX)."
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
                    I verify that the amounts and dates entered above are accurate. I have read and agree to the <Link to="/refunds" target="_blank" className="text-accent-2 underline font-medium">Astra Pathways Refund and Cancellation Policy</Link>, including the 72-hour full refund rule, the dynamic monthly pro-rated calculation (Total Tuition ÷ Program Duration in Months, with weekly fractional pro-ration), 10% administrative fee for cancellations after 72 hours, and Third-Party Finance terms (Section 4.1 &amp; 4.2).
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
                    <span>Submit refund</span>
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
