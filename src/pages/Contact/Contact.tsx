import React, { useEffect, useState, FormEvent } from 'react';
import styles from './Contact.module.css';

type ServiceOption =
  | 'Web Development'
  | 'Mobile Apps'
  | 'AI & Machine Learning'
  | 'Cloud & DevOps'
  | 'Enterprise Software'
  | 'UI/UX Design'
  | 'Not Sure Yet';

type BudgetOption = '' | 'Under $5K' | '$5K–$20K' | '$20K–$50K' | '$50K+';

interface FormState {
  name: string;
  email: string;
  company: string;
  service: ServiceOption;
  budget: BudgetOption;
  message: string;
}

const initialState: FormState = {
  name: '',
  email: '',
  company: '',
  service: 'Not Sure Yet',
  budget: '',
  message: '',
};

// Simple email regex for client-side validation
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact: React.FC = () => {
  useEffect(() => {
    document.title = 'KTech | Contact Us';
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>('[class*="reveal"]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  // Validate fields and return whether valid
  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!form.email.trim()) next.email = 'Email address is required.';
    else if (!EMAIL_RE.test(form.email)) next.email = 'Please enter a valid email address.';

    if (!form.message.trim()) next.message = 'Please describe your project.';
    else if (form.message.trim().length < 20)
      next.message = 'Message must be at least 20 characters.';

    setErrors(next);

    return Object.keys(next).length === 0;
  };

  const handleChange = (k: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [k]: e.target.value } as FormState);
    setErrors({ ...errors, [k]: undefined });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    // simulate network request
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 1000);
  };

  return (
    <main className={`${styles.container} ${styles.pageTopSpacer}`}>
      {/* Page Hero */}
      <section className={styles.hero}>
        <div className={`${styles.heroInner} reveal`}>
          <h1 className={styles.title}>Let's Work Together</h1>
          <p className={styles.subtitle}>
            Tell us about your project and we'll get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* Two-column layout: form + contact info */}
      <section className={styles.columns}>
        <div className={styles.left}>
          {!sent ? (
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <label className={styles.label}>
                Full Name
                <input
                  className={styles.input}
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Your full name"
                  required
                />
                {errors.name && <div className={styles.error}>{errors.name}</div>}
              </label>

              <label className={styles.label}>
                Email Address
                <input
                  className={styles.input}
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="you@company.com"
                  required
                />
                {errors.email && <div className={styles.error}>{errors.email}</div>}
              </label>

              <label className={styles.label}>
                Company Name (optional)
                <input
                  className={styles.input}
                  value={form.company}
                  onChange={handleChange('company')}
                  placeholder="Company name"
                />
              </label>

              <label className={styles.label}>
                Service Needed
                <select className={styles.select} value={form.service} onChange={handleChange('service')}>
                  <option>Web Development</option>
                  <option>Mobile Apps</option>
                  <option>AI & Machine Learning</option>
                  <option>Cloud & DevOps</option>
                  <option>Enterprise Software</option>
                  <option>UI/UX Design</option>
                  <option>Not Sure Yet</option>
                </select>
              </label>

              <label className={styles.label}>
                Project Budget
                <select className={styles.select} value={form.budget} onChange={handleChange('budget')}>
                  <option value="" disabled hidden>Select budget range</option>
                  <option>Under $5K</option>
                  <option>$5K–$20K</option>
                  <option>$20K–$50K</option>
                  <option>$50K+</option>
                </select>
              </label>

              <label className={styles.label}>
                Message
                <textarea
                  className={styles.textarea}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Tell us about goals, timeline, and any constraints."
                  required
                  rows={6}
                />
                {errors.message && <div className={styles.error}>{errors.message}</div>}
              </label>

              <div className={styles.formActions}>
                <button className={styles.submit} type="submit" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          ) : (
            <div className={styles.successCard} role="status">
              <div className={styles.successEmoji}>✅</div>
              <h3>Message Sent! Thanks for reaching out.</h3>
              <p>We'll contact you within 24 hours.</p>
            </div>
          )}
        </div>

        <aside className={styles.right}>
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>📧</div>
            <div>
              <div className={styles.infoLabel}>Email</div>
              <div className={styles.infoValue}>hello@ktech.io</div>
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>📞</div>
            <div>
              <div className={styles.infoLabel}>Phone</div>
              <div className={styles.infoValue}>+92 21 1234 5678</div>
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>📍</div>
            <div>
              <div className={styles.infoLabel}>Location</div>
              <div className={styles.infoValue}>Karachi, Pakistan</div>
            </div>
          </div>

          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>⏰</div>
            <div>
              <div className={styles.infoLabel}>Office Hours</div>
              <div className={styles.infoValue}>Mon–Fri, 9AM–6PM PKT</div>
            </div>
          </div>
        </aside>
      </section>

      {/* Bottom strip */}
      <section className={styles.bottomStrip}>
        <span>Follow us:</span>
        <nav className={styles.socials}>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
      </section>
    </main>
  );
};

export default Contact;
