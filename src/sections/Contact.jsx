import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Send,
  Github,
  Linkedin,
  Instagram,
  Mail,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  Copy,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import LiveClock from '../components/LiveClock';
import GhostSectionWord from '../components/GhostSectionWord';
import { SITE_CONFIG, SOCIAL_LINKS } from '../data/socialLinks';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact({ onCopyEmail }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (!form.message.trim() || form.message.trim().length < 3) {
      nextErrors.message = 'Please enter a message (at least 3 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('loading');
    setStatusMessage('');

    try {
      const {
        web3formsKey,
        formspreeFormId,
        formsubmitTarget,
        emailjs: emailjsCfg,
        contactEmail,
      } = SITE_CONFIG;

      if (web3formsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3formsKey,
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
            from_name: `${form.name.trim()} via vedant.dev`,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data?.success) {
          throw new Error(data?.message || 'Form submission failed. Please try again later.');
        }

        setStatus('success');
        setStatusMessage('Thank you! Your message has been sent successfully.');
        setForm(INITIAL_FORM);
        return;
      }

      if (formspreeFormId) {
        const res = await fetch(`https://formspree.io/f/${formspreeFormId}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error('Form submission failed. Please try again later.');
        }

        setStatus('success');
        setStatusMessage('Thank you! Your message has been sent successfully.');
        setForm(INITIAL_FORM);
        return;
      }

      if (emailjsCfg.serviceId && emailjsCfg.templateId && emailjsCfg.publicKey) {
        await emailjs.send(
          emailjsCfg.serviceId,
          emailjsCfg.templateId,
          {
            from_name: form.name.trim(),
            from_email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          },
          { publicKey: emailjsCfg.publicKey }
        );

        setStatus('success');
        setStatusMessage('Thank you! Your message has been sent successfully.');
        setForm(INITIAL_FORM);
        return;
      }

      const directTarget = formsubmitTarget || contactEmail;
      if (directTarget) {
        const payload = new FormData();
        payload.append('name', form.name.trim());
        payload.append('email', form.email.trim());
        payload.append('_subject', form.subject.trim());
        payload.append('message', form.message.trim());

        const res = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(directTarget)}`,
          {
            method: 'POST',
            headers: {
              Accept: 'application/json',
            },
            body: payload,
          }
        );

        const data = await res.json().catch(() => ({}));
        if (res.status >= 500 || /server error/i.test(data?.message || '')) {
          throw new Error(
            `FormSubmit relay returned a server error (${res.status}) — common on localhost or before the endpoint is activated. Add a free Web3Forms key (VITE_WEB3FORMS_ACCESS_KEY) or Formspree ID in .env for instant delivery, or email ${contactEmail || directTarget} directly.`
          );
        }

        if (!res.ok) {
          throw new Error(data?.message || 'Unable to deliver message right now.');
        }

        if (
          typeof data?.message === 'string' &&
          data.message.toLowerCase().includes('activation')
        ) {
          setStatus('success');
          setStatusMessage(
            `One-time verification sent to ${contactEmail || directTarget}. Click "Activate Form" in your inbox once, then all submissions will arrive directly.`
          );
          return;
        }

        if (data?.success === false || data?.success === 'false') {
          throw new Error(data?.message || 'Unable to deliver message right now.');
        }

        setStatus('success');
        setStatusMessage('Thank you! Your message has been sent directly.');
        setForm(INITIAL_FORM);
        return;
      }

      // No form provider configured
      setStatus('error');
      setStatusMessage(
        'Contact form provider is not configured yet. Add VITE_WEB3FORMS_ACCESS_KEY, VITE_FORMSPREE_FORM_ID, or EmailJS keys in .env.'
      );
    } catch (err) {
      setStatus('error');
      setStatusMessage(
        err?.message || 'Unable to send your message right now. Please try again.'
      );
    }
  };

  const inputBaseClass =
    'w-full rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3.5 text-sm sm:text-base text-[var(--ink)] placeholder:text-[var(--mut)]/70 transition-all focus:outline-none focus:border-[var(--ac)] focus:ring-4 focus:ring-[var(--ac)]/15';

  return (
    <section id="contact" className="relative overflow-x-clip pt-24 sm:pt-32">
      <GhostSectionWord word="CONTACT" direction="right" />
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-6">
        <div className="rounded-[24px] sm:rounded-[32px] border border-[var(--line)] bg-[var(--card)] p-5 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 items-stretch">
            {/* Left Info Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 min-w-0 flex flex-col justify-between"
            >
              <div>
                <SectionHeading
                  eyebrow="Get in Touch"
                  title="Let's Build Something Together."
                  subtitle="Have an exciting project, opportunity, or idea? I'd love to connect."
                  className="mb-4"
                  titleClassName="text-[clamp(24px,3.1vw,42px)] leading-[1.08] tracking-[-0.03em]"
                />
                <div className="mb-6">
                  <LiveClock />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
                {SOCIAL_LINKS.map((social, idx) => {
                  const Icon = SOCIAL_ICONS[social.id] || ExternalLink;
                  return (
                    <div
                      key={social.id}
                      className="float-pill"
                      style={{ animationDelay: `${idx * -0.85}s` }}
                    >
                      <motion.a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -3 }}
                        className="flex h-full items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3.5 text-[var(--ink)] hover:border-[var(--ac)] transition-colors no-underline group min-w-0"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--card)] border border-[var(--line)] text-[var(--ac)]">
                            <Icon className="h-[18px] w-[18px]" />
                          </span>
                          <div className="min-w-0">
                            <strong className="block text-sm font-bold truncate">{social.name}</strong>
                            <span className="block text-xs text-[var(--mut)] truncate">{social.handle}</span>
                          </div>
                        </div>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--mut)] group-hover:text-[var(--ac)] transition-colors" />
                      </motion.a>
                    </div>
                  );
                })}

                {SITE_CONFIG.contactEmail ? (
                  <div className="float-pill" style={{ animationDelay: '-2.55s' }}>
                    <motion.button
                      type="button"
                      onClick={onCopyEmail}
                      whileHover={{ y: -3 }}
                      title="Click to copy email address"
                      className="flex h-full w-full text-left items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3.5 text-[var(--ink)] hover:border-[var(--ac)] transition-colors cursor-pointer group min-w-0"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--card)] border border-[var(--line)] text-[var(--ac2)]">
                          <Mail className="h-[18px] w-[18px]" />
                        </span>
                        <div className="min-w-0">
                          <strong className="block text-sm font-bold truncate">Email (Copy)</strong>
                          <span className="block text-xs text-[var(--mut)] truncate">
                            {SITE_CONFIG.contactEmail}
                          </span>
                        </div>
                      </div>
                      <Copy className="h-3.5 w-3.5 shrink-0 text-[var(--mut)] group-hover:text-[var(--ac)] transition-colors" />
                    </motion.button>
                  </div>
                ) : (
                  <motion.a
                    href="#contact-name"
                    whileHover={{ y: -3 }}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-[var(--line)] bg-[var(--bg)]/60 p-3.5 text-[var(--ink)] hover:border-[var(--ac)] transition-colors no-underline group min-w-0"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--card)] border border-[var(--line)] text-[var(--ac2)]">
                        <Mail className="h-[18px] w-[18px]" />
                      </span>
                      <div className="min-w-0">
                        <strong className="block text-sm font-bold truncate">Direct Email</strong>
                        <span className="block text-xs text-[var(--mut)] truncate">
                          Configurable · Send note
                        </span>
                      </div>
                    </div>
                  </motion.a>
                )}
              </div>
            </motion.div>

            {/* Right Contact Form */}
            <motion.form
              onSubmit={handleSubmit}
              noValidate
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-6 min-w-0 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg)]/45 p-4 sm:p-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--mut)] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className={inputBaseClass}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-semibold text-rose-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--mut)] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className={inputBaseClass}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-semibold text-rose-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-bold uppercase tracking-wider text-[var(--mut)] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, opportunity, or collaboration"
                  required
                  className={inputBaseClass}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs font-semibold text-rose-500">{errors.subject}</p>
                )}
              </div>

              <div className="flex-1 flex flex-col">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-wider text-[var(--mut)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  required
                  className={`${inputBaseClass} flex-1 min-h-[130px] resize-y`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-semibold text-rose-500">{errors.message}</p>
                )}
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm font-medium text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm font-medium text-rose-600 dark:text-rose-300"
                >
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>{statusMessage}</span>
                </div>
              )}

              <div className="pt-1">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={status === 'loading'}
                  className="w-full sm:w-auto"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
