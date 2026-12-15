import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, ArrowLeft, Eye, EyeOff, Save, X } from 'lucide-react';
import { api } from '../../services/api';
import { Program } from '../../types';

export const AdminPrograms: React.FC = () => {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [editingProgram, setEditingProgram] = useState<any | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchPrograms = () => {
    setLoading(true);
    api.getPrograms({ all: true })
      .then(res => {
        if (res.success) setPrograms(res.programs);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPrograms();
  }, []);

  useEffect(() => {
    if (!editingProgram) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEditingProgram(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editingProgram]);

  const handleToggleFeatured = async (p: Program) => {
    try {
      await api.updateProgram(p.id, { featured: !p.featured });
      fetchPrograms();
    } catch (err) {
      console.error(err);
    }
  };

  const handleTogglePublished = async (p: Program) => {
    try {
      await api.updateProgram(p.id, { published: !p.published });
      fetchPrograms();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this program?')) return;
    try {
      await api.deleteProgram(id);
      fetchPrograms();
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenEdit = (p: Program) => {
    setIsNew(false);
    setEditingProgram({
      ...p,
      skills_covered_str: (p.skills_covered || []).join(', '),
      tools_technologies_str: (p.tools_technologies || []).join(', ')
    });
  };

  const handleOpenCreate = () => {
    setIsNew(true);
    setEditingProgram({
      title: '',
      category: 'Artificial Intelligence and Machine Learning',
      level: 'Beginner to Intermediate',
      short_description: '',
      full_overview: '',
      who_is_it_for: ['Motivated learners looking for practical skills'],
      prerequisites: ['Basic computer comfort'],
      learning_objectives: ['Master core architectural fundamentals'],
      skills_covered_str: 'Python, Cloud, Machine Learning',
      tools_technologies_str: 'Python, Docker, Git',
      curriculum_modules: [
        {
          title: 'Module 1: Foundations',
          description: 'Introduction to foundational patterns and labs.',
          topics: ['Development Environment Setup', 'Core Syntax & Tools']
        }
      ],
      sample_projects: [
        {
          title: 'Capstone Production Project',
          description: 'Production-ready engineering application with tests and deployment.',
          tags: ['Python', 'Cloud']
        }
      ],
      learning_methodology: 'Interactive guided labs and milestone project reviews.',
      mentorship_support: 'Weekly mentor office hours and code feedback.',
      assessment_approach: 'Continuous rubric evaluation on project submissions.',
      career_pathways: ['Software Engineer', 'Technical Specialist'],
      placement_support_info: 'Resume coaching and mock technical interview support is provided.',
      learning_format: 'Interactive Online Learning',
      featured: false,
      published: true
    });
  };

  const handleSaveProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProgram) return;

    const payload = {
      ...editingProgram,
      skills_covered: editingProgram.skills_covered_str
        ? editingProgram.skills_covered_str.split(',').map((s: string) => s.trim()).filter(Boolean)
        : [],
      tools_technologies: editingProgram.tools_technologies_str
        ? editingProgram.tools_technologies_str.split(',').map((s: string) => s.trim()).filter(Boolean)
        : []
    };

    try {
      if (isNew) {
        await api.createProgram(payload);
      } else {
        await api.updateProgram(editingProgram.id, payload);
      }
      setEditingProgram(null);
      fetchPrograms();
    } catch (err: any) {
      alert(err.message || 'Error saving program');
    }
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
              Curriculum &amp; programs manager
            </h1>
            <p className="text-sm text-board-muted mt-1">
              Configure track syllabi, learning modules, sample projects, and visibility.
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenCreate}
            className="btn-card btn-card-sm self-start md:self-auto"
          >
            <Plus className="w-4 h-4 text-accent-2" aria-hidden="true" />
            <span>Create new program</span>
          </button>
        </div>
      </section>

      <div className="container-shell pt-8">
        <div className="stock-surface overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-xs text-muted">Loading programs…</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-paper-2 text-muted font-medium border-b border-rule">
                  <tr>
                    <th className="py-3.5 px-5">Program title &amp; category</th>
                    <th className="py-3.5 px-5">Level</th>
                    <th className="py-3.5 px-5">Modules &amp; projects</th>
                    <th className="py-3.5 px-5">Featured</th>
                    <th className="py-3.5 px-5">Published</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {programs.map((p) => (
                    <tr key={p.id} className="hover:bg-paper/70 transition-colors">
                      <td className="py-3.5 px-5">
                        <div className="font-semibold text-ink text-sm">{p.title}</div>
                        <span className="text-xs text-accent-2">{p.category}</span>
                      </td>

                      <td className="py-3.5 px-5 text-ink-2 font-medium">
                        {p.level}
                      </td>

                      <td className="py-3.5 px-5 text-ink-2 num">
                        {p.curriculum_modules?.length || 0} modules, {p.sample_projects?.length || 0} projects
                      </td>

                      <td className="py-3.5 px-5">
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(p)}
                          className={`min-h-[32px] px-2.5 py-1 rounded-[var(--radius-input)] text-xs font-medium border transition-colors ${
                            p.featured
                              ? 'bg-accent text-accent-ink border-accent'
                              : 'bg-paper-2 text-muted border-rule'
                          }`}
                        >
                          {p.featured ? 'Featured' : 'Standard'}
                        </button>
                      </td>

                      <td className="py-3.5 px-5">
                        <button
                          type="button"
                          onClick={() => handleTogglePublished(p)}
                          className={`min-h-[32px] px-2.5 py-1 rounded-[var(--radius-input)] text-xs font-medium border inline-flex items-center gap-1.5 transition-colors ${
                            p.published
                              ? 'bg-paper-2 text-success border-rule'
                              : 'bg-paper-2 text-muted border-rule'
                          }`}
                        >
                          {p.published ? <Eye className="w-3.5 h-3.5" aria-hidden="true" /> : <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />}
                          <span>{p.published ? 'Published' : 'Hidden'}</span>
                        </button>
                      </td>

                      <td className="py-3.5 px-5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            to={`/programs/${p.id}`}
                            target="_blank"
                            className="p-2 rounded-[var(--radius-input)] text-muted hover:text-ink hover:bg-paper-2 transition-colors"
                            title="Preview public page"
                            aria-label={`Preview ${p.title}`}
                          >
                            <Eye className="w-4 h-4" aria-hidden="true" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(p)}
                            className="p-2 rounded-[var(--radius-input)] text-muted hover:text-accent-2 hover:bg-paper-2 transition-colors"
                            title="Edit program"
                            aria-label={`Edit ${p.title}`}
                          >
                            <Edit className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(p.id)}
                            className="p-2 rounded-[var(--radius-input)] text-muted hover:text-error hover:bg-paper-2 transition-colors"
                            title="Delete program"
                            aria-label={`Delete ${p.title}`}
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

      {/* Program Editor Modal */}
      {editingProgram && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-3 sm:p-6 bg-ink/70" onClick={() => setEditingProgram(null)}>
          <div
            className="w-full max-w-3xl stock-surface p-5 sm:p-8 space-y-6 max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="prog-editor-title"
          >
            <div className="flex items-center justify-between border-b border-rule pb-4">
              <div>
                <span className="text-xs font-medium text-accent-2 block">
                  {isNew ? 'New pathway track' : 'Edit program'}
                </span>
                <h2 id="prog-editor-title" className="text-xl font-semibold text-ink">
                  {editingProgram.title || 'Untitled Curriculum'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditingProgram(null)}
                className="p-2 text-muted hover:text-ink rounded-[var(--radius-input)] hover:bg-paper-2 transition-colors"
                aria-label="Close editor"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSaveProgram} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ed-title" className="block font-medium text-ink-2 mb-1">Program title</label>
                  <input
                    id="ed-title"
                    type="text"
                    required
                    value={editingProgram.title}
                    onChange={(e) => setEditingProgram({ ...editingProgram, title: e.target.value })}
                    className="field-input min-h-[40px]"
                  />
                </div>

                <div>
                  <label htmlFor="ed-cat" className="block font-medium text-ink-2 mb-1">Category</label>
                  <select
                    id="ed-cat"
                    value={editingProgram.category}
                    onChange={(e) => setEditingProgram({ ...editingProgram, category: e.target.value })}
                    className="field-input min-h-[40px]"
                  >
                    <option value="Artificial Intelligence and Machine Learning">Artificial Intelligence &amp; ML</option>
                    <option value="Data Science">Data Science</option>
                    <option value="Cloud Computing and DevOps">Cloud Computing &amp; DevOps</option>
                    <option value="Cybersecurity">Cybersecurity</option>
                    <option value="Applied AI Engineer">Applied AI Engineer</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ed-lvl" className="block font-medium text-ink-2 mb-1">Experience level</label>
                  <input
                    id="ed-lvl"
                    type="text"
                    value={editingProgram.level}
                    onChange={(e) => setEditingProgram({ ...editingProgram, level: e.target.value })}
                    placeholder="Beginner to Intermediate"
                    className="field-input min-h-[40px]"
                  />
                </div>

                <div>
                  <label htmlFor="ed-fmt" className="block font-medium text-ink-2 mb-1">Learning format</label>
                  <input
                    id="ed-fmt"
                    type="text"
                    value={editingProgram.learning_format}
                    onChange={(e) => setEditingProgram({ ...editingProgram, learning_format: e.target.value })}
                    placeholder="Interactive Online Learning"
                    className="field-input min-h-[40px]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ed-short" className="block font-medium text-ink-2 mb-1">Short description (catalog cards)</label>
                <textarea
                  id="ed-short"
                  rows={2}
                  required
                  value={editingProgram.short_description}
                  onChange={(e) => setEditingProgram({ ...editingProgram, short_description: e.target.value })}
                  className="field-input min-h-[4.5rem] resize-y"
                />
              </div>

              <div>
                <label htmlFor="ed-full" className="block font-medium text-ink-2 mb-1">Full curriculum overview</label>
                <textarea
                  id="ed-full"
                  rows={4}
                  required
                  value={editingProgram.full_overview}
                  onChange={(e) => setEditingProgram({ ...editingProgram, full_overview: e.target.value })}
                  className="field-input min-h-[6rem] resize-y"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ed-skills" className="block font-medium text-ink-2 mb-1">Skills covered (comma separated)</label>
                  <input
                    id="ed-skills"
                    type="text"
                    value={editingProgram.skills_covered_str}
                    onChange={(e) => setEditingProgram({ ...editingProgram, skills_covered_str: e.target.value })}
                    placeholder="TypeScript, React, Node.js, SQL"
                    className="field-input min-h-[40px]"
                  />
                </div>

                <div>
                  <label htmlFor="ed-tools" className="block font-medium text-ink-2 mb-1">Tools &amp; technologies (comma separated)</label>
                  <input
                    id="ed-tools"
                    type="text"
                    value={editingProgram.tools_technologies_str}
                    onChange={(e) => setEditingProgram({ ...editingProgram, tools_technologies_str: e.target.value })}
                    placeholder="React, Docker, Vite, Git"
                    className="field-input min-h-[40px]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={editingProgram.featured}
                    onChange={(e) => setEditingProgram({ ...editingProgram, featured: e.target.checked })}
                    className="rounded-[var(--radius-input)] accent-accent-2"
                  />
                  <span>Featured on homepage</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={editingProgram.published}
                    onChange={(e) => setEditingProgram({ ...editingProgram, published: e.target.checked })}
                    className="rounded-[var(--radius-input)] accent-accent-2"
                  />
                  <span>Publicly visible</span>
                </label>
              </div>

              <div className="p-3.5 rounded-[var(--radius-input)] bg-paper-2 border border-rule text-xs text-ink-2 leading-relaxed">
                <strong className="text-ink">Compliance reminder:</strong> Astra Pathways policy prohibits displaying course fees, salary statistics, or placement guarantee claims anywhere on the website.
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-rule">
                <button
                  type="button"
                  onClick={() => setEditingProgram(null)}
                  className="btn-card btn-card-sm"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-ink btn-ink-sm">
                  <Save className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Save program</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
