import React, { useState } from 'react';
import {
  ExternalLink,
  Globe,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  Send,
  User,
} from 'lucide-react';
import { CONTACT_DETAILS } from '../data/chapterContent';
import {
  CONTACT_RECIPIENT_EMAIL,
  submitContactInquiry,
} from '../utils/contactSubmission';

function triggerMailtoFallback(href: string): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const link = document.createElement('a');
    link.href = href;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
    mailtoHref?: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setFeedback(null);
    setIsSubmitting(true);

    const configuredEndpoint =
      (
        import.meta as {
          env?: Record<string, string | undefined>;
        }
      ).env?.VITE_CONTACT_ENDPOINT ?? '';

    const result = await submitContactInquiry({
      input: { name, email, subject, message },
      recipient: CONTACT_DETAILS.inquiryEmail || CONTACT_RECIPIENT_EMAIL,
      endpoint: configuredEndpoint,
      openMailto: triggerMailtoFallback,
    });

    setIsSubmitting(false);
    setFeedback({
      type: result.status,
      text: result.text,
      mailtoHref: result.mailtoHref,
    });

    if (result.status === 'success') {
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 w-full scroll-mt-20 sm:scroll-mt-24 px-5 sm:px-8 lg:px-10 py-16 sm:py-24 border-t border-[#009FE3]/35 bg-gradient-to-br from-[#03395E] via-[#025A8E] to-[#026AA3] text-white overflow-hidden"
    >
      {/* Subtle IEEE CIS Cobalt Atmospheric Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_75%_at_12%_18%,rgba(0,159,227,0.24)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_88%_85%,rgba(125,211,252,0.14)_0%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-[1440px]">
        {/* 2-Column Layout: Left Blue Details, Right Elevated White Form Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center">
          {/* Left Column: Heading, Channels & Direct Contact */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7DD3FC]">
                Get in Touch · {CONTACT_DETAILS.handle}
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display font-bold tracking-[-0.025em] text-white text-3xl sm:text-4xl lg:text-[2.5rem] leading-[1.12]"
              >
                Let&apos;s Connect &amp; Collaborate
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#E0F2FE] max-w-xl">
                Reach out to the IEEE Computational Intelligence Society Student Branch
                Chapter at IIT Colombo for workshops, industry partnerships, speaker
                sessions, and student collaborations.
              </p>
            </div>

            {/* Social Icon Row & Official Channels */}
            <div className="flex flex-wrap items-center gap-2.5">
              {CONTACT_DETAILS.channels.map((channel) => {
                const isInstagram = channel.label === 'Instagram';
                const isLinkedin = channel.label === 'LinkedIn';
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#BAE6FD]/30 bg-[#02263F]/45 text-xs font-semibold text-white hover:border-[#009FE3] hover:bg-[#009FE3] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BAE6FD]"
                  >
                    {isInstagram ? (
                      <Instagram className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                    ) : isLinkedin ? (
                      <Linkedin className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                    ) : (
                      <Globe className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                    )}
                    <span>{channel.label}</span>
                    <ExternalLink className="w-3 h-3 text-[#BAE6FD]" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            {/* Direct Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 rounded-xl border border-[#BAE6FD]/20 bg-[#02263F]/35 p-4">
                <div className="w-9 h-9 rounded-full border border-[#BAE6FD]/30 bg-[#009FE3]/20 flex items-center justify-center text-[#7DD3FC] shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#BAE6FD]">
                    Student Branch Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_DETAILS.branchEmail}`}
                    className="mt-0.5 block text-sm font-semibold text-white hover:text-[#7DD3FC] transition-colors truncate"
                  >
                    {CONTACT_DETAILS.branchEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-[#BAE6FD]/20 bg-[#02263F]/35 p-4">
                <div className="w-9 h-9 rounded-full border border-[#BAE6FD]/30 bg-[#009FE3]/20 flex items-center justify-center text-[#7DD3FC] shrink-0">
                  <User className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#BAE6FD]">
                    {CONTACT_DETAILS.chairRole}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white truncate">
                    {CONTACT_DETAILS.chairName}
                  </p>
                  <a
                    href={`mailto:${CONTACT_DETAILS.chairEmail}`}
                    className="block text-xs text-[#BAE6FD] hover:text-white transition-colors truncate"
                  >
                    {CONTACT_DETAILS.chairEmail}
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Elevated White Contact Form Card */}
          <div className="lg:col-span-6 rounded-2xl border border-white/80 bg-white p-6 sm:p-8 shadow-xl shadow-[#02263F]/25 text-[#03253E]">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0277BD]">
                Direct Inquiry
              </p>
              <h3 className="mt-1 font-display font-bold text-xl sm:text-2xl text-[#03253E]">
                Send us a message
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#4A6B85]">
                Have a question about events, membership, or sponsorship? We&apos;ll route
                your note directly to the IIT IEEE CIS chapter team.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1E3A52] mb-1.5"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    disabled={isSubmitting}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (feedback) setFeedback(null);
                    }}
                    placeholder="Kasun Perera"
                    className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FBFE] px-3.5 py-2.5 text-sm text-[#03253E] placeholder:text-[#64748B] focus:border-[#009FE3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#009FE3]/20 transition-colors disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1E3A52] mb-1.5"
                  >
                    YOUR EMAIL
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    disabled={isSubmitting}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (feedback) setFeedback(null);
                    }}
                    placeholder="you@iit.ac.lk"
                    className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FBFE] px-3.5 py-2.5 text-sm text-[#03253E] placeholder:text-[#64748B] focus:border-[#009FE3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#009FE3]/20 transition-colors disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1E3A52] mb-1.5"
                >
                  SUBJECT
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  disabled={isSubmitting}
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder="Partnership, Workshop, or Membership Inquiry"
                  className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FBFE] px-3.5 py-2.5 text-sm text-[#03253E] placeholder:text-[#64748B] focus:border-[#009FE3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#009FE3]/20 transition-colors disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1E3A52] mb-1.5"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  disabled={isSubmitting}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder="Tell us how you would like to collaborate with IEEE CIS IIT..."
                  className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FBFE] px-3.5 py-2.5 text-sm text-[#03253E] placeholder:text-[#64748B] focus:border-[#009FE3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#009FE3]/20 transition-colors resize-none disabled:opacity-60"
                />
              </div>

              {isSubmitting && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg px-3.5 py-2.5 text-xs font-medium bg-[#F0F9FF] text-[#0369A1] border border-[#BAE6FD] flex items-center gap-2"
                >
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
                  <span>Routing your inquiry to {CONTACT_RECIPIENT_EMAIL}...</span>
                </div>
              )}

              {!isSubmitting && feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg px-3.5 py-2.5 text-xs font-medium space-y-1.5 ${
                    feedback.type === 'error'
                      ? 'bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA]'
                      : 'bg-[#F0F9FF] text-[#0369A1] border border-[#BAE6FD]'
                  }`}
                >
                  <p>{feedback.text}</p>
                  {feedback.mailtoHref && (
                    <a
                      href={feedback.mailtoHref}
                      className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-2 hover:opacity-80"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Open email draft to {CONTACT_RECIPIENT_EMAIL}</span>
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#03395E] text-white text-sm font-semibold hover:bg-[#025A8E] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 text-[#7DD3FC] animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="w-4 h-4 text-[#7DD3FC]" aria-hidden="true" />
                )}
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
