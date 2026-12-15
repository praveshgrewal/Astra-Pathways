import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Shield, ArrowUpRight, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="board-surface text-board-muted border-t border-board-rule pt-16 pb-12">
      <div className="container-shell">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-board-rule">
          {/* Colophon & Contact Block */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3.5 no-underline">
              <div className="w-12 h-12 rounded-[var(--radius-card)] overflow-hidden bg-cotton border border-board-rule flex items-center justify-center shrink-0">
                <img src="/logo.png" alt="Astra Pathways logo" className="w-full h-full object-cover" width={48} height={48} />
              </div>
              <span className="text-2xl font-semibold tracking-tight text-board-type">
                Astra Pathways
              </span>
            </Link>

            <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-[var(--radius-card)] bg-cotton border border-board-rule text-ink">
              <img
                src="/madyan-holdings.png"
                alt="Madyan Holdings"
                className="h-9 w-auto object-contain rounded-[4px]"
                width={80}
                height={36}
              />
              <span className="text-xs font-medium text-ink-2">
                An EdTech Division of <strong className="text-ink">Madyan Holdings LLC</strong>
              </span>
            </div>

            <p className="text-sm text-board-muted leading-relaxed max-w-sm">
              Practical engineering training through hands-on projects, personal mentor code reviews, and structured career preparation.
            </p>

            <dl className="space-y-2.5 text-sm text-board-type pt-1">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-board-muted shrink-0" aria-hidden="true" />
                <dt className="visually-hidden">Email</dt>
                <dd>
                  <a href="mailto:info@madyanholdings.com" className="hover:text-board-type transition-colors">
                    info@madyanholdings.com
                  </a>
                </dd>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-board-muted shrink-0" aria-hidden="true" />
                <dt className="visually-hidden">Phone</dt>
                <dd>
                  <a href="tel:13073177151" className="hover:text-board-type transition-colors num">
                    1-307-317-7151
                  </a>
                </dd>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-board-muted shrink-0 mt-0.5" aria-hidden="true" />
                <dt className="visually-hidden">Address</dt>
                <dd className="text-board-muted">30 N Gould St, STE N, Sheridan, WY, USA - 82801</dd>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-board-muted shrink-0 mt-0.5" aria-hidden="true" />
                <dt className="visually-hidden">Hours</dt>
                <dd className="text-board-muted">Mon to Sun (7 days a week), 9am to 9pm EST</dd>
              </div>
            </dl>
          </div>

          {/* Explore Programs */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-medium text-board-type mb-4">
              Programs
            </h2>
            <ul className="space-y-2.5 text-sm list-none p-0 m-0">
              <li>
                <Link to="/programs?category=Artificial+Intelligence+and+Machine+Learning" className="text-board-muted hover:text-board-type transition-colors">
                  Artificial Intelligence &amp; Machine Learning
                </Link>
              </li>
              <li>
                <Link to="/programs?category=Data+Science" className="text-board-muted hover:text-board-type transition-colors">
                  Data Science &amp; Business Analytics
                </Link>
              </li>
              <li>
                <Link to="/programs?category=Cybersecurity" className="text-board-muted hover:text-board-type transition-colors">
                  Cyber Security
                </Link>
              </li>
              <li>
                <Link to="/programs?category=Cloud+Computing+and+DevOps" className="text-board-muted hover:text-board-type transition-colors">
                  Cloud &amp; DevOps
                </Link>
              </li>
              <li>
                <Link to="/programs?category=Applied+AI+Engineer" className="text-board-muted hover:text-board-type transition-colors">
                  Applied AI Engineer
                </Link>
              </li>
              <li>
                <Link to="/programs?category=Agentic+AI" className="text-board-muted hover:text-board-type transition-colors">
                  Agentic AI
                </Link>
              </li>
              <li className="pt-1">
                <Link to="/programs" className="text-board-type font-medium hover:text-board-type inline-flex items-center gap-1 text-sm transition-colors">
                  <span>View all programs</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Learning & Career */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-medium text-board-type mb-4">
              Learning &amp; career
            </h2>
            <ul className="space-y-2.5 text-sm list-none p-0 m-0">
              <li>
                <Link to="/learning-approach" className="text-board-muted hover:text-board-type transition-colors">
                  How you learn
                </Link>
              </li>
              <li>
                <Link to="/career-support" className="text-board-muted hover:text-board-type transition-colors">
                  Career support
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-board-muted hover:text-board-type transition-colors">
                  Guides &amp; articles
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-board-muted hover:text-board-type transition-colors">
                  Frequently asked questions
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-board-muted hover:text-board-type transition-colors">
                  About our mission
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-board-muted hover:text-board-type transition-colors">
                  Talk to an advisor
                </Link>
              </li>
            </ul>
          </div>

          {/* Portals & Legal */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-medium text-board-type mb-4">
              Portals &amp; legal
            </h2>
            <ul className="space-y-2.5 text-sm list-none p-0 m-0">
              <li>
                <Link to="/student/login" className="text-board-type font-medium hover:text-board-type transition-colors">
                  Student Portal
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="text-board-type font-medium hover:text-board-type transition-colors">
                  Admin Console
                </Link>
              </li>
              <li>
                <Link to="/forms" className="text-board-type font-medium hover:text-board-type underline underline-offset-4 transition-colors">
                  Student Forms Hub (7 forms)
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-board-muted hover:text-board-type transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/refunds" className="text-board-muted hover:text-board-type transition-colors">
                  Refund &amp; Cancellation Policy
                </Link>
              </li>
              <li>
                <Link to="/dispute-resolution" className="text-board-muted hover:text-board-type transition-colors">
                  Dispute &amp; Charge Resolution
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-board-muted hover:text-board-type transition-colors">
                  Privacy Policy &amp; Data Security
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="text-board-muted hover:text-board-type transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Full-Width Regulatory Transparency Notice (aligned to container edges) */}
        <div className="py-6 border-b border-board-rule text-sm text-board-muted leading-relaxed flex items-start gap-3">
          <Shield className="w-4 h-4 text-board-type shrink-0 mt-1" aria-hidden="true" />
          <p className="max-w-none">
            <strong className="text-board-type font-medium">Educational Transparency Notice:</strong> Astra Pathways is operated by Madyan Holdings. We provide practical tech skills training, real hands-on projects, and career preparation. We do not provide job guarantees or guaranteed salaries. Career support includes resume reviews, interview practice, and portfolio coaching. Final job outcomes depend entirely on individual student dedication, skill, and employer hiring requirements.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-board-muted">
          <p>© {new Date().getFullYear()} Astra Pathways, operated by Madyan Holdings.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.linkedin.com/company/madyan-holdings-llc/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Madyan Holdings on LinkedIn"
              title="LinkedIn"
              className="inline-flex items-center justify-center w-11 h-11 text-board-type hover:text-board-type hover:border-board-type rounded-[var(--radius-input)] border border-board-rule bg-board-2 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/astra_pathways26?utm_source=qr&psln=Nm1oNnFtN2VxcXlw"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Astra Pathways on Instagram"
              title="Instagram"
              className="inline-flex items-center justify-center w-11 h-11 text-board-type hover:text-board-type hover:border-board-type rounded-[var(--radius-input)] border border-board-rule bg-board-2 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/share/1Dd89LFKJ1/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Astra Pathways on Facebook"
              title="Facebook"
              className="inline-flex items-center justify-center w-11 h-11 text-board-type hover:text-board-type hover:border-board-type rounded-[var(--radius-input)] border border-board-rule bg-board-2 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
