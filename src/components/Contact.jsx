import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Copy,
  Check,
  Send,
  AlertCircle,
  CheckCircle2,
  Loader2,
  ArrowUpRight,
} from 'lucide-react';
import SignatureMark from './SignatureMark';
import { resumeData } from '../data/resumeData';

// Replace these placeholder values with your EmailJS credentials
// (or define VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY in .env)
const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY',
};

const INITIAL_FORM = { name: '', email: '', message: '' };

export default function Contact() {
  const { contact } = resumeData;
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error' | 'unconfigured'
  const [statusMessage, setStatusMessage] = useState('');

  const isEmailJSConfigured =
    EMAILJS_CONFIG.serviceId !== 'YOUR_SERVICE_ID' &&
    EMAILJS_CONFIG.templateId !== 'YOUR_TEMPLATE_ID' &&
    EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY';

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status !== 'idle') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    if (!isEmailJSConfigured) {
      setStatus('unconfigured');
      setStatusMessage(
        'EmailJS credentials are still set to placeholders. Update EMAILJS_CONFIG in src/components/Contact.jsx (or .env) with your Service ID, Template ID, and Public Key.'
      );
      return;
    }

    setStatus('sending');
    setStatusMessage('');

    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: form.name.trim(),
          name: form.name.trim(),
          from_email: form.email.trim(),
          email: form.email.trim(),
          reply_to: form.email.trim(),
          title: `Portfolio Inquiry from ${form.name.trim()}`,
          message: form.message.trim(),
        },
        { publicKey: EMAILJS_CONFIG.publicKey }
      );

      setStatus('sent');
      setStatusMessage('Thank you! Your message has been sent successfully.');
      setForm(INITIAL_FORM);
    } catch (err) {
      const detail = err?.text || err?.message;
      setStatus('error');
      setStatusMessage(
        detail
          ? `EmailJS error (${err?.status || 'request failed'}): ${detail}. You can also email ${contact.email} directly.`
          : `Unable to send via EmailJS right now. Please try again or email ${contact.email} directly.`
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const mailtoPrefilled = `mailto:${contact.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#00383E] via-[#021933] to-[#02132B] text-[#F8FCFC] py-24 sm:py-32 lg:py-36"
    >
      {/* Atmospheric Horizon Illumination & Refracted Aqua Prism */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-[440px] w-[760px] rounded-full blur-3xl opacity-35"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(181, 225, 230, 0.35), rgba(2, 144, 153, 0.15) 55%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[-6%] h-80 w-56 rotate-[-18deg] blur-2xl opacity-20"
        style={{
          background: 'linear-gradient(180deg, rgba(234, 245, 244, 0.25), transparent 80%)',
        }}
      />
      <div className="grain-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Oversized Editorial Finale Title */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="border-b border-[#B5E1E6]/15 pb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#B5E1E6]">
            07 / CONTACT
          </span>
          <h2 className="mt-4 font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.5rem,7.2vw,5.75rem)] text-[#F8FCFC] max-w-5xl">
            LET&apos;S CREATE SOMETHING{' '}
            <span className="text-crystal-dark">RELIABLE.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#91AEB5]">
            Have an interesting opportunity, a challenging product, or simply want to connect?
            I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Frosted Glass Contact Panel & Handwritten Signature */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Prominent Frosted Glass Email CTA */}
            <div className="glass-panel rounded-2xl p-6 sm:p-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B5E1E6]">
                Direct Email
              </span>
              <a
                href={`mailto:${contact.email}`}
                className="mt-2 block font-display text-xl sm:text-2xl font-semibold text-[#F8FCFC] break-all hover:text-[#B5E1E6] transition-colors"
              >
                {contact.email}
              </a>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="btn-crystal inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8FCFC]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Send Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-crystal-secondary inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#EAF5F4] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#B5E1E6]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#B5E1E6]" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Verified Contact Details */}
            <ul className="space-y-4 text-sm sm:text-base">
              <li>
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-3.5 text-[#EAF5F4]/90 hover:text-[#B5E1E6] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#029099]" />
                  <span>{contact.phone}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-3.5 text-[#EAF5F4]/90">
                <MapPin className="h-4 w-4 text-[#029099]" />
                <span>{contact.location}</span>
              </li>
              <li>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3.5 text-[#EAF5F4]/90 hover:text-[#B5E1E6] transition-colors"
                >
                  <Linkedin className="h-4 w-4 text-[#029099]" />
                  <span>linkedin.com/in/md-hassan-466466230</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#91AEB5]" />
                </a>
              </li>
              {contact.github && (
                <li>
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3.5 text-[#EAF5F4]/90 hover:text-[#B5E1E6] transition-colors"
                  >
                    <Github className="h-4 w-4 text-[#029099]" />
                    <span>github.com/hassansep03</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#91AEB5]" />
                  </a>
                </li>
              )}
            </ul>

            {/* Handwritten Signature Sign-off */}
            <div className="pt-4">
              <SignatureMark
                sizeClass="text-5xl sm:text-6xl"
                colorClass="text-[#B5E1E6]"
                strokeColor="#B5E1E6"
                crystal
              />
            </div>
          </motion.div>

          {/* Right Column: Frosted Glass Contact Form powered by EmailJS */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-7 sm:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#91AEB5] mb-2"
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
                    disabled={status === 'sending'}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full rounded-xl border border-[#DCEFFA]/20 bg-[#02132B]/55 px-4 py-3 text-sm text-[#F8FCFC] placeholder:text-[#91AEB5]/50 transition-colors focus:border-[#B5E1E6]/65 focus:outline-none disabled:opacity-60"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-[#B5E1E6]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#91AEB5] mb-2"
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
                    disabled={status === 'sending'}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full rounded-xl border border-[#DCEFFA]/20 bg-[#02132B]/55 px-4 py-3 text-sm text-[#F8FCFC] placeholder:text-[#91AEB5]/50 transition-colors focus:border-[#B5E1E6]/65 focus:outline-none disabled:opacity-60"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-[#B5E1E6]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#91AEB5] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share details about a QA role, project, or collaboration..."
                  disabled={status === 'sending'}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full rounded-xl border border-[#DCEFFA]/20 bg-[#02132B]/55 px-4 py-3 text-sm text-[#F8FCFC] placeholder:text-[#91AEB5]/50 transition-colors focus:border-[#B5E1E6]/65 focus:outline-none resize-y disabled:opacity-60"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-[#B5E1E6]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-crystal inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8FCFC] cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>

              {status === 'sent' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-[#B5E1E6]/45 bg-[#00383E]/70 backdrop-blur-md p-5 text-sm text-[#EAF5F4]"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B5E1E6] mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#F8FCFC]">{statusMessage}</p>
                    <p className="mt-1 text-xs text-[#B5E1E6]/85">
                      I&apos;ll get back to you at your email address soon.
                    </p>
                  </div>
                </div>
              )}

              {(status === 'error' || status === 'unconfigured') && (
                <div
                  role="status"
                  className="rounded-2xl border border-[#DCEFFA]/35 bg-[#00383E]/65 backdrop-blur-md p-5 text-sm text-[#EAF5F4]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="h-5 w-5 shrink-0 text-[#B5E1E6] mt-0.5" />
                    <p className="text-xs leading-relaxed text-[#EAF5F4]/90">{statusMessage}</p>
                  </div>
                  <a
                    href={mailtoPrefilled}
                    className="btn-crystal mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8FCFC]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open in Email App</span>
                  </a>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
