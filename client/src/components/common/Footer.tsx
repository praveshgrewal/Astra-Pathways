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
            <h3 className="text-sm font-medium text-board-type mb-4">
              Programs
            </h3>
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
            <h3 className="text-sm font-medium text-board-type mb-4">
              Learning &amp; career
            </h3>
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
            <h3 className="text-sm font-medium text-board-type mb-4">
              Portals &amp; legal
            </h3>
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
              className="inline-flex items-center gap-1.5 text-board-type hover:text-board-type font-medium px-3 py-2 rounded-[var(--radius-input)] border border-board-rule bg-board-2 whitespace-nowrap transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://www.instagram.com/astra_pathways26?utm_source=qr&psln=Nm1oNnFtN2VxcXlw"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Astra Pathways on Instagram"
              className="inline-flex items-center gap-1.5 text-board-type hover:text-board-type font-medium px-3 py-2 rounded-[var(--radius-input)] border border-board-rule bg-board-2 whitespace-nowrap transition-colors"
            >
              <span>Instagram</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://www.facebook.com/share/1Dd89LFKJ1/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Astra Pathways on Facebook"
              className="inline-flex items-center gap-1.5 text-board-type hover:text-board-type font-medium px-3 py-2 rounded-[var(--radius-input)] border border-board-rule bg-board-2 whitespace-nowrap transition-colors"
            >
              <span>Facebook</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
