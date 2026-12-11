import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const CookiesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      <section className="desk-surface border-b border-rule py-14 sm:py-16">
        <div className="container-shell">
          <div className="max-w-3xl space-y-4">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink transition-colors no-underline">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to home</span>
            </Link>
            <h1 className="text-ink">Cookie Policy</h1>
            <p className="text-sm text-muted">Last updated: October 2026</p>
          </div>
        </div>
      </section>

      <div className="container-shell pt-12">
        <article className="stock-surface p-6 sm:p-12 max-w-3xl space-y-8 text-base text-ink-2 leading-[1.65]">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-ink">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files stored on your browser or device when you navigate web applications. They allow websites to remember user preferences, maintain authenticated sessions, and measure platform responsiveness.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-rule">
            <h2 className="text-xl font-semibold text-ink">2. Cookies We Use</h2>
            <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-base text-ink-2">
              <li>
                <strong className="text-ink font-semibold">Essential Cookies:</strong> Required to authenticate users and enable secure portal navigation. Disabling these prevents login.
              </li>
              <li>
                <strong className="text-ink font-semibold">Functional Preferences:</strong> Store dismissal states for announcements and active learning dashboard configurations.
              </li>
              <li>
                <strong className="text-ink font-semibold">Anonymous Performance Telemetry:</strong> Help us measure page response times and fix broken routes without identifying individual users.
              </li>
            </ul>
          </section>

          <section className="space-y-3 pt-6 border-t border-rule">
            <h2 className="text-xl font-semibold text-ink">3. Managing Cookies</h2>
            <p>
              You can configure your browser to decline or clear cookies at any time. Note that clearing authentication tokens will require signing in again to access the student portal or admin console.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
};
