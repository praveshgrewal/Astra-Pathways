import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      <section className="desk-surface border-b border-rule py-14 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl space-y-5">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink transition-colors no-underline">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to home</span>
            </Link>
            <h1 className="text-ink">Privacy &amp; Data Security Policy</h1>
            <p className="lead text-ink-2">
              How Madyan Holdings collects, uses, protects, and retains personal student data.
            </p>

            <dl className="pt-6 border-t border-rule grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm m-0">
              <div>
                <dt className="text-xs text-muted">Effective date</dt>
                <dd className="font-semibold text-ink mt-0.5">October 28, 2026</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Privacy contact</dt>
                <dd className="font-semibold text-ink mt-0.5">info@madyanholdings.com</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Commercial data sale</dt>
                <dd className="font-semibold text-success mt-0.5">Strictly Prohibited (Zero Sale)</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="container-shell pt-12">
        <div className="max-w-3xl">
          <article className="stock-surface p-6 sm:p-12 space-y-10 text-base text-ink-2 leading-[1.65]">
            <div className="pl-4 border-l-2 border-rule-2 bg-paper-2/50 py-3 pr-4 text-sm text-ink-2 space-y-1.5">
              <p><strong className="text-ink">Merchant &amp; Operating Company:</strong> Madyan Holdings (operating Astra Pathways)</p>
              <p><strong className="text-ink">Registered Address:</strong> 30 N Gould St, STE N, Sheridan, WY, USA - 82801</p>
              <p><strong className="text-ink">Privacy Contact:</strong> <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline font-medium">info@madyanholdings.com</a></p>
            </div>

            <div className="space-y-8">
              <div className="border-b border-rule pb-3">
                <span className="text-xs font-medium text-accent-2 block">Part I</span>
                <h2 className="text-2xl font-semibold text-ink mt-1">Privacy Policy</h2>
              </div>

              <section className="space-y-3">
                <h3 className="text-lg font-semibold text-ink">1. Information We Collect</h3>
                <p>We may collect the following information:</p>
                <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-ink-2">
                  <li><strong className="text-ink">Identity and contact information:</strong> Name, email address, phone number, mailing address, date of birth, and government-issued identification where required for verification.</li>
                  <li><strong className="text-ink">Enrollment information:</strong> Program selected, cohort, enrollment date, education background, employment history, skills, certifications, and career goals.</li>
                  <li><strong className="text-ink">Payment information:</strong> Payment method, transaction history, invoices, refunds, installment schedule, and financing status. We do not store full card numbers or CVV codes on our systems.</li>
                  <li><strong className="text-ink">Career-support information:</strong> Resume, portfolio links, work samples, job preferences, interview feedback, employer communications, and application-tracking records.</li>
                  <li><strong className="text-ink">Learning information:</strong> Course progress, attendance, assignments, assessments, project submissions, session participation, and support requests.</li>
                  <li><strong className="text-ink">Technical information:</strong> IP address, browser type, device information, pages visited, cookies, and analytics data.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h3 className="text-lg font-semibold text-ink">2. How We Use Information</h3>
                <p>We use personal information to:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-ink-2">
                  <li>Process enrollments, payments, refunds, and installment billing.</li>
                  <li>Deliver training, student support, and career services.</li>
                  <li>Communicate about cohorts, schedules, assignments, payments, and account matters.</li>
                  <li>Provide resume, portfolio, interview, and job-search support.</li>
                  <li>Share student profiles with potential employers <em>only with the student’s documented consent</em>.</li>
                  <li>Improve our programs, website, marketing, and customer experience.</li>
                  <li>Prevent fraud, misuse, and unauthorized access.</li>
                  <li>Comply with legal, tax, accounting, and regulatory obligations.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h3 className="text-lg font-semibold text-ink">3. Legal Basis and Consent</h3>
                <p>We process personal information based on: your consent; performance of our enrollment agreement; legitimate business interests (such as service improvement and fraud prevention); and legal or regulatory obligations.</p>
                <p className="text-sm text-muted">
                  We obtain separate opt-in consent for marketing messages, employer-profile sharing, session recordings, testimonials, and optional data uses. You may withdraw consent for future optional uses by emailing <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline">info@madyanholdings.com</a>.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-lg font-semibold text-ink">4. Sharing of Information</h3>
                <p>We may share personal information with:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-ink-2">
                  <li>Payment processors and Finance Partners to process payments, refunds, and financing.</li>
                  <li>Learning-management, CRM, email, cloud-hosting, communication, and analytics providers.</li>
                  <li>Employers or recruiting partners, only with the student’s explicit authorization.</li>
                  <li>Professional advisers, auditors, insurers, and legal representatives.</li>
                  <li>Government authorities, where required by applicable law.</li>
                  <li>Successors in connection with a merger, acquisition, financing, or asset sale.</li>
                </ul>
                <div className="p-3.5 bg-paper-2 text-success border border-rule rounded-[var(--radius-input)] text-sm font-medium">
                  We do not sell students’ personal information under any circumstances.
                </div>
              </section>

              <section className="space-y-3">
                <h3 className="text-lg font-semibold text-ink">5. Cookies and Tracking</h3>
                <p>
                  We use essential cookies for website security, login, checkout, and fraud prevention. We may also use analytics and marketing cookies to understand website performance and measure campaigns. You may manage cookie preferences through our cookie banner or browser settings.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-lg font-semibold text-ink">6. Data Retention</h3>
                <p>We retain personal information only as long as necessary for the purposes described in this policy:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-ink-2">
                  <li>Enrollment, payment, invoice, and tax records are retained for the period required by applicable law.</li>
                  <li>Learning and career-support data are retained while the student is active and for <strong>24 months</strong> after program completion, unless a longer period is required for legal, dispute, audit, or regulatory purposes.</li>
                  <li>Marketing data are retained until the individual unsubscribes or requests deletion.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h3 className="text-lg font-semibold text-ink">7. Your Privacy Rights</h3>
                <p>Depending on your state or country of residence, you may have rights to:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-ink-2">
                  <li>Request access to your personal information.</li>
                  <li>Request correction of inaccurate information.</li>
                  <li>Request deletion of personal information, subject to legal retention requirements.</li>
                  <li>Request a copy of your data in a portable format.</li>
                  <li>Opt out of marketing communications.</li>
                  <li>Withdraw consent for optional data uses.</li>
                </ul>
                <p className="text-sm text-muted">
                  To exercise these rights, email <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline">info@madyanholdings.com</a>. We may verify your identity before processing the request.
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="text-lg font-semibold text-ink">8. Children’s Privacy</h3>
                <p className="text-sm sm:text-base text-ink-2">
                  Astra Pathways is not directed to children under 13. We do not knowingly collect personal information from children under 13 without verifiable parental consent.
                </p>

                <h3 className="text-lg font-semibold text-ink">9. Data Security</h3>
                <p className="text-sm sm:text-base text-ink-2">
                  We use administrative, technical, and physical safeguards including role-based access controls, MFA for administrative access, encryption in transit (HTTPS/TLS), vendor security reviews, and incident response procedures.
                </p>

                <h3 className="text-lg font-semibold text-ink">10. International Transfers</h3>
                <p className="text-sm sm:text-base text-ink-2">
                  Astra Pathways operates with teams and cloud servers in the United States and abroad. Where personal information is transferred internationally, we use appropriate contractual safeguards.
                </p>
              </section>
            </div>

            <div className="space-y-8 pt-8 border-t border-rule">
              <div className="border-b border-rule pb-3">
                <span className="text-xs font-medium text-accent-2 block">Part II</span>
                <h2 className="text-2xl font-semibold text-ink mt-1">Data Privacy &amp; Security Policy</h2>
                <p className="text-xs text-muted mt-1">Applies to: Employees, contractors, instructors, and vendors handling Astra Pathways data.</p>
              </div>

              <section className="space-y-3">
                <h3 className="text-lg font-semibold text-ink">1. Purpose</h3>
                <p>This policy protects the confidentiality, integrity, and availability of student, employee, partner, and business data handled by Astra Pathways.</p>
              </section>

              <section className="space-y-3">
                <h3 className="text-lg font-semibold text-ink">2. Data Classification</h3>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-ink-2">
                  <li><strong className="text-ink">Public:</strong> Website content, public course descriptions, marketing materials.</li>
                  <li><strong className="text-ink">Internal:</strong> Lead lists, student status, enrollment records, internal reports.</li>
                  <li><strong className="text-ink">Confidential:</strong> Resumes, contact details, payment schedules, assessment records, employer contacts.</li>
                  <li><strong className="text-ink">Restricted:</strong> Government IDs, full payment credentials, background-check information, health-related information, and sensitive student records.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h3 className="text-lg font-semibold text-ink">3. Access Control &amp; Handling Rules</h3>
                <p className="text-sm sm:text-base text-ink-2">
                  Access is granted only on a need-to-know and least-privilege basis. Every team member must use a unique account; shared logins are strictly prohibited. Multi-factor authentication is enforced across administrative systems.
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-ink-2">
                  <li>Student data must be stored only in approved systems (CRM, LMS, payment processor).</li>
                  <li>Card numbers, CVV codes, passwords, and identity documents must never be stored in spreadsheets or unapproved messaging channels.</li>
                  <li>Resumes and identity documents are shared only through secure, access-controlled channels.</li>
                  <li>Student profiles must not be shared with employers without documented consent.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h3 className="text-lg font-semibold text-ink">4. Incident Response &amp; Employee Responsibilities</h3>
                <p className="text-sm sm:text-base text-ink-2">
                  If a data-security incident occurs: 1) Contain the incident and preserve evidence; 2) Notify the Data Protection Lead within 24 hours; 3) Identify affected systems and data types; 4) Assess legal notification requirements; 5) Notify affected individuals and regulators where required; 6) Document cause and remediation.
                </p>
              </section>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
