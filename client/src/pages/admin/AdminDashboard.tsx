import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Layers, FileText, CheckCircle2, Mail, Shield } from 'lucide-react';
import { api } from '../../services/api';

export const AdminDashboard: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getAdminMetrics()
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
          <p className="text-sm font-medium text-muted">Loading administrative metrics…</p>
        </div>
      </div>
    );
  }

  const metrics = data?.metrics || {
    totalLeads: 0,
    newLeads: 0,
    activePrograms: 0,
    publishedBlogs: 0,
    totalStudents: 0,
    totalSubmissions: 0
  };

  const recentActivity = data?.recentActivity || [];

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      <section className="board-surface py-12">
        <div className="container-shell flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-medium text-board-type">
              Astra Pathways Administration
            </h1>
            <p className="text-base text-board-muted">
              Live operational metrics, lead management, and curriculum control.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/admin/leads"
              className="min-h-[40px] px-4 py-2 rounded-[var(--radius-input)] bg-board-2 hover:bg-board text-board-type font-medium text-xs border border-board-rule transition-colors inline-flex items-center gap-1.5 no-underline whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Manage enquiries</span>
            </Link>
            <Link to="/admin/programs" className="btn-board btn-card-sm whitespace-nowrap">
              <Layers className="w-3.5 h-3.5 text-board-type" aria-hidden="true" />
              <span>Programs &amp; curriculum</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="container-shell pt-8 space-y-8">
        {/* KPI Summary Row */}
        <div className="bg-rule rounded-[var(--radius-card)] border border-rule overflow-hidden grid grid-cols-2 lg:grid-cols-4 gap-px">
          <div className="bg-cotton p-5 sm:p-6">
            <span className="text-xs font-medium text-muted block">Total enquiries</span>
            <div className="text-3xl font-semibold text-ink mt-1 num">{metrics.totalLeads}</div>
            <span className="text-xs text-accent-2 mt-1 block num">{metrics.newLeads} awaiting contact</span>
          </div>
          <div className="bg-cotton p-5 sm:p-6">
            <span className="text-xs font-medium text-muted block">Active programs</span>
            <div className="text-3xl font-semibold text-ink mt-1 num">{metrics.activePrograms}</div>
            <span className="text-xs text-muted mt-1 block">Published in catalog</span>
          </div>
          <div className="bg-cotton p-5 sm:p-6">
            <span className="text-xs font-medium text-muted block">Registered students</span>
            <div className="text-3xl font-semibold text-success mt-1 num">{metrics.totalStudents}</div>
            <span className="text-xs text-muted mt-1 block">Active learner accounts</span>
          </div>
          <div className="bg-cotton p-5 sm:p-6">
            <span className="text-xs font-medium text-muted block">Project submissions</span>
            <div className="text-3xl font-semibold text-ink mt-1 num">{metrics.totalSubmissions}</div>
            <span className="text-xs text-muted mt-1 block">Completed assignments</span>
          </div>
        </div>

        {/* Quick Nav Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <Link to="/admin/leads" className="stock-surface p-5 no-underline group space-y-2">
            <div className="flex items-center gap-2 text-ink group-hover:text-accent-2 transition-colors">
              <Mail className="w-4 h-4 text-accent-2" aria-hidden="true" />
              <h2 className="text-base font-semibold">Leads &amp; enquiries</h2>
            </div>
            <p className="text-xs text-ink-2 leading-relaxed">Review contact requests, update status, and export CSV.</p>
          </Link>

          <Link to="/admin/programs" className="stock-surface p-5 no-underline group space-y-2">
            <div className="flex items-center gap-2 text-ink group-hover:text-accent-2 transition-colors">
              <Layers className="w-4 h-4 text-accent-2" aria-hidden="true" />
              <h2 className="text-base font-semibold">Curriculum manager</h2>
            </div>
            <p className="text-xs text-ink-2 leading-relaxed">Create, edit, and toggle public programs.</p>
          </Link>

          <Link to="/admin/content" className="stock-surface p-5 no-underline group space-y-2">
            <div className="flex items-center gap-2 text-ink group-hover:text-accent-2 transition-colors">
              <FileText className="w-4 h-4 text-accent-2" aria-hidden="true" />
              <h2 className="text-base font-semibold">Content &amp; announcements</h2>
            </div>
            <p className="text-xs text-ink-2 leading-relaxed">Manage announcements, articles, and FAQs.</p>
          </Link>

          <Link to="/admin/students" className="stock-surface p-5 no-underline group space-y-2">
            <div className="flex items-center gap-2 text-ink group-hover:text-accent-2 transition-colors">
              <Users className="w-4 h-4 text-accent-2" aria-hidden="true" />
              <h2 className="text-base font-semibold">Students &amp; reviews</h2>
            </div>
            <p className="text-xs text-ink-2 leading-relaxed">Review student submissions and assign grades.</p>
          </Link>
        </div>

        {/* Live Recent Activity Feed */}
        <section className="stock-surface p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-ink">Recent operational activity</h2>
              <p className="text-xs text-muted mt-0.5">Live events from database enquiries and project submissions.</p>
            </div>
            <span className="text-xs font-medium text-success bg-paper-2 px-3 py-1 rounded-[var(--radius-input)] border border-rule">
              Live DB sync
            </span>
          </div>

          {recentActivity.length === 0 ? (
            <p className="text-xs text-muted text-center py-6">No recent events logged.</p>
          ) : (
            <div className="divide-y divide-rule border-t border-b border-rule">
              {recentActivity.map((act: any, idx: number) => (
                <div
                  key={idx}
                  className="py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {act.type === 'lead' ? (
                      <Mail className="w-4 h-4 text-accent-2 shrink-0" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                    )}
                    <div className="truncate">
                      {act.type === 'lead' ? (
                        <>
                          <span className="font-semibold text-ink">{act.name}</span> submitted an enquiry for{' '}
                          <span className="font-medium text-accent-2">{act.program_of_interest}</span>
                        </>
                      ) : (
                        <>
                          <span className="font-semibold text-ink">{act.student_name}</span> submitted project{' '}
                          <span className="font-medium text-success">{act.title}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <span className="text-xs text-muted shrink-0 num">
                    {new Date(act.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
