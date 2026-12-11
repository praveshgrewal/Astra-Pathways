import React, { useState } from 'react';
import {
  Mail, Phone, MapPin, Send, CheckCircle2,
  AlertCircle, ShieldCheck, Clock
} from 'lucide-react';
import { api } from '../services/api';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program_of_interest: "AI & Machine Learning: Learner's Program (6-9 Months)",
    current_experience: 'Beginner / Student',
    preferred_contact: 'Email',
    best_time_to_connect: '',
    message: '',
    consent: true,
    website_hp: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      await api.submitLead({
        ...formData,
        source: 'Contact Page Form'
      });
      setSubmitted(true);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit your message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      {/* Header Banner */}
      <section className="desk-surface border-b border-rule py-14 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-ink">
              Connect with Astra Pathways
            </h1>
            <p className="lead text-ink-2">
              Ask about curricula, schedules, or advising. Responses within one business day.
            </p>
          </div>
        </div>
      </section>

      <div className="container-shell pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details & Center Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-cotton p-7 rounded-[var(--radius-card)] border border-rule space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-ink">Direct communication</h2>
                <p className="text-sm text-ink-2 mt-1.5 leading-relaxed">
                  Reach out directly or send a message using the advisory form.
                </p>
              </div>

              <dl className="space-y-4 pt-2 text-sm list-none m-0">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-accent-2 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Email inquiries</dt>
                    <dd>
                      <a href="mailto:info@madyanholdings.com" className="text-ink-2 hover:text-ink transition-colors">
                        info@madyanholdings.com
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-accent-2 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Contact phone</dt>
                    <dd>
                      <a href="tel:13073177151" className="text-ink-2 hover:text-ink transition-colors num">
                        1-307-317-7151
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-accent-2 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Availability &amp; hours</dt>
                    <dd className="text-ink-2">Monday to Sunday (7 days a week)</dd>
                    <dd className="text-xs text-muted">9am to 9pm EST</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-accent-2 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Office address</dt>
                    <dd className="text-ink-2">30 N Gould St, STE N</dd>
                    <dd className="text-ink-2">Sheridan, WY, USA - 82801</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="p-6 rounded-[var(--radius-card)] bg-paper-2 border border-rule space-y-2 text-xs text-ink-2">
              <span className="font-semibold text-ink block text-sm">Transparent policy</span>
              <p className="leading-relaxed">
                Astra Pathways is operated by Madyan Holdings. We provide practical skills instruction, hands-on lab projects, and career placement assistance support. We do not provide job guarantees or guaranteed salaries.
              </p>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="lg:col-span-8">
            <div className="stock-surface p-7 sm:p-10">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-14 h-14 rounded-[var(--radius-card)] bg-paper-2 border border-rule flex items-center justify-center mx-auto text-success">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-semibold text-ink">Message received</h3>
                  <p className="text-sm text-ink-2 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-ink">{formData.name}</strong>. Your enquiry has been routed to our academic advisory team. We will be in touch via <strong className="text-ink">{formData.preferred_contact}</strong>.
                  </p>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-ink"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h2 className="text-2xl font-semibold text-ink">
                      Send an inquiry
                    </h2>
                    <p className="text-sm text-ink-2 mt-1">
                      Complete the form below and an educational advisor will answer your questions.
                    </p>
                  </div>

                  {errorMessage && (
                    <div className="mb-6 p-4 rounded-[var(--radius-input)] bg-paper-2 border border-error flex items-center gap-2.5 text-sm text-error" role="alert">
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <input
                      type="text"
                      name="website_hp"
                      value={formData.website_hp}
                      onChange={(e) => setFormData({ ...formData, website_hp: e.target.value })}
                      style={{ display: 'none' }}
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-medium text-ink-2 mb-1.5">
                          Full name (required)
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="field-input"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-medium text-ink-2 mb-1.5">
                          Email address (required)
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="name@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="field-input"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-medium text-ink-2 mb-1.5">
                          Phone number (optional)
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="field-input"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-preferred" className="block text-xs font-medium text-ink-2 mb-1.5">
                          Preferred contact method
                        </label>
                        <select
                          id="contact-preferred"
                          name="preferred_contact"
                          value={formData.preferred_contact}
                          onChange={(e) => setFormData({ ...formData, preferred_contact: e.target.value })}
                          className="field-input"
                        >
                          <option value="Email">Email</option>
                          <option value="Phone">Phone Call</option>
                          <option value="WhatsApp">WhatsApp</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-best-time" className="block text-xs font-medium text-ink-2 mb-1.5">
                        Best time to connect
                      </label>
                      <input
                        id="contact-best-time"
                        name="best_time_to_connect"
                        type="text"
                        placeholder="12-2pm EST, morning, weekday afternoons"
                        value={formData.best_time_to_connect}
                        onChange={(e) => setFormData({ ...formData, best_time_to_connect: e.target.value })}
                        className="field-input"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-program" className="block text-xs font-medium text-ink-2 mb-1.5">
                          Program of interest
                        </label>
                        <select
                          id="contact-program"
                          name="program_of_interest"
                          value={formData.program_of_interest}
                          onChange={(e) => setFormData({ ...formData, program_of_interest: e.target.value })}
                          className="field-input"
                        >
                          <optgroup label="Artificial Intelligence & Machine Learning">
                            <option value="AI & Machine Learning: Learner's Program (6-9 Months)">AI &amp; ML: Learner’s Program (6-9 Months)</option>
                            <option value="AI & Machine Learning: Skill-to-Scale Program (12-15 Months)">AI &amp; ML: Skill-to-Scale Program (12-15 Months)</option>
                          </optgroup>
                          <optgroup label="Data Science & Business Analytics">
                            <option value="Data Science & Business Analytics: Learner's Program (6-9 Months)">Data Science &amp; Analytics: Learner’s Program (6-9 Months)</option>
                            <option value="Data Science & Business Analytics: Skill-to-Scale Program (12-15 Months)">Data Science &amp; Analytics: Skill-to-Scale Program (12-15 Months)</option>
                          </optgroup>
                          <optgroup label="Cybersecurity & Defensive Engineering">
                            <option value="Cybersecurity & Defensive Engineering: Learner's Program (6-9 Months)">Cybersecurity: Learner’s Program (6-9 Months)</option>
                            <option value="Cybersecurity & Defensive Engineering: Skill-to-Scale Program (12-15 Months)">Cybersecurity: Skill-to-Scale Program (12-15 Months)</option>
                          </optgroup>
                          <optgroup label="Cloud Computing & DevOps Engineering">
                            <option value="Cloud Computing & DevOps Engineering: Learner's Program (6-9 Months)">Cloud &amp; DevOps: Learner’s Program (6-9 Months)</option>
                            <option value="Cloud Computing & DevOps Engineering: Skill-to-Scale Program (12-15 Months)">Cloud &amp; DevOps: Skill-to-Scale Program (12-15 Months)</option>
                          </optgroup>
                          <optgroup label="Applied AI Engineer">
                            <option value="Applied AI Engineer: Learner's Program (6-9 Months)">Applied AI Engineer: Learner’s Program (6-9 Months)</option>
                            <option value="Applied AI Engineer: Skill-to-Scale Program (12-15 Months)">Applied AI Engineer: Skill-to-Scale Program (12-15 Months)</option>
                          </optgroup>
                          <optgroup label="Tracks & General Advising">
                            <option value="Learner's Program (6-9 Months)">Learner’s Program (6-9 Months)</option>
                            <option value="Skill-to-Scale Program (12-15 Months)">Skill-to-Scale Program (12-15 Months)</option>
                            <option value="General Academic Advising">General Academic Advising</option>
                          </optgroup>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-experience" className="block text-xs font-medium text-ink-2 mb-1.5">
                          Current experience level
                        </label>
                        <select
                          id="contact-experience"
                          name="current_experience"
                          value={formData.current_experience}
                          onChange={(e) => setFormData({ ...formData, current_experience: e.target.value })}
                          className="field-input"
                        >
                          <option value="Beginner / Student">Beginner / Student</option>
                          <option value="Career Switcher (Non-tech to tech)">Career Switcher (Non-tech to tech)</option>
                          <option value="Working Professional (1-3 yrs)">Working Professional (1-3 yrs)</option>
                          <option value="Experienced Engineer (3+ yrs)">Experienced Engineer (3+ yrs)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-medium text-ink-2 mb-1.5">
                        Your questions or comments
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        placeholder="Share your background, career targets, or questions about syllabus details..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="field-input min-h-[7rem] resize-y"
                      />
                    </div>

                    <div className="flex items-start gap-2.5 pt-1 text-xs text-ink-2">
                      <input
                        type="checkbox"
                        id="consent-contact"
                        checked={formData.consent}
                        onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                        className="mt-0.5 rounded-[var(--radius-input)] accent-accent-2"
                      />
                      <label htmlFor="consent-contact" className="cursor-pointer leading-relaxed">
                        I agree to receive academic advisement and program communications from Astra Pathways. You can unsubscribe at any time.
                      </label>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs text-muted">
                        <ShieldCheck className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                        <span>Data stored securely. Never shared with third parties.</span>
                      </div>

                      <button
                        type="submit"
                        disabled={loading || !formData.consent}
                        aria-busy={loading}
                        className="btn-ink"
                      >
                        {loading ? (
                          <span>Sending…</span>
                        ) : (
                          <>
                            <Send className="w-4 h-4" aria-hidden="true" />
                            <span>Send message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
