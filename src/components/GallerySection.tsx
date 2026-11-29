import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/chapterContent';

export const GallerySection: React.FC = () => {
  const [activeDot, setActiveDot] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Pagination dots map to 3 showcase clusters (0: PRESTIGE, 1: ConnectX & BotWars, 2: ModelX)
  const dotGroups = [
    { label: 'PRESTIGE Series', offset: 0 },
    { label: 'ConnectX & BotWars', offset: 1 },
    { label: 'ModelX Hackathons', offset: 2 },
  ];

  // Duplicate list for seamless right-to-left marquee loop
  const trackItems = [...GALLERY_ITEMS, ...GALLERY_ITEMS];

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative z-10 w-full py-14 sm:py-20 border-t border-[#DCEAF4] overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 mb-7 sm:mb-9 flex items-baseline justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#0277BD]">
            Chapter Highlights
          </p>
          <h2
            id="gallery-heading"
            className="mt-1.5 font-display font-bold tracking-[-0.025em] text-[#03253E] text-2xl sm:text-3xl lg:text-4xl"
          >
            Moments
          </h2>
        </div>
        <span className="text-xs text-[#4A6B85] whitespace-nowrap shrink-0">
          PRESTIGE · ConnectX · BotWars · ModelX
        </span>
      </div>

      {/* Continuous Right-to-Left Marquee Track (pauses on hover, respects prefers-reduced-motion) */}
      <div className="marquee-container w-full overflow-hidden">
        <div
          className="marquee-track-rtl gap-5 px-5 sm:px-8"
          style={
            activeDot > 0
              ? { animationDelay: `${-activeDot * 10}s` }
              : undefined
          }
        >
          {trackItems.map((item, idx) => {
            const isDuplicate = idx >= GALLERY_ITEMS.length;
            const hasFailed = failedImages[item.id];
            return (
              <article
                key={`${item.id}-${idx}`}
                aria-hidden={isDuplicate ? true : undefined}
                className="w-[280px] sm:w-[330px] lg:w-[350px] shrink-0 rounded-xl border border-[#DCEAF4] bg-white/92 overflow-hidden shadow-xs transition-colors hover:border-[#009FE3]"
              >
                <div className="relative aspect-[16/10] w-full bg-[#EBF4FA] overflow-hidden">
                  {!hasFailed ? (
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#EBF4FA] to-[#DCEAF4] flex items-center justify-center p-4">
                      <span className="font-display text-sm font-semibold text-[#03395E]">
                        {item.title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-center gap-2 text-[11px] font-medium text-[#0277BD]">
                    <span>{item.programme}</span>
                    <span aria-hidden="true" className="text-[#4A6B85]">
                      ·
                    </span>
                    <span className="text-[#4A6B85] truncate">{item.edition}</span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-[#03253E]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#1E3A52] line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Pagination Dots matching wireframe */}
      <div
        role="group"
        aria-label="Gallery highlight indicators"
        className="mt-7 flex items-center justify-center gap-2.5"
      >
        {dotGroups.map((dot, idx) => {
          const isActive = activeDot === idx;
          return (
            <button
              key={dot.label}
              type="button"
              onClick={() => setActiveDot(idx)}
              aria-label={`Focus ${dot.label}`}
              aria-pressed={isActive}
              className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3] ${
                isActive
                  ? 'w-7 bg-[#03395E]'
                  : 'w-2.5 bg-[#DCEAF4] hover:bg-[#009FE3]/60'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
};
