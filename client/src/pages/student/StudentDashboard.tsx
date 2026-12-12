import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, ChevronRight, Laptop, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';

export const StudentDashboard: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [profileName, setProfileName] = useState('');
  const [profilePhone, setProfilePhone] = useState('');
  const [profileBio, setProfileBio] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileError, setProfileError] = useState('');

  useEffect(() => {
    if (user) {
      setProfileName(user.name || '');
      setProfilePhone(user.phone || '');
      setProfileBio(user.bio || '');
    }
  }, [user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileSuccess('');
    setProfileError('');
    try {
      await api.updateProfile({
        name: profileName,
        phone: profilePhone,
        bio: profileBio,
      });
      await refreshUser();
      setProfileSuccess('Student profile saved and synced.');
    } catch (err: any) {
      setProfileError(err.message || 'Unable to save profile');
    } finally {
      setSavingProfile(false);
    }
  };

  useEffect(() => {
    api.getStudentDashboard()
      .then(res => {
        if (res.success) setData(res);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-paper py-20 flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-9 h-9 border-2 border-accent-2 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-medium text-muted">Loading student dashboard…</p>
        </div>
      </div>
    );
  }

  const stats = data?.stats || {
    totalEnrollments: 0,
    avgProgress: 0,
    submittedAssignments: 0,
    pendingAssignments: 0
  };

  const enrollments = data?.enrollments || [];
  const recentAssignments = data?.recentAssignments || [];

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      {/* Student Welcome Header */}
      <section className="board-surface py-12">
        <div className="container-shell flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-medium text-board-type">
              Welcome back, {user?.name || 'Learner'}
            </h1>
            <p className="text-base text-board-muted">
              Track your program progress, laboratory milestones, and mentor feedback.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/programs"
              className="min-h-[40px] px-4 py-2 rounded-[var(--radius-input)] bg-board-2 hover:bg-board text-board-type font-medium text-xs border border-board-rule transition-colors inline-flex items-center no-underline whitespace-nowrap"
            >
              Explore catalog
            </Link>
            <Link
              to="/student/programs"
              className="btn-board btn-card-sm whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5 text-board-type" aria-hidden="true" />
              <span>My learning modules</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Dashboard Grid */}
      <div className="container-shell pt-8 space-y-8">
        {/* KPI Summary Row */}
        <div className="bg-rule rounded-[var(--radius-card)] border border-rule overflow-hidden grid grid-cols-2 lg:grid-cols-4 gap-px">
          <div className="bg-cotton p-5 sm:p-6">
            <span className="text-xs font-medium text-muted block">Enrolled programs</span>
            <div className="text-3xl font-semibold text-ink mt-1 num">{stats.totalEnrollments}</div>
          </div>
          <div className="bg-cotton p-5 sm:p-6">
            <span className="text-xs font-medium text-muted block">Average progress</span>
            <div className="text-3xl font-semibold text-accent-2 mt-1 num">{stats.avgProgress}%</div>
          </div>
          <div className="bg-cotton p-5 sm:p-6">
            <span className="text-xs font-medium text-muted block">Submitted projects</span>
            <div className="text-3xl font-semibold text-success mt-1 num">{stats.submittedAssignments}</div>
          </div>
          <div className="bg-cotton p-5 sm:p-6">
            <span className="text-xs font-medium text-muted block">Pending milestones</span>
            <div className="text-3xl font-semibold text-ink mt-1 num">{stats.pendingAssignments}</div>
          </div>
        </div>

        {/* Enrolled Programs */}
        <section className="stock-surface p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-ink">My enrolled programs</h2>
              <p className="text-xs text-muted mt-0.5">Resume your active curriculum pathways and module labs.</p>
            </div>
            <Link
              to="/student/programs"
              className="text-xs font-medium text-ink hover:text-accent-2 inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>View detailed curriculum</span>
            </Link>
          </div>

          {enrollments.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-rule-2 rounded-[var(--radius-card)] p-6">
              <Laptop className="w-10 h-10 text-muted mx-auto mb-2" aria-hidden="true" />
              <p className="text-sm font-semibold text-ink">You are not currently enrolled in any programs.</p>
              <p className="text-xs text-muted mt-1 mb-4">Browse our catalog to begin learning practical technical skills.</p>
              <Link to="/programs" className="btn-ink btn-ink-sm">
                Browse programs
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {enrollments.map((enr: any) => (
                <div
                  key={enr.id}
                  className="pt-5 border-t border-rule flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-medium text-accent-2">{enr.program_category}</span>
                      <span className="text-muted">Level: {enr.program_level}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-ink mb-4">
                      {enr.program_title}
                    </h3>

                    <div className="space-y-1.5 mb-6">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-ink-2">Curriculum completion</span>
                        <span className="text-ink num font-semibold">{enr.progress_percent}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-paper-3 overflow-hidden">
                        <div
                          className="h-full bg-board rounded-full"
                          style={{ width: `${Math.max(5, enr.progress_percent)}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-rule flex items-center justify-between">
                    <Link
                      to={`/programs/${enr.program_id}`}
                      className="text-xs font-medium text-muted hover:text-ink"
                    >
                      Program overview
                    </Link>
                    <Link
                      to="/student/programs"
                      className="btn-ink btn-ink-sm"
                    >
                      <span>Continue learning</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Milestone Assignments & Submissions */}
        <section className="stock-surface p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-ink">Recent milestone deliverables</h2>
              <p className="text-xs text-muted mt-0.5">Submit GitHub repositories or live URLs for mentor review.</p>
            </div>
            <Link
              to="/student/assignments"
              className="text-xs font-medium text-ink hover:text-accent-2 inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>All assignments</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {recentAssignments.length === 0 ? (
            <p className="text-xs text-muted py-6 text-center">No assignments currently queued.</p>
          ) : (
            <div className="divide-y divide-rule border-t border-b border-rule">
              {recentAssignments.map((asg: any) => (
                <div
                  key={asg.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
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
                      <span className="text-xs text-muted">{asg.program_title}</span>
                    </div>
                    <h3 className="text-base font-semibold text-ink">{asg.title}</h3>
                    {asg.feedback && (
                      <p className="text-xs text-ink-2 bg-paper-2 p-2.5 rounded-[var(--radius-input)] border border-rule mt-2">
                        <strong className="font-semibold text-ink">Mentor feedback:</strong> {asg.feedback} {asg.score && `(Score: ${asg.score})`}
                      </p>
                    )}
                  </div>

                  <Link
                    to="/student/assignments"
                    className="btn-card btn-card-sm shrink-0"
                  >
                    {asg.status === 'Pending' ? 'Submit work' : 'View submission'}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Student Profile & Account Details */}
        <section className="stock-surface p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-ink">Student profile details</h2>
            <p className="text-xs text-muted mt-0.5">
              Keep your contact information and learning goal current across Astra Pathways and student records.
            </p>
          </div>

          {profileSuccess && (
            <div className="p-3.5 rounded-[var(--radius-input)] bg-paper-2 border border-success text-xs text-success flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{profileSuccess}</span>
            </div>
          )}

          {profileError && (
            <div className="p-3.5 rounded-[var(--radius-input)] bg-paper-2 border border-error text-xs text-error flex items-center gap-2" role="alert">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{profileError}</span>
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="profile-name" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Full name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  required
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="profile-email" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Email address
                </label>
                <input
                  id="profile-email"
                  type="email"
                  disabled
                  value={user?.email || ''}
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="profile-phone" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Phone number
                </label>
                <input
                  id="profile-phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  className="field-input"
                />
              </div>
            </div>

            <div>
              <label htmlFor="profile-bio" className="block text-xs font-medium text-ink-2 mb-1.5">
                Learning background &amp; career goal
              </label>
              <textarea
                id="profile-bio"
                rows={3}
                placeholder="Share your background, current skills, or career focus..."
                value={profileBio}
                onChange={(e) => setProfileBio(e.target.value)}
                className="field-input min-h-[5rem] resize-y"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={savingProfile}
                aria-busy={savingProfile}
                className="btn-ink btn-ink-sm"
              >
                {savingProfile ? 'Saving profile…' : 'Save student profile'}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};
