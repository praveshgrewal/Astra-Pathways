import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Lock, Mail, AlertCircle, KeyRound } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminLoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      const user = await login({ email, password });
      if (user.role !== 'admin') {
        throw new Error('Access denied. Administrator privileges required.');
      }
      navigate('/admin/dashboard');
    } catch (err: any) {
      setErrorMessage(err.message || 'Invalid administrative credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoAdminFill = async () => {
    setEmail('admin@madyanholdings.com');
    setPassword('AdminPass123!');
    setLoading(true);
    setErrorMessage('');
    try {
      await login({
        email: 'admin@madyanholdings.com',
        password: 'AdminPass123!'
      });
      navigate('/admin/dashboard');
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed admin login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen desk-surface text-ink flex flex-col justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center mb-8 space-y-3">
        <Link to="/" className="inline-flex items-center gap-3 no-underline">
          <div className="w-10 h-10 rounded-[var(--radius-card)] overflow-hidden bg-cotton border border-rule flex items-center justify-center">
            <img src="/logo.png" alt="Astra Pathways logo" className="w-full h-full object-cover" width={40} height={40} />
          </div>
          <span className="text-xl font-semibold tracking-tight text-ink">
            Astra Pathways
          </span>
        </Link>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[var(--radius-input)] text-xs font-medium bg-cotton text-ink-2 border border-rule">
          <Shield className="w-3.5 h-3.5 text-accent-2" aria-hidden="true" />
          <span>Operations Console</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-ink mx-auto">
          Administrative portal
        </h1>
        <p className="text-xs sm:text-sm text-muted">
          Restricted access for academic administrators and content managers
        </p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="stock-surface py-8 px-6 sm:px-10 space-y-6">
          <div className="pb-5 border-b border-rule space-y-2.5">
            <div className="flex items-center justify-between text-xs text-ink-2">
              <span className="font-medium text-ink">Authorized testing account</span>
              <span className="text-muted">Pre-seeded admin</span>
            </div>
            <button
              type="button"
              onClick={handleDemoAdminFill}
              disabled={loading}
              className="btn-card btn-card-sm w-full justify-center whitespace-nowrap"
            >
              <KeyRound className="w-3.5 h-3.5 text-accent-2" aria-hidden="true" />
              <span>Sign in as Administrator</span>
            </button>
          </div>

          {errorMessage && (
            <div className="p-3.5 rounded-[var(--radius-input)] bg-paper-2 border border-error flex items-center gap-2.5 text-xs text-error" role="alert">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="adm-email" className="block text-xs font-medium text-ink-2 mb-1.5">
                Administrator email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  id="adm-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="admin@madyanholdings.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="field-input pl-10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="adm-pass" className="block text-xs font-medium text-ink-2 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  id="adm-pass"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="field-input pl-10"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              aria-busy={loading}
              className="btn-ink w-full justify-center whitespace-nowrap"
            >
              {loading ? (
                <span>Signing in…</span>
              ) : (
                <span>Sign in</span>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-rule text-center text-xs text-muted">
            <span>Looking for student courses? </span>
            <Link to="/student/login" className="text-ink hover:text-accent-2 underline font-medium">
              Student Portal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
