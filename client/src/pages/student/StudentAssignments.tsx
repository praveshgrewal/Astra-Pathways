import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, CheckCircle2, ArrowLeft, Send, ExternalLink, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';
import { StudentAssignment } from '../../types';

export const StudentAssignments: React.FC = () => {
  const [assignments, setAssignments] = useState<StudentAssignment[]>([]);
  const [selectedAsg, setSelectedAsg] = useState<StudentAssignment | null>(null);
  const [submissionLink, setSubmissionLink] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchAssignments = () => {
    setLoading(true);
    api.getStudentAssignments()
      .then(res => {
        if (res.success && res.assignments) {
          setAssignments(res.assignments);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  useEffect(() => {
    if (!selectedAsg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAsg(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedAsg]);

  const handleOpenSubmit = (asg: StudentAssignment) => {
    setSelectedAsg(asg);
    setSubmissionLink(asg.submission_link || '');
    setNotes(asg.notes || '');
    setSuccessMsg('');
    setErrorMsg('');
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAsg) return;
    setSubmitting(true);
    setErrorMsg('');

    try {
      await api.submitAssignment(selectedAsg.id, {
        submission_link: submissionLink,
        notes
      });
      setSuccessMsg('Milestone successfully submitted for instructor review.');
      fetchAssignments();
      setTimeout(() => {
        setSelectedAsg(null);
      }, 1500);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit milestone project');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      <section className="board-surface py-12">
        <div className="container-shell">
          <Link to="/student/dashboard" className="text-xs text-board-muted hover:text-board-type flex items-center gap-1.5 mb-2 no-underline">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to dashboard</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-semibold text-board-type">
            Practical milestone deliverables
          </h1>
          <p className="text-sm text-board-muted mt-1">
            Submit your repository links, view instructor code reviews, and track evaluation scores.
          </p>
        </div>
      </section>

      <div className="container-shell pt-8">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-28 rounded-[var(--radius-card)] bg-cotton border border-rule animate-pulse" />
            ))}
          </div>
        ) : assignments.length === 0 ? (
          <div className="text-center py-20 stock-surface p-8 max-w-lg mx-auto">
            <FileText className="w-10 h-10 text-muted mx-auto mb-3" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-ink">No assignments active</h2>
            <p className="text-sm text-ink-2 mt-1 mb-4">Enroll in a program to begin practical milestones.</p>
            <Link to="/programs" className="btn-ink btn-ink-sm">
              View programs
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {assignments.map((asg) => (
              <div
                key={asg.id}
                className="stock-surface p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-[var(--radius-input)] border ${
                      asg.status === 'Reviewed'
                        ? 'bg-paper-2 text-success border-rule'
                        : asg.status === 'Submitted'
                        ? 'bg-paper-2 text-accent-2 border-rule'
                        : 'bg-paper-2 text-ink-2 border-rule'
                    }`}>
                      {asg.status}
                    </span>
                    <span className="text-xs text-muted">
                      {asg.program_title}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold text-ink leading-snug">
                    {asg.title}
                  </h2>

                  <p className="text-sm text-ink-2 leading-relaxed">
                    {asg.description}
                  </p>

                  {asg.submission_link && (
                    <div className="flex items-center gap-2 text-xs pt-1">
                      <span className="text-muted font-medium">Submission URL:</span>
                      <a
                        href={asg.submission_link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent-2 font-medium hover:underline inline-flex items-center gap-1"
                      >
                        <span>{asg.submission_link}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  )}

                  {asg.feedback && (
                    <div className="mt-3 p-4 rounded-[var(--radius-input)] bg-paper-2 border border-rule text-xs text-ink-2 space-y-1">
                      <div className="flex items-center justify-between font-semibold text-ink">
                        <span>Instructor code review</span>
                        {asg.score && <span className="text-success num">{asg.score}</span>}
                      </div>
                      <p className="leading-relaxed">{asg.feedback}</p>
                    </div>
                  )}
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => handleOpenSubmit(asg)}
                    className="btn-ink btn-ink-sm w-full md:w-auto justify-center"
                  >
                    {asg.status === 'Pending' ? 'Submit project' : 'Update submission'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Submission Modal Dialog */}
      {selectedAsg && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-3 sm:p-6 bg-ink/70" onClick={() => setSelectedAsg(null)}>
          <div
            className="w-full max-w-lg stock-surface p-5 sm:p-8 space-y-5 max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="asg-modal-title"
          >
            <div>
              <span className="text-xs font-medium text-accent-2 block mb-1">
                Project milestone submission
              </span>
              <h2 id="asg-modal-title" className="text-xl font-semibold text-ink">{selectedAsg.title}</h2>
              <p className="text-xs text-muted mt-1">{selectedAsg.program_title}</p>
            </div>

            {successMsg && (
              <div className="p-3.5 rounded-[var(--radius-input)] bg-paper-2 border border-success text-xs text-success flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="p-3.5 rounded-[var(--radius-input)] bg-paper-2 border border-error text-xs text-error flex items-center gap-2" role="alert">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label htmlFor="asg-url" className="block text-xs font-medium text-ink-2 mb-1.5">
                  GitHub repository or live deployment URL (required)
                </label>
                <input
                  id="asg-url"
                  type="url"
                  required
                  placeholder="https://github.com/username/project-repo"
                  value={submissionLink}
                  onChange={(e) => setSubmissionLink(e.target.value)}
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="asg-notes" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Implementation notes &amp; architecture details (optional)
                </label>
                <textarea
                  id="asg-notes"
                  rows={4}
                  placeholder="Describe your design choices, test coverage, or challenges overcome..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="field-input min-h-[6rem] resize-y"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-rule">
                <button
                  type="button"
                  onClick={() => setSelectedAsg(null)}
                  className="btn-card btn-card-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className="btn-ink btn-ink-sm whitespace-nowrap"
                >
                  {submitting ? (
                    <span>Submitting…</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Submit work</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
