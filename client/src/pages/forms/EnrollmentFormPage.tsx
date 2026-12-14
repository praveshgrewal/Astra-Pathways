import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertCircle, Copy, Check, Send } from 'lucide-react';
import { api } from '../../services/api';
import { DocumentUploadField, UploadedDocumentItem } from '../../components/common/DocumentUploadField';
import { OFFERED_DOMAINS, PROGRAM_TRACKS } from '../../constants/catalogOptions';

export const EnrollmentFormPage: React.FC = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    best_time_to_connect: '',
    dob: '',
    address: '',
    city: '',
    state: '',
    country: 'United States',
    postal_code: '',
    program_name: OFFERED_DOMAINS[0].label,
    program_track: PROGRAM_TRACKS[0].value,
    cohort: 'Next Upcoming Cohort',
    education_level: "Bachelor's Degree",
    payment_method: 'In-House Installment Payment Plan',
    emergency_contact: '',
    emergency_phone: '',
    terms_accepted: false,
    arbitration_accepted: false,
    refund_accepted: false,
    recurring_billing_accepted: false,
    website_hp: ''
  });

  const [uploadedDocs, setUploadedDocs] = useState<UploadedDocumentItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const domains = [...OFFERED_DOMAINS.map((d) => d.label), 'General Technology Advising'];

  const programTracks = PROGRAM_TRACKS.map((t) => ({
    value: t.value,
    label: t.label,
  }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.terms_accepted || !formData.arbitration_accepted || !formData.refund_accepted || !formData.recurring_billing_accepted) {
      setErrorMessage('Please accept all required legal disclosures and payment authorizations to proceed with enrollment.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.submitForm({
        form_type: 'enrollment',
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        program_name: `${formData.program_name} [${formData.program_track}]`,
        cohort: formData.cohort,
        priority: 'Important',
        payload: {
          program_track: formData.program_track,
          base_program: formData.program_name,
          dob: formData.dob,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          country: formData.country,
          postal_code: formData.postal_code,
          best_time_to_connect: formData.best_time_to_connect,
          education_level: formData.education_level,
          payment_method: formData.payment_method,
          emergency_contact: formData.emergency_contact,
          emergency_phone: formData.emergency_phone,
          uploaded_documents: uploadedDocs,
          terms_accepted: formData.terms_accepted,
          arbitration_accepted: formData.arbitration_accepted,
          refund_accepted: formData.refund_accepted,
          recurring_billing_accepted: formData.recurring_billing_accepted
        },
        website_hp: formData.website_hp
      });

      if (res.success) {
        setSubmittedRef(res.reference_number);
      } else {
        setErrorMessage(res.message || 'Failed to submit enrollment application.');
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
      <section className="board-surface py-14 sm:py-16">
        <div className="container-shell">
          <div className="max-w-3xl space-y-4">
            <Link to="/forms" className="inline-flex items-center gap-2 text-sm font-medium text-board-muted hover:text-board-type transition-colors no-underline">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Student Forms Hub</span>
            </Link>
            <h1 className="text-board-type">Student Enrollment Form</h1>
            <p className="lead text-board-muted">
              Register for your technical program track and cohort onboarding.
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
                <h2 className="text-2xl font-semibold text-ink">Thank you for your payment!</h2>
                <p className="text-sm text-ink-2 max-w-md mx-auto">
                  Your enrollment application is complete. A receipt has been sent to your email. Please note that this transaction will appear on your financial statements under the name <strong>Madyan Holdings (operating as Astra Pathways)</strong>.
                </p>
              </div>

              <div className="inline-flex items-center gap-3 py-2 px-4 border-l-2 border-accent-2 bg-paper-2/60">
                <span className="num font-medium text-base text-ink">{submittedRef}</span>
                <button type="button" onClick={copyRef} className="btn-card btn-card-sm">
                  {copied ? <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="p-4 rounded-[var(--radius-input)] bg-paper-2 border border-rule text-xs text-ink-2 text-center max-w-md mx-auto leading-relaxed">
                This invoice/receipt is issued by Madyan Holdings, the registered operating company of Astra Pathways. For billing inquiries, support, or cancellation requests under our pro-rated policy, contact <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline font-medium">info@madyanholdings.com</a>.
              </div>

              <div className="p-4 border-l-2 border-rule-2 bg-paper-2/60 text-left text-xs sm:text-sm text-ink-2 space-y-2">
                <span className="font-semibold text-ink block">Admissions verification</span>
                <p>1. Our registrar will verify your cohort prerequisites and seat availability within <strong>24 business hours</strong>.</p>
                <p>2. An official Welcome Email containing your Student Portal login credentials and syllabus onboarding will be sent to your registered address.</p>
              </div>

              <div className="pt-4 flex flex-wrap justify-center gap-3">
                <Link to="/student/login" className="btn-ink">Go to Student Portal</Link>
                <Link to="/forms" className="btn-card">Return to Forms Hub</Link>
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

              <div className="border-b border-rule pb-2">
                <h2 className="text-base font-semibold text-ink">1. Student Information</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enr-name" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Full legal name (required)
                  </label>
                  <input
                    id="enr-name"
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                    placeholder="Jordan Blake"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="enr-email" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Email address (required)
                  </label>
                  <input
                    id="enr-email"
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
                  <label htmlFor="enr-phone" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Phone number (required)
                  </label>
                  <input
                    id="enr-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="enr-dob" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Date of birth (18+, required)
                  </label>
                  <input
                    id="enr-dob"
                    type="date"
                    required
                    value={formData.dob}
                    onChange={e => setFormData({ ...formData, dob: e.target.value })}
                    className="field-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enr-time" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Best time to connect
                </label>
                <input
                  id="enr-time"
                  type="text"
                  placeholder="12–2pm EST, morning, weekday afternoons"
                  value={formData.best_time_to_connect}
                  onChange={e => setFormData({ ...formData, best_time_to_connect: e.target.value })}
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="enr-addr" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Mailing street address (required)
                </label>
                <input
                  id="enr-addr"
                  type="text"
                  required
                  value={formData.address}
                  onChange={e => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Street address or P.O. Box"
                  className="field-input"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label htmlFor="enr-city" className="block text-xs font-medium text-ink-2 mb-1">City (required)</label>
                  <input
                    id="enr-city"
                    type="text"
                    required
                    value={formData.city}
                    onChange={e => setFormData({ ...formData, city: e.target.value })}
                    placeholder="City"
                    className="field-input"
                  />
                </div>
                <div>
                  <label htmlFor="enr-state" className="block text-xs font-medium text-ink-2 mb-1">State / Prov (required)</label>
                  <input
                    id="enr-state"
                    type="text"
                    required
                    value={formData.state}
                    onChange={e => setFormData({ ...formData, state: e.target.value })}
                    placeholder="State"
                    className="field-input"
                  />
                </div>
                <div>
                  <label htmlFor="enr-country" className="block text-xs font-medium text-ink-2 mb-1">Country (required)</label>
                  <input
                    id="enr-country"
                    type="text"
                    required
                    value={formData.country}
                    onChange={e => setFormData({ ...formData, country: e.target.value })}
                    placeholder="Country"
                    className="field-input"
                  />
                </div>
                <div>
                  <label htmlFor="enr-zip" className="block text-xs font-medium text-ink-2 mb-1">Zip / Postal (required)</label>
                  <input
                    id="enr-zip"
                    type="text"
                    required
                    value={formData.postal_code}
                    onChange={e => setFormData({ ...formData, postal_code: e.target.value })}
                    placeholder="Zip"
                    className="field-input"
                  />
                </div>
              </div>

              <div className="border-b border-rule pt-4 pb-2">
                <h2 className="text-base font-semibold text-ink">2. Academic &amp; Payment Selection</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="enr-track" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Program track (required)
                  </label>
                  <select
                    id="enr-track"
                    value={formData.program_track}
                    onChange={e => setFormData({ ...formData, program_track: e.target.value })}
                    className="field-input"
                  >
                    {programTracks.map(t => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enr-program" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Offered domain (required)
                  </label>
                  <select
                    id="enr-program"
                    value={formData.program_name}
                    onChange={e => setFormData({ ...formData, program_name: e.target.value })}
                    className="field-input"
                  >
                    {domains.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enr-cohort" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Preferred cohort term (required)
                  </label>
                  <select
                    id="enr-cohort"
                    value={formData.cohort}
                    onChange={e => setFormData({ ...formData, cohort: e.target.value })}
                    className="field-input"
                  >
                    <option value="Next Upcoming Cohort">Next Upcoming Cohort</option>
                    <option value="November 2026 Cohort">November 2026 Cohort</option>
                    <option value="December 2026 Cohort">December 2026 Cohort</option>
                    <option value="Q1 2027 Cohort">Q1 2027 Cohort</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enr-edu" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Highest education completed (required)
                  </label>
                  <select
                    id="enr-edu"
                    value={formData.education_level}
                    onChange={e => setFormData({ ...formData, education_level: e.target.value })}
                    className="field-input"
                  >
                    <option value="High School Diploma / GED">High School Diploma / GED</option>
                    <option value="Some College / Associate Degree">Some College / Associate Degree</option>
                    <option value="Bachelor's Degree">Bachelor’s Degree</option>
                    <option value="Master's / Advanced Degree">Master’s / Advanced Degree</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="enr-pay" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Tuition payment method (required)
                  </label>
                  <select
                    id="enr-pay"
                    value={formData.payment_method}
                    onChange={e => setFormData({ ...formData, payment_method: e.target.value })}
                    className="field-input"
                  >
                    <option value="Cash Payment / Full Card Payment">Cash Payment / Full Card Payment (72-hr refund window)</option>
                    <option value="In-House Installment Payment Plan">In-House Installment Payment Plan (No Interest)</option>
                    <option value="Third-Party Finance Partner">Third-Party Finance Partner</option>
                  </select>
                </div>
              </div>

              <div className="p-4 rounded-[var(--radius-input)] bg-paper-2 border border-rule text-xs text-ink-2 space-y-1">
                <span className="font-semibold block text-ink">Payment Processing Notice</span>
                <p>
                  Payments are securely processed by our parent entity, Madyan Holdings, a registered Wyoming LLC. Your credit card or bank statement will display the charge as <strong>MADYAN ASTRA PATHWAY.*</strong>
                </p>
              </div>

              <div className="border-b border-rule pt-4 pb-2">
                <h2 className="text-base font-semibold text-ink">3. Mandatory Disclosures &amp; Consents</h2>
              </div>

              <div className="space-y-3 pt-1">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.terms_accepted}
                    onChange={e => setFormData({ ...formData, terms_accepted: e.target.checked })}
                    className="mt-1 w-4 h-4 rounded-[var(--radius-input)] accent-accent-2"
                  />
                  <span className="text-xs text-ink-2 leading-relaxed">
                    I have read and agree to the <Link to="/terms" target="_blank" className="text-accent-2 underline font-medium">Terms and Conditions</Link>, including student responsibilities, the educational transparency notice, and the explicit policy that employment, placement, or career outcomes are not guaranteed.
                  </span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.arbitration_accepted}
                    onChange={e => setFormData({ ...formData, arbitration_accepted: e.target.checked })}
                    className="mt-1 w-4 h-4 rounded-[var(--radius-input)] accent-accent-2"
                  />
                  <span className="text-xs text-ink-2 leading-relaxed">
                    I have read and accept the <Link to="/dispute-resolution" target="_blank" className="text-accent-2 underline font-medium">Dispute Resolution and Arbitration Provision</Link> (including individual claims only, class-action waiver, and the 30-day opt-out right).
                  </span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.refund_accepted}
                    onChange={e => setFormData({ ...formData, refund_accepted: e.target.checked })}
                    className="mt-1 w-4 h-4 rounded-[var(--radius-input)] accent-accent-2"
                  />
                  <span className="text-xs text-ink-2 leading-relaxed">
                    I have read and accept the <Link to="/refunds" target="_blank" className="text-accent-2 underline font-medium">Refund and Cancellation Policy</Link>, including the applicable full-refund window, late fee terms, and the dynamic pro-rated cancellation formula (Total Tuition ÷ Program Duration in Months, with weekly fractional pro-ration).
                  </span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.recurring_billing_accepted}
                    onChange={e => setFormData({ ...formData, recurring_billing_accepted: e.target.checked })}
                    className="mt-1 w-4 h-4 rounded-[var(--radius-input)] accent-accent-2"
                  />
                  <span className="text-xs text-ink-2 leading-relaxed">
                    I authorize Madyan Holdings (operating Astra Pathways) to automatically charge my saved payment method on each scheduled installment due date in accordance with Section 6.2 and Section 7 of the <Link to="/terms" target="_blank" className="text-accent-2 underline font-medium">Terms and Conditions</Link>.
                  </span>
                </label>
              </div>

              <DocumentUploadField
                value={uploadedDocs}
                onChange={setUploadedDocs}
                label="Upload government ID, academic records, or payment receipt (optional)"
                helperText="Attach verification ID, transcript, or payment confirmation (PDF, PNG, JPG, DOC/DOCX)."
              />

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
                    <span>Submit form</span>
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
