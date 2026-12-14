import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertCircle, Copy, Check, Send } from 'lucide-react';
import { api } from '../../services/api';
import { DocumentUploadField, UploadedDocumentItem } from '../../components/common/DocumentUploadField';

export const QueryFormPage: React.FC = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    subject: '',
    category: 'Curriculum & Lab Projects',
    best_time_to_connect: '',
    priority: 'Standard',
    query_details: '',
    website_hp: ''
  });

  const [uploadedDocs, setUploadedDocs] = useState<UploadedDocumentItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const categories = [
    'Curriculum & Lab Projects',
    'Admissions & Prerequisites',
    'Cohort Schedule & Time Commitment',
    'Student Portal & Technical Support',
    'Tuition Invoicing & Payment Methods',
    'Certificate Verification & Milestones',
    'General Inquiry'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      const res = await api.submitForm({
        form_type: 'query',
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        priority: formData.priority as any,
        payload: {
          subject: formData.subject,
          category: formData.category,
          best_time_to_connect: formData.best_time_to_connect,
          query_details: formData.query_details,
          uploaded_documents: uploadedDocs,
        },
        website_hp: formData.website_hp
      });

      if (res.success) {
        setSubmittedRef(res.reference_number);
      } else {
        setErrorMessage(res.message || 'Failed to submit query.');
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
            <h1 className="text-ink">General Query Form</h1>
            <p className="lead text-ink-2">
              Send academic, technical, or administrative questions directly to student support.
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
                <h2 className="text-2xl font-semibold text-ink">Support ticket created</h2>
                <p className="text-sm text-ink-2 max-w-md mx-auto">
                  Your query has been logged and assigned to student support. Save your reference ticket ID:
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
                <Link to="/forms" className="btn-card">Return to Forms Hub</Link>
                <Link to="/faq" className="btn-ink">Browse FAQs</Link>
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
                  <label htmlFor="qry-name" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Your full name (required)
                  </label>
                  <input
                    id="qry-name"
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                    placeholder="Morgan Lee"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="qry-email" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Contact email address (required)
                  </label>
                  <input
                    id="qry-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="morgan@example.com"
                    className="field-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="qry-phone" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Phone number
                  </label>
                  <input
                    id="qry-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="qry-cat" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Query category (required)
                  </label>
                  <select
                    id="qry-cat"
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                    className="field-input"
                  >
                    {categories.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="qry-time" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Best time to connect
                </label>
                <input
                  id="qry-time"
                  type="text"
                  placeholder="12–2pm EST, morning, weekday afternoons"
                  value={formData.best_time_to_connect}
                  onChange={e => setFormData({ ...formData, best_time_to_connect: e.target.value })}
                  className="field-input"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="qry-subject" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Subject line (required)
                  </label>
                  <input
                    id="qry-subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Question regarding Capstone milestone timeline"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="qry-priority" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Priority level
                  </label>
                  <select
                    id="qry-priority"
                    value={formData.priority}
                    onChange={e => setFormData({ ...formData, priority: e.target.value })}
                    className="field-input"
                  >
                    <option value="Standard">Standard (24–48h SLA)</option>
                    <option value="Important">Important (12–24h SLA)</option>
                    <option value="Urgent">Urgent (Cohort Blocking)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="qry-details" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Detailed query / message (required)
                </label>
                <textarea
                  id="qry-details"
                  rows={5}
                  required
                  value={formData.query_details}
                  onChange={e => setFormData({ ...formData, query_details: e.target.value })}
                  placeholder="Describe your question or technical challenge in detail..."
                  className="field-input min-h-[8rem] resize-y"
                />
              </div>

              <DocumentUploadField
                value={uploadedDocs}
                onChange={setUploadedDocs}
                label="Upload screenshots or documents (optional)"
                helperText="Attach screenshots, assignment files, or billing documents (PDF, PNG, JPG, DOC/DOCX)."
              />

              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="btn-ink w-full justify-center whitespace-nowrap"
              >
                {loading ? (
                  <span>Submitting…</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Submit query</span>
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
