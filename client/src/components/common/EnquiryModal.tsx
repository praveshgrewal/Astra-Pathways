import React, { useState, useEffect, useRef } from 'react';
import { X, Send, CheckCircle2, AlertCircle, ShieldCheck, Download } from 'lucide-react';
import { api } from '../../services/api';
import { DocumentUploadField, UploadedDocumentItem } from './DocumentUploadField';
import {
  OFFERED_DOMAINS,
  PROGRAM_TRACKS,
  formatTrackAndDomainSelection,
} from '../../constants/catalogOptions';

const parseTrackAndDomain = (value?: string): { track: string; domain: string } => {
  const raw = (value || '').toLowerCase();
  const track = raw.includes('skill-to-scale') || raw.includes('12-15') || raw.includes('12–15')
    ? PROGRAM_TRACKS[1].value
    : PROGRAM_TRACKS[0].value;

  const matchedDomain = OFFERED_DOMAINS.find((d) => {
    const label = d.label.toLowerCase();
    const cat = d.category.toLowerCase();
    return (
      raw.includes(label) ||
      raw.includes(cat) ||
      (d.category === 'Agentic AI' && raw.includes('agentic')) ||
      (d.category === 'Applied AI Engineer' && raw.includes('applied ai')) ||
      (d.category === 'Data Science' && raw.includes('data science')) ||
      (d.category === 'Cybersecurity' && raw.includes('cyber')) ||
      (d.category === 'Cloud Computing and DevOps' && raw.includes('cloud')) ||
      (d.category === 'Artificial Intelligence and Machine Learning' && (raw.includes('machine learning') || raw.includes('ai & ml')))
    );
  });

  return {
    track,
    domain: matchedDomain ? matchedDomain.label : OFFERED_DOMAINS[0].label,
  };
};

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProgram?: string;
  source?: string;
  mode?: 'advisor' | 'syllabus';
  onSubmitted?: () => void | Promise<void>;
  onDownloadSyllabus?: () => void | Promise<void>;
  downloadingSyllabus?: boolean;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  initialProgram = '',
  source = 'Website Modal',
  mode = 'advisor',
  onSubmitted,
  onDownloadSyllabus,
  downloadingSyllabus = false
}) => {
  const isSyllabusMode = mode === 'syllabus';
  const initialSelection = parseTrackAndDomain(initialProgram);
  const [programTrack, setProgramTrack] = useState(initialSelection.track);
  const [offeredDomain, setOfferedDomain] = useState(initialSelection.domain);
  const [uploadedDocs, setUploadedDocs] = useState<UploadedDocumentItem[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    current_experience: 'Beginner / Student',
    preferred_contact: 'Email',
    best_time_to_connect: '',
    message: '',
    consent: true,
    website_hp: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (initialProgram) {
      const parsed = parseTrackAndDomain(initialProgram);
      setProgramTrack(parsed.track);
      setOfferedDomain(parsed.domain);
    }
  }, [initialProgram]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setSuccess(false);
    setErrorMessage('');

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      firstInputRef.current?.focus();
    });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      await api.submitLead({
        ...formData,
        program_of_interest: formatTrackAndDomainSelection(programTrack, offeredDomain),
        uploaded_documents: uploadedDocs,
        source
      });
      setSuccess(true);
      if (onSubmitted) {
        await onSubmitted();
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit enquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[400] flex items-center justify-center p-3 sm:p-6 bg-ink/70"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-xl stock-surface text-ink flex flex-col max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="h-1.5 w-full bg-accent shrink-0" />

        <div className="px-5 pt-4 pb-3.5 sm:px-8 sm:pt-5 sm:pb-4 border-b border-rule flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1 min-w-0">
            <h2 id="modal-title" className="text-xl sm:text-2xl font-semibold text-ink tracking-tight">
              {success ? (
                <span>{isSyllabusMode ? 'Your curriculum is ready' : 'Advisor enquiry confirmation'}</span>
              ) : (
                <span>{isSyllabusMode ? 'Download curriculum syllabus' : 'Connect with an Astra advisor'}</span>
              )}
            </h2>
            {!success && (
              <p className="text-sm text-muted">
                {isSyllabusMode
                  ? 'Share your contact details below to unlock and download the official curriculum PDF.'
                  : 'Ask about our curriculum, weekend schedule, labs, or career support.'}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-muted hover:text-ink rounded-[var(--radius-input)] hover:bg-paper-2 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center shrink-0"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-8 overflow-y-auto overscroll-contain flex-1 min-h-0">
          {success ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-[var(--radius-card)] bg-paper-2 border border-rule flex items-center justify-center mx-auto text-success">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              {isSyllabusMode ? (
                <>
                  <p className="text-sm text-ink-2 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-ink font-semibold">{formData.name}</strong>. Your curriculum PDF download has started—you can also download it anytime below.
                  </p>
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                    {onDownloadSyllabus && (
                      <button
                        type="button"
                        onClick={onDownloadSyllabus}
                        disabled={downloadingSyllabus}
                        aria-busy={downloadingSyllabus}
                        className="btn-ink"
                      >
                        <Download className="w-4 h-4" aria-hidden="true" />
                        <span>{downloadingSyllabus ? 'Downloading PDF…' : 'Download curriculum PDF'}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSuccess(false);
                        onClose();
                      }}
                      className="btn-card"
                    >
                      Done
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-sm text-ink-2 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-ink font-semibold">{formData.name}</strong>. An academic advisor will reach out to you via <strong className="text-ink font-semibold">{formData.preferred_contact}</strong> shortly.
                  </p>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setSuccess(false);
                        onClose();
                      }}
                      className="btn-ink"
                    >
                      Return to website
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>

              {errorMessage && (
                <div className="mb-5 p-3.5 rounded-[var(--radius-input)] bg-paper-2 border border-error flex items-center gap-2.5 text-sm text-error" role="alert">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="website_hp"
                  value={formData.website_hp}
                  onChange={(e) => setFormData({ ...formData, website_hp: e.target.value })}
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="modal-name" className="block text-xs font-medium text-ink-2 mb-1.5">
                      Full name (required)
                    </label>
                    <input
                      ref={firstInputRef}
                      id="modal-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Avery Patel"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="field-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="modal-email" className="block text-xs font-medium text-ink-2 mb-1.5">
                      Email address (required)
                    </label>
                    <input
                      id="modal-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="field-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="modal-phone" className="block text-xs font-medium text-ink-2 mb-1.5">
                      Phone number (optional)
                    </label>
                    <input
                      id="modal-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="field-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="modal-contact-method" className="block text-xs font-medium text-ink-2 mb-1.5">
                      Preferred contact method
                    </label>
                    <select
                      id="modal-contact-method"
                      name="preferred_contact"
                      value={formData.preferred_contact}
                      onChange={(e) => setFormData({ ...formData, preferred_contact: e.target.value })}
                      className="field-input"
                    >
                      <option value="Email">Email</option>
                      <option value="Phone">Phone Call</option>
                      <option value="WhatsApp">WhatsApp</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-best-time" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Best time to connect
                  </label>
                  <input
                    id="modal-best-time"
                    name="best_time_to_connect"
                    type="text"
                    placeholder="12-2pm EST, weekday afternoons"
                    value={formData.best_time_to_connect}
                    onChange={(e) => setFormData({ ...formData, best_time_to_connect: e.target.value })}
                    className="field-input"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="modal-track" className="block text-xs font-medium text-ink-2 mb-1.5">
                      Program track
                    </label>
                    <select
                      id="modal-track"
                      value={programTrack}
                      onChange={(e) => setProgramTrack(e.target.value)}
                      className="field-input"
                    >
                      {PROGRAM_TRACKS.map((t) => (
                        <option key={t.value} value={t.value}>
                          {t.label}
                        </option>
                      ))}
                      <option value="Custom & Corporate Track">Custom &amp; Corporate Track</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="modal-domain" className="block text-xs font-medium text-ink-2 mb-1.5">
                      Offered domain
                    </label>
                    <select
                      id="modal-domain"
                      value={offeredDomain}
                      onChange={(e) => setOfferedDomain(e.target.value)}
                      className="field-input"
                    >
                      {OFFERED_DOMAINS.map((d) => (
                        <option key={d.label} value={d.label}>
                          {d.label}
                        </option>
                      ))}
                      <option value="General Academic Advising">General Academic Advising</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-experience" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Current experience level
                  </label>
                  <select
                    id="modal-experience"
                    name="current_experience"
                    value={formData.current_experience}
                    onChange={(e) => setFormData({ ...formData, current_experience: e.target.value })}
                    className="field-input"
                  >
                    <option value="Beginner / Student">Beginner / Student</option>
                    <option value="Career Switcher (Non-tech to tech)">Career Switcher (Non-tech to tech)</option>
                    <option value="Working Professional (1-3 yrs)">Working Professional (1-3 yrs)</option>
                    <option value="Experienced Engineer (3+ yrs)">Experienced Engineer (3+ yrs)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="modal-message" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Questions or goals (optional)
                  </label>
                  <textarea
                    id="modal-message"
                    name="message"
                    rows={3}
                    placeholder="Share your target domain, schedule questions, or background..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="field-input min-h-[6rem] resize-y"
                  />
                </div>

                <DocumentUploadField
                  value={uploadedDocs}
                  onChange={setUploadedDocs}
                  label="Upload resume or supporting documents (optional)"
                  helperText="Attach CV, transcripts, or reference files (PDF, PNG, JPG, DOC/DOCX)."
                  compact
                />

                <div className="flex items-start gap-2.5 pt-1 text-xs text-muted">
                  <input
                    type="checkbox"
                    id="consent"
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    className="mt-0.5 rounded-[var(--radius-input)] accent-accent-2"
                  />
                  <label htmlFor="consent" className="cursor-pointer leading-snug">
                    I agree to be contacted by Astra Pathways regarding academic programs and advisory guidance.
                  </label>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 text-xs text-muted">
                    <ShieldCheck className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                    <span>Privacy protected. No spam.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !formData.consent}
                    aria-busy={loading}
                    className="btn-ink"
                  >
                    {loading ? (
                      <span>{isSyllabusMode ? 'Submitting…' : 'Sending…'}</span>
                    ) : isSyllabusMode ? (
                      <>
                        <Download className="w-4 h-4" aria-hidden="true" />
                        <span>Submit &amp; download curriculum</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Submit request</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
