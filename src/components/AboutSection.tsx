import React, { useState } from 'react';
import { ArrowUpRight, Users } from 'lucide-react';
import { ABOUT_CHAPTER_DATA } from '../data/chapterContent';

interface AboutSectionProps {
  onOpenTeam: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenTeam }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 w-full scroll-mt-20 sm:scroll-mt-24 px-5 sm:px-8 lg:px-10 py-16 sm:py-24 border-t border-[#DCEAF4]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Heading */}
        <div className="flex items-baseline justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0277BD]">
              {ABOUT_CHAPTER_DATA.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="mt-1.5 font-display font-bold tracking-[-0.025em] text-[#03253E] text-2xl sm:text-3xl lg:text-4xl"
            >
              About
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-xs text-[#4A6B85] whitespace-nowrap shrink-0">
            IIT Student Branch · Colombo
          </span>
        </div>

        {/* Wireframe 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Media Frame */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="relative w-full aspect-[3/2] rounded-xl border border-[#DCEAF4] bg-white/90 overflow-hidden shadow-xs">
              {!imgFailed ? (
                <img
                  src={ABOUT_CHAPTER_DATA.image}
                  alt={ABOUT_CHAPTER_DATA.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full min-h-[260px] bg-gradient-to-br from-[#EBF4FA] to-[#DCEAF4] flex flex-col items-center justify-center p-6 text-center">
                  <Users className="w-8 h-8 text-[#0277BD] mb-2" />
                  <p className="font-display text-sm font-semibold text-[#03395E]">
                    IEEE CIS Student Branch Chapter · IIT
                  </p>
                  <p className="mt-1 text-xs text-[#4A6B85]">
                    10 Trelawney Place, Colombo 00400
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#02263F]/80 via-[#03395E]/35 to-transparent px-4 py-3">
                <p className="text-xs font-medium text-white">
                  IIT School of Computing · Colombo, Sri Lanka
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Overview + Governance Facts + Meet the team button */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#03253E] text-balance">
                {ABOUT_CHAPTER_DATA.title}
              </h3>

              <div className="mt-4 space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-[#1E3A52]">
                {ABOUT_CHAPTER_DATA.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Clean Fact Grid */}
              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-5 border-t border-[#DCEAF4]">
                {ABOUT_CHAPTER_DATA.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs font-semibold text-[#0277BD]">
                      {fact.label}
                    </dt>
                    <dd className="mt-0.5 text-[13px] leading-snug text-[#1E3A52]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenTeam}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#03395E] text-white text-xs sm:text-sm font-semibold hover:bg-[#02263F] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
              >
                <span>Meet the team</span>
                <ArrowUpRight className="w-4 h-4 text-[#7DD3FC]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
