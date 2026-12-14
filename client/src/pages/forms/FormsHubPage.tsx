import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, XCircle, DollarSign, Scale, MessageSquare,
  UserPlus, HelpCircle, Compass, Search, Clock, CheckCircle2, AlertCircle
} from 'lucide-react';
import { api } from '../../services/api';

export const FormsHubPage: React.FC = () => {
  const [lookupRef, setLookupRef] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupResult, setLookupResult] = useState<any | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<'All' | 'Academic' | 'Financial' | 'Support'>('All');

  const formsList = [
    {
      id: 'inquiry',
      title: 'Program Inquiry Form',
      category: 'Academic',
      description: 'Speak with an admissions advisor regarding course prerequisites, curriculum pacing, capstone projects, and installment plans.',
      link: '/forms/inquiry',
      icon: MessageSquare,
      sla: 'Within 24 Hours',
      badge: 'Admissions Advisory',
    },
    {
      id: 'enrollment',
      title: 'Student Enrollment Form',
      category: 'Academic',
      description: 'Complete official candidate registration, select cohort start terms, accept legal terms, and submit tuition preferences.',
      link: '/forms/enrollment',
      icon: UserPlus,
      sla: 'Immediate Confirmation & 24h Portal Setup',
      badge: 'Official Registrar',
    },
    {
      id: 'query',
      title: 'General Support & Query Form',
      category: 'Support',
      description: 'Ask specific questions about assignments, LMS portal access, schedule flexibility, or certificate verification.',
      link: '/forms/query',
      icon: HelpCircle,
      sla: '24-48 Hours',
      badge: 'Student Helpdesk',
    },
    {
      id: 'cancellation',
      title: 'Program Cancellation Form',
      category: 'Financial',
      description: 'Submit an official withdrawal notice to cancel your cohort seat, pause recurring billing, or terminate an enrollment agreement.',
      link: '/forms/cancellation',
      icon: XCircle,
      sla: '1 Business Day',
      badge: 'Academic & Billing',
    },
    {
      id: 'refund',
      title: 'Tuition Refund Request Form',
      category: 'Financial',
      description: 'Request financial reimbursement under the 72-hour full refund window or the 90-day pro-rated formula with 10% administrative fee.',
      link: '/forms/refund',
      icon: DollarSign,
      sla: '3 Business Days (Disbursement 7-10 days)',
      badge: 'Finance Operations',
    },
    {
      id: 'complaint',
      title: 'Complaint & Dispute Form',
      category: 'Support',
      description: 'Initiate formal informal dispute resolution (Section 14.2) for academic grievances, instructor conduct, or billing discrepancies.',
      link: '/forms/complaint',
      icon: Scale,
      sla: 'Within 15 Business Days',
      badge: 'Legal & Executive Review',
    },
    {
      id: 'placement',
      title: 'Placement Assistance Form',
      category: 'Academic',
      description: 'Apply for 1-on-1 resume reviews, GitHub portfolio critique, mock technical coding simulations, and job-search mentorship.',
      link: '/forms/placement-assistance',
      icon: Compass,
      sla: '2 Business Days Assignment',
      badge: 'Career Acceleration',
    }
  ];

  const filteredForms = filterCategory === 'All'
    ? formsList
    : formsList.filter(f => f.category === filterCategory);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupRef.trim()) return;

    setLookupLoading(true);
    setLookupError(null);
    setLookupResult(null);

    try {
      const res = await api.lookupSubmission(lookupRef.trim());
      if (res.success && res.submission) {
        setLookupResult(res.submission);
      } else {
        setLookupError(res.message || 'Reference number not found.');
      }
    } catch (err: any) {
      setLookupError(err.message || 'Unable to find a submission with this reference code.');
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      {/* Header Banner */}
      <section className="desk-surface border-b border-rule py-14 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl space-y-5">
            <h1 className="text-ink">
              Student forms &amp; requests hub
            </h1>
            <p className="lead text-ink-2">
              Official forms for enrollment, inquiries, refunds, cancellations, disputes, and placement support.
            </p>

            {/* Reference Tracker Bar */}
            <div className="max-w-xl pt-2">
              <form onSubmit={handleLookup} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                  <input
                    type="text"
                    aria-label="Ticket reference number"
                    value={lookupRef}
                    onChange={e => setLookupRef(e.target.value)}
                    placeholder="Track ticket status: REF-CAN-2026-..."
                    className="field-input pl-10"
                  />
                </div>
                <button
                  type="submit"
                  disabled={lookupLoading}
                  aria-busy={lookupLoading}
                  className="btn-ink shrink-0"
                >
                  {lookupLoading ? 'Searching…' : 'Track status'}
                </button>
              </form>
            </div>

            {/* Lookup Result Card */}
            {lookupResult && (
              <div className="max-w-xl p-5 stock-surface space-y-3" role="status">
                <div className="flex items-center justify-between pb-3 border-b border-rule">
                  <span className="num text-xs font-medium text-ink">
                    Ticket #{lookupResult.reference_number}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[var(--radius-input)] text-xs font-medium bg-paper-2 text-success border border-rule">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Status: {lookupResult.status}</span>
                  </span>
                </div>
                <div className="text-xs sm:text-sm text-ink-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div><strong className="text-ink">Student:</strong> {lookupResult.full_name}</div>
                  <div><strong className="text-ink">Form:</strong> {lookupResult.form_type}</div>
                  <div><strong className="text-ink">Program:</strong> {lookupResult.program_name || 'General'}</div>
                  <div><strong className="text-ink">Submitted:</strong> {new Date(lookupResult.created_at).toLocaleDateString()}</div>
                </div>
              </div>
            )}

            {lookupError && (
              <div className="max-w-xl p-3.5 rounded-[var(--radius-input)] bg-paper-2 border border-error text-xs sm:text-sm text-error flex items-center gap-2" role="alert">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{lookupError}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container-shell pt-12 space-y-12">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {(['All', 'Academic', 'Financial', 'Support'] as const).map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCategory(cat)}
              className={`min-h-[40px] px-4 py-2 rounded-[var(--radius-input)] text-xs font-medium transition-colors ${
                filterCategory === cat
                  ? 'bg-accent text-accent-ink'
                  : 'bg-cotton text-ink-2 border border-rule hover:bg-paper-2'
              }`}
            >
              {cat === 'All' ? 'All 7 forms' : `${cat} forms`}
            </button>
          ))}
        </div>

        {/* 7 Forms Grid (avoid lone orphan card on final row) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredForms.map((item, idx) => {
            const Icon = item.icon;
            const isLast = idx === filteredForms.length - 1;
            const spanClass =
              isLast && filteredForms.length === 7
                ? 'md:col-span-2 lg:col-span-3'
                : isLast && filteredForms.length % 2 === 1
                ? 'md:col-span-2 lg:col-span-1'
                : '';
            return (
              <article
                key={item.id}
                className={`stock-surface p-7 flex flex-col justify-between ${spanClass}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-accent-2 shrink-0" aria-hidden="true" />
                      <span className="num text-xs text-muted">Form 0{idx + 1}</span>
                    </div>
                    <span className="text-xs font-medium text-ink-2 bg-paper-2 px-2.5 py-0.5 rounded-[var(--radius-input)] border border-rule">
                      {item.badge}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-semibold text-ink">
                      {item.title}
                    </h2>
                    <p className="text-sm text-ink-2 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-rule mt-6 space-y-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-muted">
                    <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Response SLA: <strong className="text-ink font-medium">{item.sla}</strong></span>
                  </div>
                  <Link
                    to={item.link}
                    className="btn-ink btn-ink-sm w-full justify-center whitespace-nowrap"
                  >
                    <span>Open form</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Legal Cross-Reference Banner */}
        <div className="p-7 sm:p-8 rounded-[var(--radius-card)] bg-cotton border border-rule flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="text-lg font-semibold text-ink flex items-center gap-2">
              <FileText className="w-4 h-4 text-accent-2" aria-hidden="true" />
              <span>Governing legal policies &amp; protections</span>
            </h3>
            <p className="text-sm text-ink-2 max-w-2xl">
              All student requests submitted through these forms are evaluated against our published Terms and Conditions, Dispute and Charge Resolution Policy, and Refund &amp; Cancellation Policy.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link to="/terms" className="btn-card btn-card-sm">
              Terms &amp; Conditions
            </Link>
            <Link to="/refunds" className="btn-card btn-card-sm">
              Refund Policy
            </Link>
            <Link to="/dispute-resolution" className="btn-card btn-card-sm">
              Dispute Resolution
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
