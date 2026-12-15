import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Download, Search, ArrowLeft, Trash2, Edit3 } from 'lucide-react';
import { api } from '../../services/api';
import { Lead } from '../../types';

export const AdminLeads: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [notes, setNotes] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [followUpDate, setFollowUpDate] = useState('');
  const [loading, setLoading] = useState(true);

  const statuses = ['All', 'New', 'Contacted', 'Follow-up', 'Qualified', 'Closed'];

  const fetchLeads = () => {
    setLoading(true);
    api.getLeads({
      status: statusFilter !== 'All' ? statusFilter : undefined,
      search: searchQuery.trim() || undefined
    })
      .then(res => {
        if (res.success) {
          setLeads(res.leads);
          setCounts(res.counts || {});
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchLeads();
  }, [statusFilter]);

  useEffect(() => {
    if (!selectedLead) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedLead(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedLead]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchLeads();
  };

  const handleStatusChange = async (leadId: string, newStatus: string) => {
    try {
      await api.updateLead(leadId, { status: newStatus });
      fetchLeads();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedLead) return;
    try {
      await api.updateLead(selectedLead.id, {
        notes,
        assigned_to: assignedTo,
        follow_up_date: followUpDate
      });
      setSelectedLead(null);
      fetchLeads();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (leadId: string) => {
    if (!window.confirm('Are you sure you want to delete this enquiry record?')) return;
    try {
      await api.deleteLead(leadId);
      fetchLeads();
    } catch (err) {
      console.error(err);
    }
  };

  const openNotesModal = (lead: Lead) => {
    setSelectedLead(lead);
    setNotes(lead.notes || '');
    setAssignedTo(lead.assigned_to || '');
    setFollowUpDate(lead.follow_up_date || '');
  };

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      <section className="board-surface py-12">
        <div className="container-shell flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <Link to="/admin/dashboard" className="text-xs text-board-muted hover:text-board-type flex items-center gap-1.5 mb-2 no-underline">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to dashboard</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-semibold text-board-type">
              Lead &amp; enquiry management
            </h1>
            <p className="text-sm text-board-muted mt-1">
              Track prospective student requests, update contact statuses, and export records.
            </p>
          </div>

          <a
            href={api.exportLeadsUrl()}
            target="_blank"
            rel="noreferrer"
            download="astra_pathways_leads.csv"
            className="btn-card btn-card-sm self-start md:self-auto"
          >
            <Download className="w-4 h-4 text-accent-2" aria-hidden="true" />
            <span>Export leads to CSV</span>
          </a>
        </div>
      </section>

      <div className="container-shell pt-8 space-y-6">
        {/* Search & Filter Bar */}
        <div className="bg-cotton p-4 sm:p-5 rounded-[var(--radius-card)] border border-rule flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {statuses.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`min-h-[36px] px-3 py-1.5 rounded-[var(--radius-input)] text-xs font-medium whitespace-nowrap transition-colors num ${
                  statusFilter === st
                    ? 'bg-accent text-accent-ink'
                    : 'bg-paper-2 text-ink-2 hover:bg-paper-3'
                }`}
              >
                {st} {counts[st] !== undefined && `(${counts[st]})`}
              </button>
            ))}
          </div>

          <form onSubmit={handleSearchSubmit} className="flex gap-2 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                type="text"
                aria-label="Search leads"
                placeholder="Search name, email, phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="min-h-[38px] pl-9 pr-3 py-1.5 rounded-[var(--radius-input)] border border-muted bg-paper text-xs text-ink w-56 sm:w-64"
              />
            </div>
            <button type="submit" className="btn-ink btn-ink-sm">
              Search
            </button>
          </form>
        </div>

        {/* Leads Table */}
        <div className="stock-surface overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-xs text-muted">Loading leads…</div>
          ) : leads.length === 0 ? (
            <div className="p-16 text-center text-xs text-muted">
              No enquiry records found matching current criteria.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-paper-2 text-muted font-medium border-b border-rule">
                  <tr>
                    <th className="py-3.5 px-5">Name &amp; contact</th>
                    <th className="py-3.5 px-5">Program of interest</th>
                    <th className="py-3.5 px-5">Experience level</th>
                    <th className="py-3.5 px-5">Status</th>
                    <th className="py-3.5 px-5">Date received</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-paper/70 transition-colors">
                      <td className="py-3.5 px-5">
                        <div className="font-semibold text-ink text-sm">{lead.name}</div>
                        <div className="text-muted mt-0.5">
                          <span>{lead.email}</span>
                          {lead.phone && <span className="ml-2 num">{lead.phone}</span>}
                        </div>
                      </td>

                      <td className="py-3.5 px-5 font-medium text-accent-2">
                        {lead.program_of_interest || 'General Inquiry'}
                      </td>

                      <td className="py-3.5 px-5 text-ink-2">
                        {lead.current_experience}
                      </td>

                      <td className="py-3.5 px-5">
                        <select
                          aria-label={`Status for ${lead.name}`}
                          value={lead.status}
                          onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                          className="min-h-[34px] px-2.5 py-1 rounded-[var(--radius-input)] text-xs font-medium border border-rule bg-paper text-ink"
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Follow-up">Follow-up</option>
                          <option value="Qualified">Qualified</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </td>

                      <td className="py-3.5 px-5 text-muted num">
                        {new Date(lead.created_at).toLocaleDateString()}
                      </td>

                      <td className="py-3.5 px-5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openNotesModal(lead)}
                            className="p-2 rounded-[var(--radius-input)] text-muted hover:text-ink hover:bg-paper-2 transition-colors"
                            title="Notes and follow-up"
                            aria-label={`Notes for ${lead.name}`}
                          >
                            <Edit3 className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(lead.id)}
                            className="p-2 rounded-[var(--radius-input)] text-muted hover:text-error hover:bg-paper-2 transition-colors"
                            title="Delete lead"
                            aria-label={`Delete ${lead.name}`}
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Internal Notes Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-3 sm:p-6 bg-ink/70" onClick={() => setSelectedLead(null)}>
          <div
            className="w-full max-w-lg stock-surface p-5 sm:p-8 space-y-5 max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-modal-title"
          >
            <div>
              <span className="text-xs font-medium text-accent-2 block mb-1">
                Advisory internal log
              </span>
              <h2 id="lead-modal-title" className="text-xl font-semibold text-ink">{selectedLead.name}</h2>
              <p className="text-xs text-muted">{selectedLead.email} · {selectedLead.program_of_interest}</p>
            </div>

            {selectedLead.message && (
              <div className="p-3.5 rounded-[var(--radius-input)] bg-paper-2 border border-rule text-xs text-ink-2">
                <span className="font-semibold text-ink block mb-1">Student’s initial message</span>
                “{selectedLead.message}”
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label htmlFor="lead-advisor" className="block text-xs font-medium text-ink-2 mb-1">
                  Assigned advisor
                </label>
                <input
                  id="lead-advisor"
                  type="text"
                  placeholder="Maya Lin"
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  className="field-input min-h-[40px]"
                />
              </div>

              <div>
                <label htmlFor="lead-date" className="block text-xs font-medium text-ink-2 mb-1">
                  Scheduled follow-up date
                </label>
                <input
                  id="lead-date"
                  type="date"
                  value={followUpDate}
                  onChange={(e) => setFollowUpDate(e.target.value)}
                  className="field-input min-h-[40px]"
                />
              </div>

              <div>
                <label htmlFor="lead-notes" className="block text-xs font-medium text-ink-2 mb-1">
                  Internal notes &amp; conversation summary
                </label>
                <textarea
                  id="lead-notes"
                  rows={4}
                  placeholder="Record summary of consultation, prerequisites verified, student timeline..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="field-input min-h-[6rem] resize-y"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-rule">
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="btn-card btn-card-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveNotes}
                className="btn-ink btn-ink-sm"
              >
                Save record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
