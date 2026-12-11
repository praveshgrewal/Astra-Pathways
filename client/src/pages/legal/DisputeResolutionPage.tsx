import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const DisputeResolutionPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      <section className="desk-surface border-b border-rule py-14 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl space-y-5">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink transition-colors no-underline">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to home</span>
            </Link>
            <h1 className="text-ink">Dispute and Charge Resolution</h1>
            <p className="lead text-ink-2">
              Procedures for resolving student grievances, billing inquiries, and arbitration under Madyan Holdings.
            </p>

            <dl className="pt-6 border-t border-rule grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm m-0">
              <div>
                <dt className="text-xs text-muted">Informal response SLA</dt>
                <dd className="font-semibold text-ink mt-0.5">Within 15 Business Days</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Good-faith period</dt>
                <dd className="font-semibold text-ink mt-0.5">30 Days</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Governing law</dt>
                <dd className="font-semibold text-ink mt-0.5">State of Wyoming, USA</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="container-shell pt-12 space-y-8">
        <div className="max-w-3xl space-y-8">
          {/* Quick Action Banner */}
          <div className="p-6 rounded-[var(--radius-card)] bg-cotton border border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-sm font-semibold text-ink block">
                Have a grievance or billing inquiry?
              </span>
              <p className="text-xs sm:text-sm text-ink-2">
                Submit your dispute directly to Madyan Holdings management and finance for priority review.
              </p>
            </div>
            <Link to="/forms/complaint" className="btn-ink btn-ink-sm shrink-0 whitespace-nowrap">
              Open Dispute Form
            </Link>
          </div>

          <article className="stock-surface p-6 sm:p-12 space-y-10 text-base text-ink-2 leading-[1.65]">
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-ink">
                1. Commitment to Fair &amp; Rapid Resolution
              </h2>
              <p>
                Madyan Holdings (operating Astra Pathways) is dedicated to providing transparent educational services. We believe that open, documented communication can resolve virtually any misunderstanding quickly and equitably before formal administrative or arbitration proceedings become necessary.
              </p>
            </section>

            <section className="space-y-4 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">
                2. Charge Inquiries &amp; Billing Discrepancies
              </h2>
              <div className="pl-4 border-l-2 border-rule-2 bg-paper-2/50 py-3 pr-4 space-y-2.5 text-sm text-ink-2">
                <h3 className="font-semibold text-ink text-base">Before Contacting Your Card Issuer or Bank</h3>
                <p>
                  If you observe an unexpected charge, installment discrepancy, or believe an error occurred on your account, please reach out to us first at <a href="mailto:info@madyanholdings.com" className="text-accent-2 font-medium underline">info@madyanholdings.com</a> or submit an online <Link to="/forms/query" className="text-accent-2 underline font-medium">Query Form</Link>.
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-ink-2">
                  <li>We review billing queries within <strong>24 to 48 hours</strong> and can issue direct corrections immediately.</li>
                  <li>Filing an automated bank chargeback without prior notification often triggers automated administrative freezes on portal access while the bank investigation is pending.</li>
                  <li>Our billing team is empowered to rectify duplicate charges, prorate installments according to our published policy, and correct processing errors promptly.</li>
                </ul>
              </div>
            </section>

            <section className="space-y-4 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">
                3. Informal Dispute Resolution Procedure (Section 14.2)
              </h2>
              <p>
                Before initiating arbitration or filing a formal legal claim, the student and Madyan Holdings must engage in the following mandatory informal resolution process:
              </p>
              <ol className="list-decimal pl-5 space-y-2.5 text-sm sm:text-base text-ink-2">
                <li>
                  <strong className="text-ink">Written Notice:</strong> The student must submit written notice via our online <Link to="/forms/complaint" className="text-accent-2 underline font-medium">Complaint Form</Link> or by emailing <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline font-medium">info@madyanholdings.com</a> containing:
                  <ul className="list-disc pl-5 mt-1.5 space-y-1 text-sm">
                    <li>Full name and enrolled program</li>
                    <li>Date of enrollment</li>
                    <li>Clear description of the dispute and nature of concern</li>
                    <li>Supporting documents, emails, or evidence</li>
                    <li>The specific resolution or remedy requested</li>
                  </ul>
                </li>
                <li>
                  <strong className="text-ink">Initial Response:</strong> Madyan Holdings will acknowledge receipt and provide an initial substantive assessment within <strong>15 business days</strong>.
                </li>
                <li>
                  <strong className="text-ink">30-Day Good-Faith Consultation:</strong> Both parties agree to confer in good faith (via phone, video conference, or email) for a period of <strong>30 calendar days</strong> from notice to achieve an amicable resolution.
                </li>
              </ol>
            </section>

            <section className="space-y-4 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">
                4. Mandatory Binding Arbitration
              </h2>
              <p>
                If an informal resolution is not reached within thirty (30) days, you and Madyan Holdings agree that any unresolved dispute, controversy, or claim shall be settled exclusively by final and binding arbitration. The arbitration shall be administered by the American Arbitration Association (AAA) in accordance with its Consumer Arbitration Rules.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-ink-2">
                <li><strong className="text-ink">Governing Law &amp; Venue:</strong> The arbitration shall be governed by the Federal Arbitration Act (FAA) and the laws of the State of Wyoming, USA. The physical seat of the arbitration shall be Cheyenne, Wyoming, unless both parties mutually agree to conduct proceedings virtually or telephonically.</li>
                <li><strong className="text-ink">Arbitrator Authority:</strong> The arbitrator, and not any federal, state, or local court or agency, shall have exclusive authority to resolve any dispute relating to the interpretation, applicability, enforceability, or formation of this agreement. The arbitrator’s award shall be final, binding, and may be entered as a judgment in any court of competent jurisdiction.</li>
                <li><strong className="text-ink">Costs:</strong> Payment of all filing, administration, and arbitrator fees will be governed by the AAA rules. Each party shall bear its own attorneys’ fees and costs unless the arbitrator awards them otherwise based on statutory provisions.</li>
                <li><strong className="text-ink">Class Action Waiver:</strong> YOU AND MADYAN HOLDINGS AGREE THAT EACH PARTY MAY BRING CLAIMS AGAINST THE OTHER ONLY IN AN INDIVIDUAL CAPACITY, AND NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY PURPORTED CLASS, COLLECTIVE, OR REPRESENTATIVE PROCEEDING. The arbitrator may not consolidate more than one person’s claims, and may not otherwise preside over any form of a representative or class proceeding.</li>
              </ul>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">
                5. 30-Day Opt-Out Right
              </h2>
              <p>
                You have the right to opt out of this mandatory arbitration provision and class action waiver. To do so, you must send a clear, written opt-out notice via email to <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline font-medium">info@madyanholdings.com</a> within thirty (30) calendar days from the date you submit your initial Enrollment Application.
              </p>
              <p className="text-sm text-muted leading-relaxed">
                The opt-out notice must include your full legal name, the email address associated with your enrollment, and a specific statement requesting to opt out of binding arbitration. If you opt out timely, all disputes will be resolved exclusively in the state or federal courts located in the State of Wyoming.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">
                6. Dispute Resolution Contact
              </h2>
              <div className="p-4 rounded-[var(--radius-input)] bg-paper-2 border border-rule text-sm text-ink-2 space-y-1">
                <p><strong className="text-ink">Madyan Holdings Operations &amp; Legal Affairs</strong></p>
                <p>30 N Gould St, STE N, Sheridan, WY, USA - 82801</p>
                <p>Email: <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline">info@madyanholdings.com</a>, Phone: <span className="num">1-307-317-7151</span></p>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
};
