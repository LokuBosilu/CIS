import React, { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { DRAWER_CONTENT, DrawerSectionId } from '../data/chapterContent';

interface HeroDrawerProps {
  section: DrawerSectionId | null;
  onClose: () => void;
  onNavigate: (target: DrawerSectionId) => void;
}

export const HeroDrawer: React.FC<HeroDrawerProps> = ({
  section,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (!section) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [section, onClose]);

  if (!section) return null;

  const content = DRAWER_CONTENT[section];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end p-4 sm:p-6 bg-[#02263F]/20"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hero-drawer-title"
        className="w-full max-w-md max-h-[88dvh] overflow-y-auto rounded-2xl border border-[#DCEAF4] bg-[#F6FAFD] shadow-2xl p-6 sm:p-7 text-[#03253E]"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DCEAF4]">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0277BD]">
              {content.eyebrow}
            </p>
            <h2
              id="hero-drawer-title"
              className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#03253E]"
            >
              {content.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#DCEAF4] bg-white text-[#1E3A52] hover:text-[#03395E] hover:border-[#009FE3] transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#1E3A52]">{content.summary}</p>

        <div className="mt-5 divide-y divide-[#DCEAF4] border-y border-[#DCEAF4]">
          {content.items.map((item) => (
            <div key={item.heading} className="py-3.5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-sm font-semibold text-[#03395E]">
                  {item.heading}
                </h3>
                {item.meta && (
                  <span className="font-mono text-[11px] text-[#4A6B85] whitespace-nowrap shrink-0">
                    {item.meta}
                  </span>
                )}
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-[#1E3A52]">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {content.primaryActionLabel && content.primaryActionTarget ? (
            <button
              type="button"
              onClick={() => onNavigate(content.primaryActionTarget!)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#03395E] text-white text-xs sm:text-sm font-semibold hover:bg-[#02263F] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
            >
              <span>{content.primaryActionLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <span className="text-xs text-[#4A6B85] font-medium">
              IEEE Region 10 · Sri Lanka Section · CIS11
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-2 rounded-lg border border-[#DCEAF4] bg-white text-xs sm:text-sm font-medium text-[#1E3A52] hover:border-[#009FE3] hover:text-[#03395E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Back to Hero
          </button>
        </div>
      </div>
    </div>
  );
};
