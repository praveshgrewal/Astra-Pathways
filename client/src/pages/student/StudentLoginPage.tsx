import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Lock, Mail, Phone, ArrowRight, AlertCircle, BookOpen, Layers } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Program } from '../../types';
import { DocumentUploadField, UploadedDocumentItem } from '../../components/common/DocumentUploadField';
import { OFFERED_DOMAINS, PROGRAM_TRACKS } from '../../constants/catalogOptions';

export const StudentLoginPage: React.FC = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedTrack, setSelectedTrack] = useState<string>(PROGRAM_TRACKS[0].value);
  const [selectedCategory, setSelectedCategory] = useState<string>(OFFERED_DOMAINS[0].category);
  const [programId, setProgramId] = useState('ai-and-machine-learning-learners');
  const [bio, setBio] = useState('');
  const [uploadedDocs, setUploadedDocs] = useState<UploadedDocumentItem[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.getPrograms()
      .then((res) => {
        if (res.success && Array.isArray(res.programs) && res.programs.length > 0) {
          setPrograms(res.programs);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const isScale = selectedTrack.toLowerCase().includes('skill-to-scale');
    const match = programs.find((p) => {
      const pIsScale =
        p.level.toLowerCase().includes('skill-to-scale') || p.id.includes('skill-to-scale');
      return p.category === selectedCategory && pIsScale === isScale;
    });
    if (match) {
      setProgramId(match.id);
    }
  }, [selectedTrack, selectedCategory, programs]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      if (isRegister) {
        const docsNote =
          uploadedDocs.length > 0
            ? `\n\nAttached Documents: ${uploadedDocs.map((d) => `${d.original_name} (${d.url})`).join(', ')}`
            : '';
        await register({ name, email, password, phone, program_id: programId, bio: `${bio}${docsNote}`.trim() });
      } else {
        await login({ email, password });
      }
      navigate('/student/dashboard');
    } catch (err: any) {
      setErrorMessage(err.message || 'Authentication failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen desk-surface text-ink flex flex-col justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-8 space-y-3">
        <Link to="/" className="inline-flex items-center gap-3.5 no-underline">
          <div className="w-12 h-12 rounded-[var(--radius-card)] overflow-hidden bg-cotton border border-rule flex items-center justify-center shadow-[var(--shadow-card)]">
            <img src="/logo.png" alt="Astra Pathways logo" className="w-full h-full object-cover" width={48} height={48} />
          </div>
          <div className="text-left">
            <span className="block text-2xl font-semibold tracking-tight text-ink leading-tight">
              Astra Pathways
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted mt-0.5">
              <img src="/madyan-holdings.png" alt="Madyan Holdings" className="h-4 w-auto object-contain rounded-[3px]" width={32} height={16} />
              <span>by Madyan Holdings</span>
            </span>
          </div>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-semibold text-ink mx-auto">
          {isRegister ? 'Create your student account' : 'Student learning portal'}
        </h1>
        <p className="text-sm text-ink-2">
          {isRegister
            ? 'Access practical curricula, milestone projects, and learning resources.'
            : 'Sign in to access your enrolled programs, progress, and assignments.'}
        </p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="stock-surface py-8 px-6 sm:px-10 space-y-6">
          {/* Toggle Tab */}
          <div className="groove-well p-1.5 grid grid-cols-2 gap-1.5" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={!isRegister}
              onClick={() => { setIsRegister(false); setErrorMessage(''); }}
              className={`min-h-[40px] text-xs font-medium rounded-[var(--radius-card)] transition-colors ${
                !isRegister ? 'bg-cotton text-ink shadow-[var(--shadow-card)]' : 'text-muted hover:text-ink'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isRegister}
              onClick={() => { setIsRegister(true); setErrorMessage(''); }}
              className={`min-h-[40px] text-xs font-medium rounded-[var(--radius-card)] transition-colors ${
                isRegister ? 'bg-cotton text-ink shadow-[var(--shadow-card)]' : 'text-muted hover:text-ink'
              }`}
            >
              Register
            </button>
          </div>

          {errorMessage && (
            <div className="p-3.5 rounded-[var(--radius-input)] bg-paper-2 border border-error flex items-center gap-2.5 text-xs text-error" role="alert">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label htmlFor="stu-name" className="block text-xs font-medium text-ink-2 mb-1.5">
                  Full name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                  <input
                    id="stu-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="field-input pl-10"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="stu-email" className="block text-xs font-medium text-ink-2 mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  id="stu-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="field-input pl-10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="stu-pass" className="block text-xs font-medium text-ink-2 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  id="stu-pass"
                  type="password"
                  required
                  autoComplete={isRegister ? 'new-password' : 'current-password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="field-input pl-10"
                />
              </div>
            </div>

            {isRegister && (
              <>
                <div>
                  <label htmlFor="stu-phone" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Phone number (optional)
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      id="stu-phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="field-input pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="stu-track" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Program track
                  </label>
                  <div className="relative">
                    <Layers className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <select
                      id="stu-track"
                      value={selectedTrack}
                      onChange={(e) => setSelectedTrack(e.target.value)}
                      className="field-input pl-10"
                    >
                      {PROGRAM_TRACKS.map((t) => (
                        <option key={t.value} value={t.value}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="stu-program" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Offered domain
                  </label>
                  <div className="relative">
                    <BookOpen className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <select
                      id="stu-program"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="field-input pl-10"
                    >
                      {OFFERED_DOMAINS.map((d) => (
                        <option key={d.category} value={d.category}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="stu-bio" className="block text-xs font-medium text-ink-2 mb-1.5">
                    Learning background or goal (optional)
                  </label>
                  <textarea
                    id="stu-bio"
                    rows={2}
                    placeholder="Current role, prior experience, or target career track..."
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="field-input min-h-[4.5rem] resize-y"
                  />
                </div>

                <DocumentUploadField
                  value={uploadedDocs}
                  onChange={setUploadedDocs}
                  label="Upload resume or verification documents (optional)"
                  helperText="Attach CV, ID, or academic transcripts (PDF, PNG, JPG, DOC/DOCX)."
                  compact
                />
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              aria-busy={loading}
              className="btn-ink w-full justify-center"
            >
              {loading ? (
                <span>{isRegister ? 'Creating account…' : 'Signing in…'}</span>
              ) : (
                <>
                  <span>{isRegister ? 'Create student account' : 'Sign in to portal'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-rule text-center text-xs text-muted">
            <span>Are you a platform administrator? </span>
            <Link to="/admin/login" className="text-ink hover:text-accent-2 underline font-medium">
              Admin Console
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
