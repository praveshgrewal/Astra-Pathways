import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, X } from 'lucide-react';
import { api } from '../../services/api';

export const AdminStudents: React.FC = () => {
  const [students, setStudents] = useState<any[]>([]);
  const [assignments, setAssignments] = useState<any[]>([]);
  const [selectedAsg, setSelectedAsg] = useState<any | null>(null);
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState('');
  const [status, setStatus] = useState('Reviewed');
  const [loading, setLoading] = useState(true);

  const fetchData = () => {
    setLoading(true);
    Promise.all([
      api.getAdminStudents(),
      api.getAdminAssignments()
    ]).then(([studRes, asgRes]) => {
      if (studRes.success) setStudents(studRes.students);
      if (asgRes.success) setAssignments(asgRes.assignments);
    }).catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (!selectedAsg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAsg(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedAsg]);

  const openReviewModal = (asg: any) => {
    setSelectedAsg(asg);
    setFeedback(asg.feedback || '');
    setScore(asg.score || '95 / 100');
    setStatus(asg.status || 'Reviewed');
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAsg) return;

    try {
      await api.reviewAssignment(selectedAsg.id, {
        feedback,
        score,
        status
      });
      setSelectedAsg(null);
      fetchData();
    } catch (err: any) {
      alert(err.message || 'Error saving review');
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      <section className="board-surface py-12">
        <div className="container-shell">
          <Link to="/admin/dashboard" className="text-xs text-board-muted hover:text-board-type flex items-center gap-1.5 mb-2 no-underline">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to dashboard</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-semibold text-board-type">
            Student directory &amp; assignment reviews
          </h1>
          <p className="text-sm text-board-muted mt-1">
            Review submitted student projects, provide code evaluations, and track enrolled learners.
          </p>
        </div>
      </section>

      <div className="container-shell pt-8 space-y-12">
        {/* SECTION 1: ASSIGNMENT REVIEW QUEUE */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold text-ink">Project submissions queue</h2>
              <p className="text-xs text-muted">Student milestone projects awaiting or completed review.</p>
            </div>
            <span className="num text-xs font-medium text-ink bg-cotton px-3 py-1 rounded-[var(--radius-input)] border border-rule">
              {assignments.length} total milestones
            </span>
          </div>

          <div className="stock-surface overflow-hidden">
            {loading ? (
              <div className="p-10 text-center text-xs text-muted">Loading assignments…</div>
            ) : assignments.length === 0 ? (
              <div className="p-10 text-center text-xs text-muted">No project submissions recorded yet.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-paper-2 text-muted font-medium border-b border-rule">
                    <tr>
                      <th className="py-3.5 px-5">Student &amp; track</th>
                      <th className="py-3.5 px-5">Milestone title</th>
                      <th className="py-3.5 px-5">Submission URL</th>
                      <th className="py-3.5 px-5">Status</th>
                      <th className="py-3.5 px-5">Score</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule">
                    {assignments.map((asg) => (
                      <tr key={asg.id} className="hover:bg-paper/70 transition-colors">
                        <td className="py-3.5 px-5">
                          <span className="font-semibold text-ink text-sm block">{asg.student_name}</span>
                          <span className="text-xs text-muted">{asg.program_title}</span>
                        </td>

                        <td className="py-3.5 px-5 font-medium text-ink max-w-xs">
                          {asg.title}
                        </td>

                        <td className="py-3.5 px-5">
                          {asg.submission_link ? (
                            <a
                              href={asg.submission_link}
                              target="_blank"
                              rel="noreferrer"
                              className="text-accent-2 font-medium hover:underline inline-flex items-center gap-1"
                            >
                              <span>View work</span>
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="text-muted">Not submitted yet</span>
                          )}
                        </td>

                        <td className="py-3.5 px-5">
                          <span className={`px-2.5 py-0.5 rounded-[var(--radius-input)] text-xs font-medium border ${
                            asg.status === 'Reviewed'
                              ? 'bg-paper-2 text-success border-rule'
                              : asg.status === 'Submitted'
                              ? 'bg-paper-2 text-accent-2 border-rule'
                              : 'bg-paper-2 text-ink-2 border-rule'
                          }`}>
                            {asg.status}
                          </span>
                        </td>

                        <td className="py-3.5 px-5 font-semibold text-ink num">
                          {asg.score || '—'}
                        </td>

                        <td className="py-3.5 px-5 text-right">
                          <button
                            type="button"
                            onClick={() => openReviewModal(asg)}
                            className="btn-ink btn-ink-sm"
                          >
                            Review &amp; grade
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 2: REGISTERED STUDENTS DIRECTORY */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold text-ink">Registered students directory</h2>
              <p className="text-xs text-muted">Learners registered across Astra Pathways tracks.</p>
            </div>
            <span className="num text-xs font-medium text-muted">
              {students.length} registered learners
            </span>
          </div>

          <div className="stock-surface overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-paper-2 text-muted font-medium border-b border-rule">
                  <tr>
                    <th className="py-3.5 px-5">Student name</th>
                    <th className="py-3.5 px-5">Email address</th>
                    <th className="py-3.5 px-5">Phone number</th>
                    <th className="py-3.5 px-5">Enrolled tracks</th>
                    <th className="py-3.5 px-5">Joined date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {students.map((st) => (
                    <tr key={st.id} className="hover:bg-paper/70 transition-colors">
                      <td className="py-3.5 px-5 font-semibold text-ink text-sm">
                        {st.name}
                      </td>
                      <td className="py-3.5 px-5 text-ink-2">
                        {st.email}
                      </td>
                      <td className="py-3.5 px-5 text-muted num">
                        {st.phone || '—'}
                      </td>
                      <td className="py-3.5 px-5">
                        <span className="font-semibold text-accent-2 num">
                          {st.enrolled_count} {st.enrolled_count === 1 ? 'program' : 'programs'}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-muted num">
                        {new Date(st.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      {/* Review Modal Dialog */}
      {selectedAsg && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-3 sm:p-6 bg-ink/70" onClick={() => setSelectedAsg(null)}>
          <div
            className="w-full max-w-lg stock-surface p-5 sm:p-8 space-y-5 max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="rev-modal-title"
          >
            <div className="flex items-center justify-between border-b border-rule pb-3">
              <div>
                <span className="text-xs font-medium text-accent-2 block">
                  Project code review
                </span>
                <h3 id="rev-modal-title" className="text-lg font-semibold text-ink">{selectedAsg.title}</h3>
                <p className="text-xs text-muted">Student: {selectedAsg.student_name} ({selectedAsg.student_email})</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAsg(null)}
                className="p-2 text-muted hover:text-ink rounded-[var(--radius-input)] hover:bg-paper-2 transition-colors"
                aria-label="Close review modal"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {selectedAsg.submission_link && (
              <div className="p-3.5 rounded-[var(--radius-input)] bg-paper-2 border border-rule text-xs space-y-1.5">
                <span className="font-semibold text-ink block">Submitted repository</span>
                <a
                  href={selectedAsg.submission_link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent-2 font-medium hover:underline inline-flex items-center gap-1"
                >
                  <span>{selectedAsg.submission_link}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                {selectedAsg.notes && (
                  <p className="text-ink-2 pt-1">Student notes: “{selectedAsg.notes}”</p>
                )}
              </div>
            )}

            <form onSubmit={handleSaveReview} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="rev-status" className="block font-medium text-ink-2 mb-1">Status</label>
                  <select
                    id="rev-status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="field-input min-h-[40px]"
                  >
                    <option value="Reviewed">Reviewed &amp; Approved</option>
                    <option value="Submitted">In Review</option>
                    <option value="Pending">Needs Resubmission</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="rev-score" className="block font-medium text-ink-2 mb-1">Score / evaluation</label>
                  <input
                    id="rev-score"
                    type="text"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                    placeholder="96 / 100"
                    className="field-input min-h-[40px] num"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="rev-fb" className="block font-medium text-ink-2 mb-1">
                  Instructor feedback &amp; code quality critique
                </label>
                <textarea
                  id="rev-fb"
                  rows={4}
                  required
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Provide constructive feedback on TypeScript types, architecture, test coverage, and documentation..."
                  className="field-input min-h-[6rem] resize-y"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-rule">
                <button
                  type="button"
                  onClick={() => setSelectedAsg(null)}
                  className="btn-card btn-card-sm"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-ink btn-ink-sm whitespace-nowrap">
                  Publish review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
