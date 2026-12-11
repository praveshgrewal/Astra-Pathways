import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      <section className="desk-surface border-b border-rule py-14 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl space-y-5">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink transition-colors no-underline">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to home</span>
            </Link>
            <h1 className="text-ink">Terms and Conditions</h1>
            <p className="lead text-ink-2">
              Terms governing Madyan Holdings programs, portal access, and career services.
            </p>

            <dl className="pt-6 border-t border-rule grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm m-0">
              <div>
                <dt className="text-xs text-muted">Effective date</dt>
                <dd className="font-semibold text-ink mt-0.5">October 28, 2026</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Operating entity</dt>
                <dd className="font-semibold text-ink mt-0.5">Madyan Holdings</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Jurisdiction</dt>
                <dd className="font-semibold text-ink mt-0.5">State of Wyoming, USA</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="container-shell pt-12 space-y-8">
        <div className="max-w-3xl space-y-8">
          {/* Quick Navigation & Form Action Bar */}
          <div className="bg-cotton p-6 rounded-[var(--radius-card)] border border-rule flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-sm font-semibold text-ink block">
                Student Rights &amp; Forms Center
              </span>
              <p className="text-xs sm:text-sm text-ink-2">
                Submit a formal cancellation, refund request, or dispute under these Terms.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link to="/forms/cancellation" className="btn-card btn-card-sm">
                Cancellation Form
              </Link>
              <Link to="/forms/refund" className="btn-card btn-card-sm">
                Refund Form
              </Link>
              <Link to="/forms/complaint" className="btn-ink btn-ink-sm">
                Complaint / Dispute Form
              </Link>
            </div>
          </div>

          <article className="stock-surface p-6 sm:p-12 space-y-10 text-base text-ink-2 leading-[1.65]">
            <div className="pl-4 border-l-2 border-rule-2 bg-paper-2/50 py-3 pr-4 text-sm text-ink-2 space-y-1.5">
              <p><strong className="text-ink">Merchant &amp; Operating Company:</strong> Madyan Holdings (operating Astra Pathways)</p>
              <p><strong className="text-ink">Website:</strong> https://madyanholdings.com</p>
              <p><strong className="text-ink">Registered Address:</strong> 30 N Gould St, STE N, Sheridan, WY, USA - 82801</p>
              <p><strong className="text-ink">Support &amp; Inquiries Email:</strong> <a href="mailto:info@madyanholdings.com" className="text-accent-2 font-medium underline">info@madyanholdings.com</a></p>
              <p className="pt-2 text-muted border-t border-rule">
                These Terms and Conditions (“Terms”) govern your access to and use of Madyan Holdings website, learning platform, programs, career-support services, and related offerings (operating as Astra Pathways). By accessing the website, creating an account, enrolling in a program, making a payment, or using any service, you agree to these Terms, our <Link to="/privacy" className="text-accent-2 underline">Privacy Policy</Link>, and our <Link to="/refunds" className="text-accent-2 underline">Refund and Cancellation Policy</Link>.
              </p>
            </div>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-ink">1. About Madyan Holdings &amp; Astra Pathways</h2>
              <p>
                Madyan Holdings is an education, training, and career-support company operating Astra Pathways. We provide practical training, mentorship, portfolio development, career-support services, employer-outreach assistance, and related services in high-demand technology fields, including Cybersecurity, Artificial Intelligence, Data Science, and Cloud Computing &amp; DevOps.
              </p>
              <p className="font-medium text-ink pl-4 border-l-2 border-accent-2 py-1">
                Madyan Holdings and Astra Pathways are not employers, staffing agencies guaranteeing employment, immigration consultants, law firms, or financial institutions.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">2. Eligibility</h2>
              <p>
                You must be at least 18 years old to enroll independently. If you are under 18, a parent or legal guardian must review and accept these Terms and complete the enrollment process on your behalf.
              </p>
              <p>
                Astra Pathways does not knowingly collect personal information from children under 13 without verifiable parental consent in accordance with COPPA regulations.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">3. Program Access</h2>
              <p>Upon successful enrollment and payment, Astra Pathways will provide access to the selected program, subject to the following:</p>
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-ink-2">
                <li>Access is personal, non-transferable, and limited exclusively to the enrolled student.</li>
                <li>Access begins on the cohort start date or the date login credentials are issued, whichever is earlier.</li>
                <li>Astra Pathways may modify course content, instructors, schedules, tools, delivery format, or support processes where reasonably necessary to maintain educational quality and relevance.</li>
                <li>Astra Pathways may pause access if a payment is overdue under the applicable payment plan.</li>
                <li>Astra Pathways may suspend or terminate access for fraud, misuse, harassment, non-payment, academic dishonesty, or material breach of these Terms.</li>
              </ul>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">4. No Employment Guarantee</h2>
              <div className="pl-4 border-l-2 border-rule-2 py-1 space-y-2 text-sm sm:text-base">
                <p className="font-medium text-ink">
                  Astra Pathways provides training and career-support services. We do not guarantee employment, a job offer, income, salary level, interview invitation, internship conversion, visa sponsorship, immigration benefit, or any specific career outcome.
                </p>
                <p className="text-ink-2">
                  Employer outreach, profile marketing, application assistance, interview preparation, and placement support do not create any obligation for an employer to hire a student. Employment decisions remain entirely at the discretion of external hiring organizations.
                </p>
              </div>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink break-words min-w-0">5. Student Conduct &amp; Obligations</h2>
              <p>By enrolling, you agree to:</p>
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-ink-2">
                <li>Provide accurate, current, and complete personal, educational, employment, and payment information.</li>
                <li>Keep your login credentials strictly confidential.</li>
                <li>Use all course materials only for your personal learning and career development.</li>
                <li>Not copy, record, resell, redistribute, scrape, or publicly share course content without written permission.</li>
                <li>Not misrepresent your identity, qualifications, work authorization, employment history, or skills.</li>
                <li>Not use Astra Pathways services for unlawful, abusive, fraudulent, or harassing purposes.</li>
                <li>Follow academic-integrity standards and any employer or internship workplace policies.</li>
                <li>Respond to career-support communications and complete required program activities where applicable.</li>
              </ul>
            </section>

            <section className="space-y-5 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">6. Payments and Payment Methods</h2>
              <p>Astra Pathways may offer the following payment methods:</p>

              <div className="space-y-6">
                <div className="pl-4 border-l-2 border-rule-2 py-1 space-y-2">
                  <h3 className="font-semibold text-ink text-base">6.1 Cash / Upfront Payment</h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-ink-2">
                    <li>A student may request a full refund within <strong>72 hours</strong> of enrollment.</li>
                    <li>After 72 hours but within <strong>90 calendar days</strong>, a student may cancel and receive a refund of amounts paid, minus a <strong>10% administrative and cancellation fee</strong> and a <strong>monthly pro-rated service charge</strong> for services already delivered.</li>
                    <li><strong>Dynamic Monthly Calculation Basis:</strong> The monthly rate is calculated dynamically as <code className="font-mono text-xs break-words">Total Tuition ÷ Program Duration in Months</code> (e.g., $500/month for a 6-month Learner’s Pathway Program, or $1,000/month for a 3-month Skill-to-Scale Accelerator Program).</li>
                    <li><strong>Definition of “Months Elapsed”:</strong> A billing month consists of 30 calendar days from the cohort start date (or enrollment confirmation date). Elapsed time is clearly defined on a weekly quarter-month schedule: Days 1-7 = 0.25 month (e.g., Day 1 of Month 2 counts as 1.25 months elapsed, not 2 full months); Days 8-14 = 0.50 month; Days 15-21 = 0.75 month; Days 22-30 = 1.0 full month.</li>
                    <li>After <strong>90 calendar days</strong>, no refund is available.</li>
                    <li><strong>Refund Formula:</strong> <code className="font-mono text-xs break-words">Refund Amount = Total Paid − 10% Admin Fee − (Months Elapsed × Dynamic Monthly Rate)</code>.</li>
                    <li>Approved refunds are processed within <strong>7-10 business days</strong>.</li>
                  </ul>
                </div>

                <div className="pl-4 border-l-2 border-rule-2 py-1 space-y-2">
                  <h3 className="font-semibold text-ink text-base">6.2 In-House Payment Plan</h3>
                  <p className="text-sm text-ink-2">The In-House Payment Plan is a no-interest installment payment plan offered by Madyan Holdings (operating Astra Pathways).</p>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-ink-2">
                    <li>A student may request a full refund within <strong>24 hours</strong> of enrollment.</li>
                    <li>After 24 hours, enrollment payments are non-refundable, subject to the dynamic monthly pro-rated cancellation calculation in Section 6.1 (Total Tuition ÷ Program Duration in Months, with weekly fractional pro-ration).</li>
                    <li>No interest, financing charge, or penalty other than the stated late fee applies.</li>
                    <li>A <strong>7-calendar-day grace period</strong> applies after each installment due date.</li>
                    <li>After the grace period, a <strong>$10 late fee</strong> applies for every 3-calendar-day period the installment remains unpaid. Total late fees for any single overdue installment will not exceed <strong>$30</strong>.</li>
                    <li>If an installment remains unpaid for more than <strong>14 calendar days</strong> after its due date, program access and related services may be paused until the overdue amount and applicable late fee are paid.</li>
                    <li>Access will be restored within 1 business day after full payment of the overdue amount and late fee.</li>
                  </ul>
                </div>

                <div className="pl-4 border-l-2 border-rule-2 py-1 space-y-2">
                  <h3 className="font-semibold text-ink text-base">6.3 Third-Party Finance Option</h3>
                  <p className="text-sm text-ink-2">Where Madyan Holdings offers financing through an authorized third-party Finance Partner:</p>
                  <ul className="list-disc pl-5 space-y-2 text-sm text-ink-2">
                    <li><strong>4.1 Cancellation Within 5 Business Days / Rescission:</strong> A student may request cancellation within <strong>5 business days</strong> of enrollment confirmation. Madyan Holdings will initiate the request with the Finance Partner. Any refund or loan reversal is subject to the Finance Partner’s policies and processing timeline. Additionally, a student using a third-party Finance Partner may cancel their enrollment and loan risk-free within <strong>4 business days of signing their loan agreement or up until the first day of class (whichever is longer)</strong>, in accordance with the Finance Partner’s rescission and pre-funding rules.</li>
                    <li><strong>4.2 Cancellation After 5 Business Days (Up to 90 Days) &amp; Refund Remittance:</strong> <code className="font-mono text-xs break-words">Refund/Adjustment = Total Paid/Financed − 10% Admin Fee − Pro-Rated Service Charge ($500/month rate or dynamic program rate)</code>. Madyan Holdings will coordinate with the Finance Partner to adjust financing where possible. <strong>Any approved refund on a third-party financed enrollment is remitted directly by Madyan Holdings to the Finance Partner (not to the student) within 7-10 business days to be applied directly toward reducing or canceling the student’s loan balance.</strong></li>
                    <li><strong>4.3 No Refund After 90 Days:</strong> No refund is available from Madyan Holdings after <strong>90 calendar days</strong> from enrollment date. Any remaining obligation to the Finance Partner is governed by the Finance Partner’s loan agreement.</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">7. Recurring Payment Authorization</h2>
              <p>
                By selecting an installment or recurring payment method, you authorize Madyan Holdings or its authorized payment processor to charge your selected payment method for the scheduled installment amounts on their due dates.
              </p>
              <p>You confirm that you have reviewed:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-ink-2">
                <li>The total program fee, installment count, and due dates.</li>
                <li>The 7-day grace period, $10 late-fee rule, and $30 late-fee cap.</li>
                <li>The service-pause policy after 14 days of non-payment.</li>
                <li>The monthly cancellation and dynamic pro-rated refund calculation policy (Total Tuition ÷ Program Duration in Months, with weekly fractional pro-ration).</li>
              </ul>
              <p className="text-sm text-muted pt-1">
                You may cancel future recurring authorizations by providing written notice to <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline">info@madyanholdings.com</a> or by submitting our online <Link to="/forms/cancellation" className="text-accent-2 underline">Cancellation Form</Link> at least three (3) business days prior to the next scheduled installment due date. Failure to provide timely notice will result in the processing of the scheduled charge.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">8. Intellectual Property</h2>
              <p>
                All Astra Pathways course materials, recordings, templates, frameworks, assessments, branding, website content, and platform features are owned by Astra Pathways or its licensors.
              </p>
              <p>
                Students receive a limited, revocable, non-exclusive, non-transferable license to use the materials for personal learning. Students may not sell, license, sublicense, distribute, or commercially exploit Astra Pathways materials.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">9. Third-Party Services</h2>
              <p>
                Astra Pathways may use third-party providers for payments, financing, learning management, email, CRM, analytics, cloud hosting, communication, job boards, and employer outreach. These providers operate under their own terms and privacy policies. Astra Pathways is not responsible for the acts, omissions, availability, or security practices of third-party services beyond its reasonable control.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">10. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, Astra Pathways will not be liable for indirect, incidental, special, consequential, or punitive damages, including lost wages, lost employment opportunities, lost profits, or emotional distress.
              </p>
              <p>
                Astra Pathways’ total liability arising from or relating to these Terms, the program, or the services shall not exceed the total amount actually paid by you to Madyan Holdings for the specific program giving rise to the liability.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">11. Governing Law &amp; Dispute Resolution</h2>
              <p>
                These Terms shall be governed by, construed, and enforced in accordance with the laws of the State of Wyoming, USA, without regard to conflict of law principles. Any legal action or proceeding arising under these Terms shall be brought exclusively in the state or federal courts located in Wyoming, and you hereby consent to personal jurisdiction therein.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">12. Chargeback and Dispute Policy</h2>
              <p>
                You agree to contact support at <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline font-medium">info@madyanholdings.com</a> to resolve any billing issues or dissatisfaction before initiating a chargeback or dispute with your bank or credit card provider. In the event of an unauthorized chargeback, Astra Pathways reserves the right to suspend platform access immediately and pursue collection of the outstanding balance plus any administrative fees incurred.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">13. Indemnification</h2>
              <p>
                You agree to indemnify and hold harmless Astra Pathways, its affiliates, employees, contractors, and agents from claims, damages, losses, and expenses arising from your breach of these Terms, misuse of the platform, infringement of third-party rights, or unlawful conduct.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">14. Termination</h2>
              <p>Astra Pathways may suspend or terminate your access if you:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-ink-2">
                <li>Fail to make required payments.</li>
                <li>Violate these Terms.</li>
                <li>Engage in fraud, harassment, or academic dishonesty.</li>
                <li>Misuse employer contacts, student data, or platform resources.</li>
                <li>Create risk or legal exposure for Astra Pathways, its students, partners, or employees.</li>
              </ul>
              <p className="text-sm text-muted">
                Upon termination, access to paid content may be revoked, and no refund is provided where termination results from student breach.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">15. Changes to These Terms</h2>
              <p>
                Astra Pathways may update these Terms from time to time. The updated version will be posted on the website with a new effective date. Continued use of the website or services after the effective date constitutes acceptance of the updated Terms.
              </p>
            </section>

            <section className="space-y-5 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">
                16. Dispute Resolution and Arbitration Provision
              </h2>
              <p className="text-xs font-medium text-muted">
                For Wyoming Jurisdictional Enforcement
              </p>

              <div className="pl-4 border-l-2 border-accent-2 py-1 space-y-5 text-sm sm:text-base text-ink-2">
                <div>
                  <h3 className="font-semibold text-ink text-base">1. Dispute Resolution Policy &amp; Intent</h3>
                  <p className="mt-1.5 leading-relaxed">
                    Madyan Holdings (operating as Astra Pathways) is committed to resolving student concerns efficiently and amicably. You agree that in the event of any dispute, claim, question, or disagreement arising out of or relating to these Terms, your enrollment, or the services provided, you must first contact our support team at <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline font-medium">info@madyanholdings.com</a> to attempt an informal, good-faith negotiation. No formal legal proceeding or arbitration may be initiated until both parties have engaged in this informal process for a minimum of thirty (30) calendar days.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-ink text-base">2. Mandatory Binding Arbitration</h3>
                  <p className="mt-1.5 leading-relaxed">
                    If an informal resolution is not reached within thirty (30) days, you and Madyan Holdings agree that any unresolved dispute, controversy, or claim shall be settled exclusively by final and binding arbitration. The arbitration shall be administered by the American Arbitration Association (AAA) in accordance with its Consumer Arbitration Rules.
                  </p>
                  <ul className="list-disc pl-5 space-y-2 mt-2 leading-relaxed">
                    <li><strong className="text-ink">Governing Law &amp; Venue:</strong> The arbitration shall be governed by the Federal Arbitration Act (FAA) and the laws of the State of Wyoming, USA. The physical seat of the arbitration shall be Cheyenne, Wyoming, unless both parties mutually agree to conduct proceedings virtually or telephonically.</li>
                    <li><strong className="text-ink">Arbitrator Authority:</strong> The arbitrator, and not any federal, state, or local court or agency, shall have exclusive authority to resolve any dispute relating to the interpretation, applicability, enforceability, or formation of this agreement. The arbitrator’s award shall be final, binding, and may be entered as a judgment in any court of competent jurisdiction.</li>
                    <li><strong className="text-ink">Costs:</strong> Payment of all filing, administration, and arbitrator fees will be governed by the AAA rules. Each party shall bear its own attorneys’ fees and costs unless the arbitrator awards them otherwise based on statutory provisions.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-ink text-base">3. Class Action Waiver</h3>
                  <p className="mt-1.5 text-ink font-medium leading-relaxed">
                    YOU AND MADYAN HOLDINGS AGREE THAT EACH PARTY MAY BRING CLAIMS AGAINST THE OTHER ONLY IN AN INDIVIDUAL CAPACITY, AND NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY PURPORTED CLASS, COLLECTIVE, OR REPRESENTATIVE PROCEEDING. The arbitrator may not consolidate more than one person’s claims, and may not otherwise preside over any form of a representative or class proceeding.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-ink text-base">4. 30-Day Opt-Out Right</h3>
                  <p className="mt-1.5 leading-relaxed">
                    You have the right to opt out of this mandatory arbitration provision and class action waiver. To do so, you must send a clear, written opt-out notice via email to <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline font-medium">info@madyanholdings.com</a> within thirty (30) calendar days from the date you submit your initial Enrollment Application. The opt-out notice must include your full legal name, the email address associated with your enrollment, and a specific statement requesting to opt out of binding arbitration. If you opt out timely, all disputes will be resolved exclusively in the state or federal courts located in the State of Wyoming.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-4 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">17. Contact Information &amp; Inquiries</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-ink-2">
                <div className="p-4 rounded-[var(--radius-input)] bg-paper-2 border border-rule">
                  <span className="font-semibold text-ink block mb-1">Madyan Holdings</span>
                  <p>Operating Astra Pathways</p>
                  <p>30 N Gould St, STE N, Sheridan, WY, USA - 82801</p>
                </div>
                <div className="p-4 rounded-[var(--radius-input)] bg-paper-2 border border-rule">
                  <span className="font-semibold text-ink block mb-1">Electronic Inquiries</span>
                  <p>Support Email: <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline">info@madyanholdings.com</a></p>
                  <p>Telephone: <a href="tel:13073177151" className="text-accent-2 underline num">1-307-317-7151</a></p>
                </div>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
};
