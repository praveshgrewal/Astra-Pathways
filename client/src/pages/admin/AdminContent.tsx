import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Plus, Edit, Trash2, ArrowLeft, HelpCircle, Megaphone } from 'lucide-react';
import { api } from '../../services/api';
import { Blog, FAQ, Announcement } from '../../types';

export const AdminContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'announcements' | 'blogs' | 'faqs'>('announcements');
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingAnnouncement, setEditingAnnouncement] = useState<any | null>(null);
  const [editingBlog, setEditingBlog] = useState<any | null>(null);
  const [editingFaq, setEditingFaq] = useState<any | null>(null);

  const fetchContent = () => {
    setLoading(true);
    Promise.all([
      api.getAnnouncements(true),
      api.getBlogs({ all: true }),
      api.getFaqs()
    ]).then(([annRes, blogRes, faqRes]) => {
      if (annRes.success) setAnnouncements(annRes.announcements);
      if (blogRes.success) setBlogs(blogRes.blogs);
      if (faqRes.success) setFaqs(faqRes.faqs);
    }).catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchContent();
  }, []);

  useEffect(() => {
    if (!editingAnnouncement && !editingBlog && !editingFaq) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setEditingAnnouncement(null);
        setEditingBlog(null);
        setEditingFaq(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editingAnnouncement, editingBlog, editingFaq]);

  const handleToggleAnnActive = async (ann: Announcement) => {
    try {
      await api.updateAnnouncement(ann.id, { is_active: !ann.is_active });
      fetchContent();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAnnouncement) return;
    try {
      if (editingAnnouncement.id) {
        await api.updateAnnouncement(editingAnnouncement.id, editingAnnouncement);
      } else {
        await api.createAnnouncement(editingAnnouncement);
      }
      setEditingAnnouncement(null);
      fetchContent();
    } catch (err: any) {
      alert(err.message || 'Error saving announcement');
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!window.confirm('Delete this article?')) return;
    try {
      await api.deleteBlog(id);
      fetchContent();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog) return;
    const payload = {
      ...editingBlog,
      tags: editingBlog.tags_str ? editingBlog.tags_str.split(',').map((s: string) => s.trim()).filter(Boolean) : []
    };

    try {
      if (editingBlog.id) {
        await api.updateBlog(editingBlog.id, payload);
      } else {
        await api.createBlog(payload);
      }
      setEditingBlog(null);
      fetchContent();
    } catch (err: any) {
      alert(err.message || 'Error saving blog');
    }
  };

  const handleDeleteFaq = async (id: string) => {
    if (!window.confirm('Delete this FAQ entry?')) return;
    try {
      await api.deleteFaq(id);
      fetchContent();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFaq) return;
    try {
      if (editingFaq.id) {
        await api.updateFaq(editingFaq.id, editingFaq);
      } else {
        await api.createFaq(editingFaq);
      }
      setEditingFaq(null);
      fetchContent();
    } catch (err: any) {
      alert(err.message || 'Error saving FAQ');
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
            Content &amp; knowledgebase management
          </h1>
          <p className="text-sm text-board-muted mt-1">
            Maintain top announcement banners, educational articles, and FAQ knowledgebase.
          </p>
        </div>
      </section>

      <div className="container-shell pt-8 space-y-6">
        <div className="flex border-b border-rule overflow-x-auto" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'announcements'}
            onClick={() => setActiveTab('announcements')}
            className={`py-3 px-5 text-xs font-medium border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
              activeTab === 'announcements'
                ? 'border-accent-2 text-ink'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            <Megaphone className="w-4 h-4" aria-hidden="true" />
            <span>Announcements bar</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'blogs'}
            onClick={() => setActiveTab('blogs')}
            className={`py-3 px-5 text-xs font-medium border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
              activeTab === 'blogs'
                ? 'border-accent-2 text-ink'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Educational articles</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'faqs'}
            onClick={() => setActiveTab('faqs')}
            className={`py-3 px-5 text-xs font-medium border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
              activeTab === 'faqs'
                ? 'border-accent-2 text-ink'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            <span>FAQ knowledgebase</span>
          </button>
        </div>

        {loading ? (
          <div className="p-12 text-center text-xs text-muted">Loading content…</div>
        ) : (
          <>
            {/* TAB 1: ANNOUNCEMENTS */}
            {activeTab === 'announcements' && (
              <div className="space-y-4">
                <div className="flex flex-wrap justify-between items-center gap-3">
                  <p className="text-xs text-muted">The latest active announcement appears at the top of all website pages.</p>
                  <button
                    type="button"
                    onClick={() => setEditingAnnouncement({ title: '', badge: 'New Update', link_url: '/programs', is_active: 1 })}
                    className="btn-ink btn-ink-sm"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add announcement</span>
                  </button>
                </div>

                <div className="stock-surface overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-paper-2 text-muted font-medium border-b border-rule">
                        <tr>
                          <th className="py-3.5 px-5">Badge &amp; title</th>
                          <th className="py-3.5 px-5">Link URL</th>
                          <th className="py-3.5 px-5">Status</th>
                          <th className="py-3.5 px-5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-rule">
                        {announcements.map((ann) => (
                          <tr key={ann.id} className="hover:bg-paper/70 transition-colors">
                            <td className="py-3.5 px-5">
                              <span className="text-xs font-medium text-accent-2 bg-paper-2 px-2 py-0.5 rounded-[var(--radius-input)] border border-rule mr-2">
                                {ann.badge}
                              </span>
                              <span className="font-semibold text-ink">{ann.title}</span>
                            </td>
                            <td className="py-3.5 px-5 text-muted">{ann.link_url || 'None'}</td>
                            <td className="py-3.5 px-5">
                              <button
                                type="button"
                                onClick={() => handleToggleAnnActive(ann)}
                                className={`min-h-[32px] px-2.5 py-1 rounded-[var(--radius-input)] text-xs font-medium border transition-colors ${
                                  ann.is_active ? 'bg-paper-2 text-success border-rule' : 'bg-paper-2 text-muted border-rule'
                                }`}
                              >
                                {ann.is_active ? 'Active' : 'Inactive'}
                              </button>
                            </td>
                            <td className="py-3.5 px-5 text-right">
                              <button
                                type="button"
                                onClick={() => setEditingAnnouncement(ann)}
                                className="p-2 rounded-[var(--radius-input)] text-muted hover:text-ink hover:bg-paper-2 transition-colors"
                                aria-label={`Edit ${ann.title}`}
                              >
                                <Edit className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: BLOGS */}
            {activeTab === 'blogs' && (
              <div className="space-y-4">
                <div className="flex flex-wrap justify-between items-center gap-3">
                  <p className="text-xs text-muted">Publish guides, technical tutorials, and career roadmaps.</p>
                  <button
                    type="button"
                    onClick={() => setEditingBlog({
                      title: '',
                      category: 'Career Guidance',
                      read_time: '5 min read',
                      summary: '',
                      content: '',
                      author_name: 'Academic Strategy Team',
                      author_role: 'Curriculum & Pedagogy',
                      tags_str: 'Skill Development, Career Growth',
                      published: true
                    })}
                    className="btn-ink btn-ink-sm"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>New article</span>
                  </button>
                </div>

                <div className="stock-surface overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-paper-2 text-muted font-medium border-b border-rule">
                        <tr>
                          <th className="py-3.5 px-5">Title &amp; category</th>
                          <th className="py-3.5 px-5">Author</th>
                          <th className="py-3.5 px-5">Read time</th>
                          <th className="py-3.5 px-5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-rule">
                        {blogs.map((b) => (
                          <tr key={b.id} className="hover:bg-paper/70 transition-colors">
                            <td className="py-3.5 px-5">
                              <span className="font-semibold text-ink text-sm block">{b.title}</span>
                              <span className="text-xs text-accent-2">{b.category}</span>
                            </td>
                            <td className="py-3.5 px-5 text-ink-2 font-medium">{b.author_name}</td>
                            <td className="py-3.5 px-5 text-muted num">{b.read_time}</td>
                            <td className="py-3.5 px-5 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setEditingBlog({ ...b, tags_str: (b.tags || []).join(', ') })}
                                  className="p-2 rounded-[var(--radius-input)] text-muted hover:text-ink hover:bg-paper-2 transition-colors"
                                  aria-label={`Edit ${b.title}`}
                                >
                                  <Edit className="w-4 h-4" aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteBlog(b.id)}
                                  className="p-2 rounded-[var(--radius-input)] text-muted hover:text-error hover:bg-paper-2 transition-colors"
                                  aria-label={`Delete ${b.title}`}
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
                </div>
              </div>
            )}

            {/* TAB 3: FAQS */}
            {activeTab === 'faqs' && (
              <div className="space-y-4">
                <div className="flex flex-wrap justify-between items-center gap-3">
                  <p className="text-xs text-muted">Provide transparent answers to common student inquiries.</p>
                  <button
                    type="button"
                    onClick={() => setEditingFaq({ category: 'General Queries', question: '', answer: '', order_num: 0 })}
                    className="btn-ink btn-ink-sm"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add FAQ</span>
                  </button>
                </div>

                <div className="stock-surface overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-paper-2 text-muted font-medium border-b border-rule">
                        <tr>
                          <th className="py-3.5 px-5">Category</th>
                          <th className="py-3.5 px-5">Question</th>
                          <th className="py-3.5 px-5">Answer preview</th>
                          <th className="py-3.5 px-5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-rule">
                        {faqs.map((f) => (
                          <tr key={f.id} className="hover:bg-paper/70 transition-colors">
                            <td className="py-3.5 px-5 font-medium text-accent-2">{f.category}</td>
                            <td className="py-3.5 px-5 font-semibold text-ink max-w-xs">{f.question}</td>
                            <td className="py-3.5 px-5 text-muted max-w-md truncate">{f.answer}</td>
                            <td className="py-3.5 px-5 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setEditingFaq(f)}
                                  className="p-2 rounded-[var(--radius-input)] text-muted hover:text-ink hover:bg-paper-2 transition-colors"
                                  aria-label={`Edit ${f.question}`}
                                >
                                  <Edit className="w-4 h-4" aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteFaq(f.id)}
                                  className="p-2 rounded-[var(--radius-input)] text-muted hover:text-error hover:bg-paper-2 transition-colors"
                                  aria-label={`Delete ${f.question}`}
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
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Edit Announcement Modal */}
      {editingAnnouncement && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-3 sm:p-6 bg-ink/70" onClick={() => setEditingAnnouncement(null)}>
          <div className="w-full max-w-md stock-surface p-5 sm:p-6 space-y-4 max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <h3 className="text-lg font-semibold text-ink">Configure announcement</h3>
            <form onSubmit={handleSaveAnnouncement} className="space-y-3 text-xs">
              <div>
                <label htmlFor="ann-badge" className="block font-medium text-ink-2 mb-1">Badge text</label>
                <input
                  id="ann-badge"
                  type="text"
                  required
                  value={editingAnnouncement.badge}
                  onChange={(e) => setEditingAnnouncement({ ...editingAnnouncement, badge: e.target.value })}
                  className="field-input min-h-[40px]"
                />
              </div>
              <div>
                <label htmlFor="ann-msg" className="block font-medium text-ink-2 mb-1">Announcement message</label>
                <input
                  id="ann-msg"
                  type="text"
                  required
                  value={editingAnnouncement.title}
                  onChange={(e) => setEditingAnnouncement({ ...editingAnnouncement, title: e.target.value })}
                  className="field-input min-h-[40px]"
                />
              </div>
              <div>
                <label htmlFor="ann-url" className="block font-medium text-ink-2 mb-1">Link URL</label>
                <input
                  id="ann-url"
                  type="text"
                  value={editingAnnouncement.link_url}
                  onChange={(e) => setEditingAnnouncement({ ...editingAnnouncement, link_url: e.target.value })}
                  className="field-input min-h-[40px]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setEditingAnnouncement(null)} className="btn-card btn-card-sm">
                  Cancel
                </button>
                <button type="submit" className="btn-ink btn-ink-sm">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Blog Modal */}
      {editingBlog && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-3 sm:p-6 bg-ink/70" onClick={() => setEditingBlog(null)}>
          <div className="w-full max-w-2xl stock-surface p-5 sm:p-8 space-y-4 max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <h3 className="text-lg font-semibold text-ink">Configure educational article</h3>
            <form onSubmit={handleSaveBlog} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="blg-title" className="block font-medium text-ink-2 mb-1">Article title</label>
                  <input
                    id="blg-title"
                    type="text"
                    required
                    value={editingBlog.title}
                    onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                    className="field-input min-h-[40px]"
                  />
                </div>
                <div>
                  <label htmlFor="blg-cat" className="block font-medium text-ink-2 mb-1">Category</label>
                  <input
                    id="blg-cat"
                    type="text"
                    required
                    value={editingBlog.category}
                    onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                    className="field-input min-h-[40px]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="blg-sum" className="block font-medium text-ink-2 mb-1">Summary quote</label>
                <input
                  id="blg-sum"
                  type="text"
                  required
                  value={editingBlog.summary}
                  onChange={(e) => setEditingBlog({ ...editingBlog, summary: e.target.value })}
                  className="field-input min-h-[40px]"
                />
              </div>

              <div>
                <label htmlFor="blg-content" className="block font-medium text-ink-2 mb-1">Article content (Markdown supported)</label>
                <textarea
                  id="blg-content"
                  rows={8}
                  required
                  value={editingBlog.content}
                  onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                  className="field-input font-mono text-xs min-h-[10rem] resize-y"
                />
              </div>

              <div>
                <label htmlFor="blg-tags" className="block font-medium text-ink-2 mb-1">Tags (comma separated)</label>
                <input
                  id="blg-tags"
                  type="text"
                  value={editingBlog.tags_str}
                  onChange={(e) => setEditingBlog({ ...editingBlog, tags_str: e.target.value })}
                  className="field-input min-h-[40px]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setEditingBlog(null)} className="btn-card btn-card-sm">
                  Cancel
                </button>
                <button type="submit" className="btn-ink btn-ink-sm">
                  Save article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit FAQ Modal */}
      {editingFaq && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-3 sm:p-6 bg-ink/70" onClick={() => setEditingFaq(null)}>
          <div className="w-full max-w-lg stock-surface p-5 sm:p-6 space-y-4 max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <h3 className="text-lg font-semibold text-ink">Configure FAQ entry</h3>
            <form onSubmit={handleSaveFaq} className="space-y-3 text-xs">
              <div>
                <label htmlFor="faq-cat" className="block font-medium text-ink-2 mb-1">Category</label>
                <select
                  id="faq-cat"
                  value={editingFaq.category}
                  onChange={(e) => setEditingFaq({ ...editingFaq, category: e.target.value })}
                  className="field-input min-h-[40px]"
                >
                  <option value="Programs">Programs</option>
                  <option value="Admissions">Admissions</option>
                  <option value="Curriculum">Curriculum</option>
                  <option value="Learning Support">Learning Support</option>
                  <option value="Projects">Projects</option>
                  <option value="Career Guidance">Career Guidance</option>
                  <option value="General Queries">General Queries</option>
                </select>
              </div>

              <div>
                <label htmlFor="faq-q" className="block font-medium text-ink-2 mb-1">Question</label>
                <input
                  id="faq-q"
                  type="text"
                  required
                  value={editingFaq.question}
                  onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                  className="field-input min-h-[40px]"
                />
              </div>

              <div>
                <label htmlFor="faq-a" className="block font-medium text-ink-2 mb-1">Answer</label>
                <textarea
                  id="faq-a"
                  rows={4}
                  required
                  value={editingFaq.answer}
                  onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                  className="field-input min-h-[6rem] resize-y"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setEditingFaq(null)} className="btn-card btn-card-sm">
                  Cancel
                </button>
                <button type="submit" className="btn-ink btn-ink-sm">
                  Save FAQ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
