import React, { useState } from 'react';
import {
  ExternalLink,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  User,
} from 'lucide-react';
import { CONTACT_DETAILS } from '../data/chapterContent';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (!cleanName || !cleanEmail || !cleanMsg) {
      setFeedback({
        type: 'error',
        text: 'Please complete your name, email address, and message.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFeedback({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    setFeedback({
      type: 'success',
      text: `Thank you, ${cleanName}. Your inquiry for IEEE CIS IIT (${CONTACT_DETAILS.branchEmail}) has been recorded.`,
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 w-full px-5 sm:px-8 lg:px-10 py-16 sm:py-24 border-t border-[#DCEAF4]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Heading */}
        <div className="flex items-baseline justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0277BD]">
              Get in Touch
            </p>
            <h2
              id="contact-heading"
              className="mt-1.5 font-display font-bold tracking-[-0.025em] text-[#03253E] text-2xl sm:text-3xl lg:text-4xl"
            >
              Contact
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-xs text-[#4A6B85] whitespace-nowrap shrink-0">
            @ieeecisiit · Colombo 00400
          </span>
        </div>

        {/* Wireframe 2-Column Layout: Form Left, Details & Channels Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Inquiry Form */}
          <div className="lg:col-span-6 rounded-xl border border-[#DCEAF4] bg-white/95 p-6 sm:p-7 shadow-xs">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (feedback) setFeedback(null);
                    }}
                    placeholder="Name"
                    className="w-full rounded-lg border border-[#DCEAF4] bg-[#F6FAFD] px-3.5 py-2.5 text-sm text-[#03253E] placeholder:text-[#4A6B85] focus:border-[#009FE3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#009FE3]/25 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (feedback) setFeedback(null);
                    }}
                    placeholder="Email"
                    className="w-full rounded-lg border border-[#DCEAF4] bg-[#F6FAFD] px-3.5 py-2.5 text-sm text-[#03253E] placeholder:text-[#4A6B85] focus:border-[#009FE3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#009FE3]/25 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (feedback) setFeedback(null);
                  }}
                  placeholder="Message"
                  className="w-full rounded-lg border border-[#DCEAF4] bg-[#F6FAFD] px-3.5 py-2.5 text-sm text-[#03253E] placeholder:text-[#4A6B85] focus:border-[#009FE3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#009FE3]/25 transition-colors resize-none"
                />
              </div>

              {feedback && (
                <p
                  role="status"
                  className={`text-xs font-medium ${
                    feedback.type === 'error'
                      ? 'text-[#03395E]'
                      : 'text-[#0277BD]'
                  }`}
                >
                  {feedback.text}
                </p>
              )}

              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#03395E] text-white text-xs sm:text-sm font-semibold hover:bg-[#02263F] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
              >
                Send message
              </button>
            </form>
          </div>

          {/* Right Column: Chapter Contact Details & Social/IEEE Channels */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              {/* Chapter Chair */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full border border-[#DCEAF4] bg-white flex items-center justify-center text-[#0277BD] shrink-0">
                  <User className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0277BD]">
                    {CONTACT_DETAILS.chairRole}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#03253E]">
                    {CONTACT_DETAILS.chairName}
                  </p>
                  <a
                    href={`mailto:${CONTACT_DETAILS.chairEmail}`}
                    className="text-[13px] text-[#1E3A52] hover:text-[#009FE3] transition-colors"
                  >
                    {CONTACT_DETAILS.chairEmail}
                  </a>
                </div>
              </div>

              {/* Student Branch Email */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full border border-[#DCEAF4] bg-white flex items-center justify-center text-[#0277BD] shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0277BD]">
                    IEEE Student Branch of IIT
                  </p>
                  <a
                    href={`mailto:${CONTACT_DETAILS.branchEmail}`}
                    className="mt-0.5 inline-block text-sm font-medium text-[#03253E] hover:text-[#009FE3] transition-colors"
                  >
                    {CONTACT_DETAILS.branchEmail}
                  </a>
                </div>
              </div>

              {/* Campus Location */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full border border-[#DCEAF4] bg-white flex items-center justify-center text-[#0277BD] shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0277BD]">
                    Campus Location
                  </p>
                  <p className="mt-0.5 text-sm text-[#1E3A52]">
                    {CONTACT_DETAILS.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Social & IEEE Links Row */}
            <div className="pt-5 border-t border-[#DCEAF4]">
              <p className="text-xs font-semibold text-[#4A6B85] mb-3">
                Official Social & IEEE Channels ({CONTACT_DETAILS.handle})
              </p>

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
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#DCEAF4] bg-white text-xs font-semibold text-[#03395E] hover:border-[#009FE3] hover:text-[#0277BD] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
                    >
                      {isInstagram ? (
                        <Instagram className="w-3.5 h-3.5 text-[#009FE3]" aria-hidden="true" />
                      ) : isLinkedin ? (
                        <Linkedin className="w-3.5 h-3.5 text-[#009FE3]" aria-hidden="true" />
                      ) : (
                        <Globe className="w-3.5 h-3.5 text-[#009FE3]" aria-hidden="true" />
                      )}
                      <span>{channel.label}</span>
                      <ExternalLink className="w-3 h-3 text-[#4A6B85]" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
