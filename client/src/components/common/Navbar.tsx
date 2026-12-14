import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut, LayoutDashboard, ChevronRight, MessageSquare } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  onOpenAdvisorModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdvisorModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const location = useLocation();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Programs', href: '/programs' },
    { label: 'Approach', href: '/learning-approach' },
    { label: 'Careers', href: '/career-support' },
    { label: 'Resources', href: '/resources' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-[300] bg-cotton/92 backdrop-blur-md border-b border-rule">
      <div className="container-shell">
        <div className="flex items-center justify-between gap-4 min-h-[72px]">
          {/* Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 no-underline group"
            aria-label="Astra Pathways home"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-[var(--radius-card)] overflow-hidden bg-cotton border border-rule shadow-[var(--shadow-card)] flex items-center justify-center shrink-0">
              <img src="/logo.png" alt="Astra Pathways logo" className="w-full h-full object-cover" width={48} height={48} />
            </div>
            <span className="text-lg sm:text-xl font-semibold tracking-tight text-ink whitespace-nowrap">
              Astra Pathways
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-0.5 2xl:gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-2.5 2xl:px-3 py-2 text-sm font-medium whitespace-nowrap no-underline transition-colors ${
                    active
                      ? 'text-ink'
                      : 'text-muted hover:text-ink link-draw'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute left-2.5 right-2.5 2xl:left-3 2xl:right-3 bottom-0.5 h-0.5 bg-accent" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons & Auth */}
          <div className="hidden xl:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenAdvisorModal}
              className="btn-card btn-card-sm whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5 text-accent-2" aria-hidden="true" />
              <span>Book advisor call</span>
            </button>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link
                  to={isAdmin ? '/admin/dashboard' : '/student/dashboard'}
                  className="btn-ink btn-ink-sm whitespace-nowrap"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isAdmin ? 'Admin panel' : 'Student portal'}</span>
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  title="Sign out"
                  aria-label="Sign out"
                  className="p-2.5 rounded-[var(--radius-input)] text-muted hover:text-error hover:bg-paper-2 transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/student/login"
                  className="px-2.5 2xl:px-3 py-2 rounded-[var(--radius-input)] text-sm font-medium text-muted hover:text-ink transition-colors inline-flex items-center gap-1.5 whitespace-nowrap no-underline"
                >
                  <User className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign in</span>
                </Link>
                <Link
                  to="/programs"
                  className="btn-ink btn-ink-sm whitespace-nowrap"
                >
                  <span>View programs</span>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile & Tablet Actions + Menu Button */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={onOpenAdvisorModal}
              className="hidden sm:inline-flex btn-card btn-card-sm whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5 text-accent-2" aria-hidden="true" />
              <span>Book advisor call</span>
            </button>
            <button
              ref={menuToggleRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-[var(--radius-input)] text-ink hover:bg-paper-2 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center border border-rule"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-sheet"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Full-Width Sheet */}
      {mobileMenuOpen && (
        <div id="mobile-nav-sheet" className="xl:hidden bg-cotton border-b border-rule px-4 sm:px-6 pt-3 pb-6 space-y-4 max-h-[calc(100dvh-73px)] overflow-y-auto overscroll-contain">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-rule">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`py-3.5 text-base font-medium flex items-center justify-between no-underline transition-colors min-h-[48px] ${
                  isActive(link.href) ? 'text-accent-2 font-medium' : 'text-ink'
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-muted" aria-hidden="true" />
              </Link>
            ))}
          </nav>

          <div className="pt-4 border-t border-rule space-y-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdvisorModal();
              }}
              className="btn-card w-full justify-center"
            >
              <MessageSquare className="w-4 h-4 text-accent-2" aria-hidden="true" />
              <span>Book advisor call</span>
            </button>

            {isAuthenticated ? (
              <div className="space-y-2">
                <Link
                  to={isAdmin ? '/admin/dashboard' : '/student/dashboard'}
                  className="btn-ink w-full justify-center"
                >
                  <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
                  <span>{isAdmin ? 'Admin dashboard' : 'Student portal'}</span>
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="w-full text-center text-sm font-medium text-error py-3 rounded-[var(--radius-input)] hover:bg-paper-2 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Sign out ({user?.name})</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Link
                  to="/student/login"
                  className="btn-card w-full justify-center"
                >
                  Sign in
                </Link>
                <Link
                  to="/programs"
                  className="btn-ink w-full justify-center"
                >
                  View programs
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
