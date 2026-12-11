import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calculator } from 'lucide-react';

export const RefundsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      <section className="desk-surface border-b border-rule py-14 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl space-y-5">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink transition-colors no-underline">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to home</span>
            </Link>
            <h1 className="text-ink">Refund and Cancellation Policy</h1>
            <p className="lead text-ink-2">
              Applies to all educational programs and tracks operated by Madyan Holdings.
            </p>

            <dl className="pt-6 border-t border-rule grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm m-0">
              <div>
                <dt className="text-xs text-muted">Effective date</dt>
                <dd className="font-semibold text-ink mt-0.5">October 28, 2026</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Processing timeline</dt>
                <dd className="font-semibold text-ink mt-0.5 num">7-10 Business Days</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Merchant support</dt>
                <dd className="font-semibold text-ink mt-0.5">info@madyanholdings.com</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="container-shell pt-12 space-y-8">
        <div className="max-w-3xl space-y-8">
          {/* Quick Action Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-cotton p-6 rounded-[var(--radius-card)] border border-rule flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-accent-2 block">Step 1: Program cancellation</span>
                <h3 className="text-lg font-semibold text-ink">Cancellation Form</h3>
                <p className="text-sm text-ink-2 leading-relaxed">
                  Submit an official request to cancel your cohort seat, pause active billing, or withdraw from a program track.
                </p>
              </div>
              <Link to="/forms/cancellation" className="btn-card btn-card-sm justify-center whitespace-nowrap">
                <span>Cancellation Form</span>
              </Link>
            </div>

            <div className="bg-cotton p-6 rounded-[var(--radius-card)] border border-rule flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-accent-2 block">Step 2: Financial reimbursement</span>
                <h3 className="text-lg font-semibold text-ink">Refund Request Form</h3>
                <p className="text-sm text-ink-2 leading-relaxed">
                  Submit payment verification and bank details to request calculation and refund of eligible tuition amounts.
                </p>
              </div>
              <Link to="/forms/refund" className="btn-ink btn-ink-sm justify-center whitespace-nowrap">
                <span>Refund Request Form</span>
              </Link>
            </div>
          </div>

          <article className="stock-surface p-6 sm:p-12 space-y-10 text-base text-ink-2 leading-[1.65]">
            <div className="pl-4 border-l-2 border-rule-2 bg-paper-2/50 py-3 pr-4 text-sm text-ink-2 space-y-1.5">
              <p><strong className="text-ink">Merchant &amp; Operating Company:</strong> Madyan Holdings (operating Astra Pathways)</p>
              <p><strong className="text-ink">Support &amp; Billing Email:</strong> <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline font-medium">info@madyanholdings.com</a></p>
              <p className="pt-2 text-muted border-t border-rule">
                By enrolling in any program offered by Madyan Holdings through Astra Pathways, the student confirms that they have read, understood, and accepted this policy.
              </p>
            </div>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-ink">1. General Refund Principles</h2>
              <p>
                Madyan Holdings provides education, training, mentorship, career-support services, and related programs under Astra Pathways. Refund eligibility depends on the payment method selected and the amount of service already delivered.
              </p>
              <p>
                All cancellation requests must be submitted in writing through our online <Link to="/forms/cancellation" className="text-accent-2 font-medium underline">Cancellation Form</Link> or by email to <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline">info@madyanholdings.com</a> from the email address used during enrollment.
              </p>
              <p>A cancellation request must include:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-ink-2">
                <li>Full name and registered email address.</li>
                <li>Program name and cohort or batch name.</li>
                <li>Enrollment date and payment method used.</li>
                <li>Reason for cancellation and any supporting documentation.</li>
              </ul>
              <p className="text-sm text-muted">
                Madyan Holdings will acknowledge the request within 1 business day.
              </p>
            </section>

            <section className="space-y-4 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">2. Cash / Upfront Payment</h2>
              <div className="space-y-5 text-sm sm:text-base text-ink-2">
                <div className="pl-4 border-l-2 border-rule-2 py-1">
                  <h3 className="font-semibold text-ink text-base">2.1 Full Refund Window (72 Hours)</h3>
                  <p className="mt-1 text-sm">
                    A student may request a full (100%) refund if the cancellation request is submitted within <strong>72 hours</strong> of enrollment.
                  </p>
                </div>

                <div className="pl-4 border-l-2 border-rule-2 py-1 space-y-2.5">
                  <h3 className="font-semibold text-ink text-base">2.2 Cancellation After 72 Hours (Up to 90 Days)</h3>
                  <p className="text-sm">
                    If the cancellation request is submitted after 72 hours but within <strong>90 calendar days</strong> of enrollment, the student may receive a refund calculated on a dynamic monthly pro-rated basis:
                  </p>
                  <div className="p-3 board-surface font-mono text-xs sm:text-sm num">
                    Refund Amount = Total Paid − 10% Administrative Fee − (Months Elapsed × Dynamic Monthly Rate)
                  </div>
                  <p className="text-xs text-muted">
                    The 10% administrative and cancellation fee is calculated on the total program tuition fee. Services are billed on a dynamic monthly rate derived from program duration rather than a flat arbitrary charge.
                  </p>
                </div>

                <div className="pl-4 border-l-2 border-accent-2 py-1 space-y-3">
                  <h3 className="font-semibold text-ink text-base flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-accent-2" aria-hidden="true" />
                    <span>2.3 Dynamic Monthly Rate &amp; Definition of “Months Elapsed”</span>
                  </h3>
                  <p className="text-sm text-ink-2">
                    Instead of hard coding a flat rate across all programs, the monthly service rate is calculated dynamically based on the student’s contracted tuition and program duration:
                  </p>
                  <div className="p-2.5 bg-paper-2 font-mono text-xs text-ink num">
                    Dynamic Monthly Rate = Total Program Tuition ÷ Program Duration in Months
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 bg-paper-2">
                      <span className="font-semibold text-ink block">Learner’s Pathway Programs (6 Months)</span>
                      <p className="text-ink-2 mt-0.5">e.g., $3,000 Tuition ÷ 6 Months = <strong>$500 / month</strong></p>
                    </div>
                    <div className="p-3 bg-paper-2">
                      <span className="font-semibold text-ink block">Skill-to-Scale Accelerator Programs (3 Months)</span>
                      <p className="text-ink-2 mt-0.5">e.g., $3,000 Tuition ÷ 3 Months = <strong>$1,000 / month</strong></p>
                    </div>
                  </div>

                  <div className="pt-2 text-xs text-ink-2 space-y-2">
                    <span className="font-semibold text-ink block text-sm">
                      Definition of “Months Elapsed” &amp; Weekly Pro-Ration Standard
                    </span>
                    <p className="leading-relaxed">
                      A billing month represents 30 calendar days calculated from the official cohort start date (or enrollment confirmation date). To ensure complete transparency and prevent arbitrary rounding, elapsed time for partial months is measured on a standardized weekly pro-ration schedule:
                    </p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li><strong>Days 1-7 of any billing month:</strong> Billed as <strong>0.25 of a month</strong> (1 week of services). <em>(For example, submitting a cancellation on Day 1 of Month 2 counts as 1.25 months elapsed, rather than rounding up to 2 full months).</em></li>
                      <li><strong>Days 8-14 of any billing month:</strong> Billed as <strong>0.50 of a month</strong> (2 weeks of services).</li>
                      <li><strong>Days 15-21 of any billing month:</strong> Billed as <strong>0.75 of a month</strong> (3 weeks of services).</li>
                      <li><strong>Days 22-30 of any billing month:</strong> Billed as <strong>1.0 full month</strong> (4 weeks of services).</li>
                    </ul>
                  </div>

                  <div className="text-xs text-ink-2 bg-paper-2 p-3.5 space-y-1">
                    <p><strong>Example Calculation (Learner’s Program at $500/mo):</strong> If a student enrolled in a 6-month, $3,000 program cancels on Day 3 of Month 2 (1.25 months elapsed):</p>
                    <ul className="list-disc pl-4 space-y-0.5 font-mono">
                      <li>Pro-rated service charge: 1.25 months × $500 = $625</li>
                      <li>10% administrative fee: 10% of $3,000 = $300</li>
                      <li>Total deduction: $625 + $300 = $925</li>
                      <li><strong>Refund Issued:</strong> $3,000 − $925 = $2,075</li>
                    </ul>
                  </div>
                </div>

                <div className="pl-4 border-l-2 border-rule-2 py-1">
                  <h3 className="font-semibold text-ink text-base">2.4 No Refund After 90 Days</h3>
                  <p className="text-sm mt-1">
                    No refund is available after <strong>90 calendar days</strong> from the enrollment date.
                  </p>
                </div>

                <div className="pl-4 border-l-2 border-rule-2 py-1">
                  <h3 className="font-semibold text-ink text-base">2.5 Refund Processing</h3>
                  <p className="text-sm mt-1">
                    Approved refunds will be processed within <strong>7-10 business days</strong> after cancellation approval. The time taken for the refund to appear in the student’s account may depend on the student’s bank or payment provider.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-4 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">3. In-House Payment Plan</h2>
              <p className="text-sm sm:text-base">
                The In-House Payment Plan is a no-interest installment payment plan offered directly by Madyan Holdings (operating Astra Pathways).
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-ink-2">
                <li><strong>3.1 Full Refund Window:</strong> A student may request a full refund of amounts already paid if the cancellation request is submitted within <strong>24 hours</strong> of enrollment.</li>
                <li><strong>3.2 Cancellation After 24 Hours:</strong> After 24 hours, enrollment payments are non-refundable, subject to the dynamic monthly pro-rated cancellation calculation in Section 2.3 (Total Tuition ÷ Program Duration in Months, with defined weekly elapsed pro-ration). Any remaining scheduled installments may be cancelled only if amounts already paid cover the pro-rated service charge and applicable 10% fee. Otherwise, the student remains responsible for the shortfall.</li>
                <li><strong>3.3 No Interest:</strong> Madyan Holdings does not charge interest, financing charges, or penalties under the In-House Payment Plan, except for the late fee described below.</li>
                <li><strong>3.4 Grace Period:</strong> A <strong>7-calendar-day grace period</strong> applies after each installment due date. No late fee is charged if payment is made within this period.</li>
                <li><strong>3.5 Late Fee:</strong> If an installment remains unpaid after the 7-day grace period, a <strong>$10 late fee</strong> will apply for every 3-calendar-day period the installment remains unpaid. The total late fee for any single overdue installment will not exceed <strong>$30</strong>.</li>
                <li><strong>3.6 Service Pause:</strong> If an installment remains unpaid for more than <strong>14 calendar days</strong> after its due date, access to live sessions, course materials, assignments, mentorship, and career-support services may be paused. Access is restored within 1 business day after overdue installment and late fees are paid in full.</li>
                <li><strong>3.7 Recurring Payment Authorization:</strong> By selecting an installment plan, the student authorizes recurring charges. The student will be shown the total fee, installment count, due dates, grace period, late fee rules, and service-pause terms prior to checkout.</li>
              </ul>
            </section>

            <section className="space-y-4 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">4. Third-Party Finance Option</h2>
              <p className="text-sm sm:text-base">Where Madyan Holdings offers financing through an authorized third-party Finance Partner:</p>
              <ul className="list-disc pl-5 space-y-3 text-sm sm:text-base text-ink-2">
                <li>
                  <strong>4.1 Cancellation Within 5 Business Days / Pre-Start &amp; Rescission Cancellation:</strong> A student may request cancellation within <strong>5 business days</strong> of enrollment confirmation. Madyan Holdings will initiate the request with the Finance Partner. Any refund or loan reversal is subject to the Finance Partner’s policies and processing timeline. Additionally, a student using a third-party Finance Partner may cancel their enrollment and loan risk-free within <strong>4 business days of signing their loan agreement or up until the first day of class (whichever is longer)</strong>, in accordance with the Finance Partner’s rescission and pre-funding rules.
                </li>
                <li>
                  <strong>4.2 Cancellation After 5 Business Days (Up to 90 Days) &amp; Refund Remittance:</strong> <code className="font-mono text-xs break-words">Refund/Adjustment = Total Paid/Financed − 10% Admin Fee − Pro-Rated Service Charge ($500/month rate or dynamic program rate)</code>. Madyan Holdings will coordinate with the Finance Partner to adjust financing where possible. <strong>Any approved refund on a third-party financed enrollment is remitted directly by Madyan Holdings to the Finance Partner (not to the student) within 7-10 business days to be applied directly toward reducing or canceling the student’s loan balance.</strong> The student remains responsible to the Finance Partner for any remaining balance or shortfall under their loan agreement.
                </li>
                <li>
                  <strong>4.3 No Refund After 90 Days:</strong> No refund is available from Madyan Holdings after <strong>90 calendar days</strong> from enrollment date. Any remaining obligation is governed by the Finance Partner’s loan agreement.
                </li>
              </ul>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">5. Non-Refundable Situations</h2>
              <p>No refund will be provided where:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-ink-2">
                <li>The cancellation request is submitted after the applicable refund window.</li>
                <li>The student has completed more than 90 calendar days of the program.</li>
                <li>The student is removed for fraud, identity misrepresentation, harassment, academic dishonesty, or material breach of the Terms.</li>
                <li>The student fails to make required payments under the In-House Payment Plan.</li>
                <li>The student voluntarily discontinues participation after the applicable refund period.</li>
                <li>The refund request relates to a third-party Finance Partner’s loan terms outside Madyan Holdings’ control.</li>
              </ul>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">6. Program Changes &amp; No Employment Guarantee</h2>
              <p>
                If Madyan Holdings materially changes program schedule, delivery format, or core curriculum, students may contact <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline">info@madyanholdings.com</a> to discuss available options in good faith. A routine change in instructor, session timing, or non-core curriculum content does not automatically qualify for a refund.
              </p>
              <div className="p-4 rounded-[var(--radius-input)] bg-paper-2 border border-rule text-sm text-ink-2">
                <strong className="text-ink">Educational Transparency Note:</strong> Astra Pathways provides training and career-support services. Refund eligibility is not connected to whether the student receives a job offer, interview, internship conversion, salary level, visa sponsorship, or immigration benefit. Madyan Holdings does not guarantee employment or any specific career outcome.
              </div>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">8. How to Request a Refund</h2>
              <p>
                Students can submit their formal request instantly through our online <Link to="/forms/refund" className="text-accent-2 font-medium underline">Refund Request Form</Link>, or by emailing <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline">info@madyanholdings.com</a> with subject line <em>“Refund Request - [Full Name] - [Program Name]”</em> including full name, registered email, phone number, program name, cohort/batch, enrollment date, payment method, and reason for cancellation.
              </p>
              <p className="text-sm text-muted">
                Madyan Holdings will review the request and respond within 3 business days.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink">9 &amp; 10. Policy Changes &amp; Contact Information</h2>
              <p className="text-sm sm:text-base text-ink-2">
                Madyan Holdings may update this policy periodically. The version in effect on the student’s enrollment date applies to that student’s enrollment, unless agreed in writing.
              </p>
              <div className="p-4 rounded-[var(--radius-input)] bg-paper-2 border border-rule text-sm text-ink-2 space-y-1">
                <p><strong className="text-ink">Madyan Holdings (operating Astra Pathways)</strong></p>
                <p>30 N Gould St, STE N, Sheridan, WY, USA - 82801</p>
                <p>Email: <a href="mailto:info@madyanholdings.com" className="text-accent-2 underline">info@madyanholdings.com</a>, Tel: <span className="num">1-307-317-7151</span></p>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
};
