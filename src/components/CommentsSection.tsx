import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { INITIAL_COMMENTS } from '../data/chapterContent';
import { submitComment } from '../utils/commentSubmission';

export const CommentsSection: React.FC = () => {
  const comments = INITIAL_COMMENTS;
  const [nameInput, setNameInput] = useState('');
  const [bodyInput, setBodyInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setStatusMessage(null);
    setIsSubmitting(true);

    const configuredEndpoint = (import.meta.env.VITE_COMMENTS_ENDPOINT ?? '').trim();

    const result = await submitComment({
      input: { name: nameInput, comment: bodyInput },
      endpoint: configuredEndpoint,
    });

    setIsSubmitting(false);
    setStatusMessage({
      type: result.status,
      text: result.text,
    });

    if (result.status === 'success') {
      setNameInput('');
      setBodyInput('');
    }
  };

  // Duplicate list for seamless left-to-right marquee loop
  const rowOne = [...comments, ...comments];
  const reversed = [...comments].reverse();
  const rowTwo = [...reversed, ...reversed];

  return (
    <section
      id="comments"
      aria-labelledby="comments-heading"
      className="relative z-10 w-full px-5 sm:px-8 lg:px-10 pt-8 md:pt-24 pb-16 sm:pb-24 border-t border-[#DCEAF4]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Heading */}
        <div className="flex items-baseline justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0277BD]">
              Chapter Community
            </p>
            <h2
              id="comments-heading"
              className="mt-1.5 font-display font-bold tracking-[-0.025em] text-[#03253E] text-2xl sm:text-3xl lg:text-4xl"
            >
              Comments
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-xs text-[#4A6B85] whitespace-nowrap shrink-0">
            Student & Alumni Notes
          </span>
        </div>

        {/* Wireframe 2-Column Layout: Form on Left, Moving Left-to-Right Stream on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Leave a comment form */}
          <div className="lg:col-span-5 rounded-xl border border-[#DCEAF4] bg-white/95 p-6 shadow-xs">
            <h3 className="font-display text-base font-bold text-[#03253E]">
              Leave a comment
            </h3>
            <p className="mt-1 text-xs text-[#4A6B85]">
              Share reflections from PRESTIGE, ConnectX, BotWars, or ModelX.
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5" noValidate>
              <div>
                <label
                  htmlFor="comment-author-name"
                  className="sr-only"
                >
                  Your name
                </label>
                <input
                  id="comment-author-name"
                  type="text"
                  disabled={isSubmitting}
                  value={nameInput}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    if (statusMessage) setStatusMessage(null);
                  }}
                  placeholder="Your name"
                  maxLength={60}
                  className="w-full rounded-lg border border-[#DCEAF4] bg-[#F6FAFD] px-3.5 py-2.5 text-sm text-[#03253E] placeholder:text-[#4A6B85] focus:border-[#009FE3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#009FE3]/25 transition-colors disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="comment-message-body"
                  className="sr-only"
                >
                  Write a comment
                </label>
                <textarea
                  id="comment-message-body"
                  rows={4}
                  disabled={isSubmitting}
                  value={bodyInput}
                  onChange={(e) => {
                    setBodyInput(e.target.value);
                    if (statusMessage) setStatusMessage(null);
                  }}
                  placeholder="Write a comment"
                  maxLength={280}
                  className="w-full rounded-lg border border-[#DCEAF4] bg-[#F6FAFD] px-3.5 py-2.5 text-sm text-[#03253E] placeholder:text-[#4A6B85] focus:border-[#009FE3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#009FE3]/25 transition-colors resize-none disabled:opacity-60"
                />
              </div>

              {isSubmitting && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg px-3.5 py-2.5 text-xs font-medium bg-[#F0F9FF] text-[#0369A1] border border-[#BAE6FD] flex items-center gap-2"
                >
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
                  <span>Submitting your comment...</span>
                </div>
              )}

              {!isSubmitting && statusMessage && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg px-3.5 py-2.5 text-xs font-medium ${
                    statusMessage.type === 'error'
                      ? 'bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA]'
                      : 'bg-[#F0F9FF] text-[#0369A1] border border-[#BAE6FD]'
                  }`}
                >
                  {statusMessage.text}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#03395E] text-white text-xs sm:text-sm font-semibold hover:bg-[#02263F] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting && (
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
                )}
                <span>{isSubmitting ? 'Posting...' : 'Post'}</span>
              </button>
            </form>
          </div>

          {/* Right Column: Continuous Left-to-Right Marquee of Community Comment Cards */}
          <div className="lg:col-span-7 overflow-hidden space-y-4">
            {/* Stream Row 1: Left-to-Right */}
            <div className="marquee-container w-full overflow-hidden py-1">
              <div className="marquee-track-ltr gap-4">
                {rowOne.map((comment, idx) => {
                  const isDup = idx >= comments.length;
                  return (
                    <article
                      key={`r1-${comment.id}-${idx}`}
                      aria-hidden={isDup ? true : undefined}
                      className="w-[300px] sm:w-[340px] shrink-0 rounded-xl border border-[#DCEAF4] bg-white/95 p-4 shadow-xs"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          aria-hidden="true"
                          className="w-10 h-10 rounded-full bg-[#EBF4FA] border border-[#DCEAF4] flex items-center justify-center font-display text-xs font-bold text-[#0277BD] shrink-0"
                        >
                          {comment.initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <h4 className="font-display text-sm font-semibold text-[#03253E] truncate">
                              {comment.author}
                            </h4>
                            <span className="text-[11px] text-[#4A6B85] whitespace-nowrap shrink-0">
                              {comment.timestamp}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[13px] leading-relaxed text-[#1E3A52]">
                            {comment.body}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Stream Row 2: Left-to-Right (offset cadence) */}
            <div className="marquee-container w-full overflow-hidden py-1">
              <div
                className="marquee-track-ltr gap-4"
                style={{ animationDuration: '46s' }}
              >
                {rowTwo.map((comment, idx) => {
                  const isDup = idx >= reversed.length;
                  return (
                    <article
                      key={`r2-${comment.id}-${idx}`}
                      aria-hidden={isDup ? true : undefined}
                      className="w-[300px] sm:w-[340px] shrink-0 rounded-xl border border-[#DCEAF4] bg-white/95 p-4 shadow-xs"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          aria-hidden="true"
                          className="w-10 h-10 rounded-full bg-[#EBF4FA] border border-[#DCEAF4] flex items-center justify-center font-display text-xs font-bold text-[#03395E] shrink-0"
                        >
                          {comment.initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <h4 className="font-display text-sm font-semibold text-[#03253E] truncate">
                              {comment.author}
                            </h4>
                            <span className="text-[11px] text-[#4A6B85] whitespace-nowrap shrink-0">
                              {comment.timestamp}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[13px] leading-relaxed text-[#1E3A52]">
                            {comment.body}
                          </p>
                        </div>
                      </div>
                    </article>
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
