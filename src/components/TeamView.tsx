import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Linkedin, Mail } from 'lucide-react';
import {
  BoardMember,
  NavSectionId,
  TEAM_COMMITTEES,
} from '../data/chapterContent';
import { getSafeExternalUrl } from '../utils/externalLinks';
import {
  getRevealStaggerDelayMs,
  getShadeOverlayDelayMs,
  sortIntersectingIndices,
  TEAM_OBSERVER_OPTIONS,
} from '../utils/teamAnimation';
import { BoardPortraitSvg } from './BoardPortraitSvg';
import { HeroBrandHeader } from './HeroHeader';
import { SiteFooter } from './SiteFooter';

interface TeamViewProps {
  onSelectNav: (section: NavSectionId) => void;
  onBackToOverview: () => void;
}

function useElementRevealOnce(
  ref: React.RefObject<HTMLElement | null>,
  reducedMotion: boolean
): boolean {
  const [revealed, setRevealed] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }

    let observer: IntersectionObserver | null = null;
    const rafId = window.requestAnimationFrame(() => {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer?.unobserve(entry.target);
          }
        }
      }, TEAM_OBSERVER_OPTIONS);

      observer.observe(element);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [ref, reducedMotion]);

  return reducedMotion || revealed;
}

interface TeamMemberCardProps {
  member: BoardMember;
  index: number;
  isRevealed: boolean;
  entranceDelayMs: number;
  reducedMotion: boolean;
  cardRef: (el: HTMLDivElement | null) => void;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({
  member,
  index,
  isRevealed,
  entranceDelayMs,
  reducedMotion,
  cardRef,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(member.image) && !imgFailed;
  const shadeDelayMs = getShadeOverlayDelayMs(entranceDelayMs, reducedMotion);
  const email = (member.email ?? '').trim();
  const safeLinkedinUrl = getSafeExternalUrl(member.linkedin);

  return (
    <div
      ref={cardRef}
      data-testid={`team-card-${member.id}`}
      data-card-index={index}
      data-revealed={isRevealed ? 'true' : 'false'}
      style={
        reducedMotion
          ? undefined
          : { transitionDelay: `${entranceDelayMs}ms` }
      }
      className="team-card-reveal w-full max-w-[340px] sm:max-w-none sm:w-[calc((100%-1.5rem-1px)/2)] lg:w-[calc((100%-4.5rem-1px)/4)]"
    >
      <article className="team-card-surface group relative aspect-[3/4] w-full overflow-hidden rounded-[24px] border-[3px] border-white ring-1 ring-[#DCEAF4] bg-[#062742] shadow-[0_16px_38px_-14px_rgba(3,57,94,0.22)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#D7F0FD] hover:ring-2 hover:ring-[#009FE3]/65 hover:shadow-[0_22px_46px_-12px_rgba(2,119,189,0.34)]">
        {/* Full-Bleed Portrait Slot (Photo when provided, clean placeholder surface otherwise) */}
        <div
          style={
            reducedMotion
              ? undefined
              : { transitionDelay: `${entranceDelayMs}ms` }
          }
          className="team-card-media-rise absolute inset-0 h-full w-full bg-[#DCEAF4]"
        >
          {showPhoto ? (
            <img
              src={member.image!}
              alt={`${member.name} — ${member.position}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="team-card-media h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="team-card-media h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
              <BoardPortraitSvg variant={member.variant} name={member.name} />
            </div>
          )}
        </div>

        {/* Smooth Dark Bottom Scrim for Crisp White Text Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[52%] bg-gradient-to-t from-[#02192B]/95 via-[#03395E]/62 via-48% to-transparent"
        />

        {/* Shaded Come-Up Entrance Veil (eases away softly as the card settles) */}
        <div
          aria-hidden="true"
          data-testid={`team-card-shade-${member.id}`}
          style={
            reducedMotion
              ? undefined
              : { transitionDelay: `${shadeDelayMs}ms` }
          }
          className="team-card-shade-veil pointer-events-none absolute inset-0 z-[5]"
        />

        {/* Top-Right Overlay: Icon-Only Email & LinkedIn Actions */}
        {(email || safeLinkedinUrl) && (
          <div className="absolute top-3.5 right-3.5 z-10 flex flex-col items-center gap-1.5">
            {email && (
              <a
                href={`mailto:${email}`}
                aria-label={`Email ${member.name}`}
                title={email}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCEAF4] bg-white/88 text-[#03395E] shadow-xs backdrop-blur-sm transition-colors hover:border-[#0277BD] hover:bg-[#0277BD] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            )}
            {safeLinkedinUrl && (
              <a
                href={safeLinkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on LinkedIn`}
                title="LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCEAF4] bg-white/88 text-[#03395E] shadow-xs backdrop-blur-sm transition-colors hover:border-[#0277BD] hover:bg-[#0277BD] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
              >
                <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
        )}

        {/* Bottom-Left Overlay: Position Label + Bold White Name */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7DD3FC]">
            {member.position}
          </p>
          <h3 className="mt-1 font-display text-lg font-bold leading-snug tracking-[-0.01em] text-white">
            {member.name}
          </h3>
        </div>
      </article>
    </div>
  );
};

interface CommitteeSectionProps {
  id: 'exco' | 'standing-committee';
  eyebrow: string;
  title: string;
  members: BoardMember[];
  reducedMotion: boolean;
}

const CommitteeSection: React.FC<CommitteeSectionProps> = ({
  id,
  eyebrow,
  title,
  members,
  reducedMotion,
}) => {
  const headingRef = useRef<HTMLDivElement | null>(null);
  const headingRevealed = useElementRevealOnce(headingRef, reducedMotion);

  const cardElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const revealedSetRef = useRef<Set<number>>(new Set());
  const [revealedDelays, setRevealedDelays] = useState<Record<number, number>>({});

  useEffect(() => {
    if (reducedMotion) {
      const immediate: Record<number, number> = {};
      members.forEach((_, idx) => {
        revealedSetRef.current.add(idx);
        immediate[idx] = 0;
      });
      setRevealedDelays(immediate);
      return;
    }

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      const immediate: Record<number, number> = {};
      members.forEach((_, idx) => {
        revealedSetRef.current.add(idx);
        immediate[idx] = 0;
      });
      setRevealedDelays(immediate);
      return;
    }

    let observer: IntersectionObserver | null = null;
    const rafId = window.requestAnimationFrame(() => {
      observer = new IntersectionObserver((entries) => {
        const intersecting = sortIntersectingIndices(
          entries.map((entry) => {
            const rawIdx = (entry.target as HTMLElement).dataset.cardIndex;
            const parsedIdx = rawIdx !== undefined ? Number(rawIdx) : -1;
            return {
              index: parsedIdx,
              isIntersecting:
                entry.isIntersecting && !revealedSetRef.current.has(parsedIdx),
            };
          })
        );

        if (intersecting.length === 0) return;

        const updates: Record<number, number> = {};
        intersecting.forEach((cardIndex, batchPos) => {
          revealedSetRef.current.add(cardIndex);
          updates[cardIndex] = getRevealStaggerDelayMs(batchPos, false);
          const el = cardElementsRef.current[cardIndex];
          if (el) {
            observer?.unobserve(el);
          }
        });

        setRevealedDelays((prev) => ({ ...prev, ...updates }));
      }, TEAM_OBSERVER_OPTIONS);

      cardElementsRef.current.forEach((el, idx) => {
        if (el && !revealedSetRef.current.has(idx)) {
          observer?.observe(el);
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [members, reducedMotion]);

  return (
    <section
      id={id}
      data-testid={`team-group-${id}`}
      aria-labelledby={`${id}-heading`}
      className="mt-10 sm:mt-14 first:mt-8 sm:first:mt-10"
    >
      <div
        ref={headingRef}
        data-revealed={headingRevealed ? 'true' : 'false'}
        className="team-reveal-heading flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-[#DCEAF4]"
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-6 w-1 rounded-full bg-gradient-to-b from-[#009FE3] to-[#0277BD]"
          />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0277BD]">
              {eyebrow}
            </p>
            <h2
              id={`${id}-heading`}
              className="font-display font-bold tracking-[-0.02em] text-[#03253E] text-xl sm:text-2xl"
            >
              {title}
            </h2>
          </div>
        </div>

      </div>

      <div className="mt-6 sm:mt-7 flex flex-wrap justify-center gap-5 sm:gap-6">
        {members.map((member, index) => {
          const isRevealed = reducedMotion || revealedDelays[index] !== undefined;
          const entranceDelayMs = reducedMotion ? 0 : (revealedDelays[index] ?? 0);

          return (
            <TeamMemberCard
              key={member.id}
              member={member}
              index={index}
              isRevealed={isRevealed}
              entranceDelayMs={entranceDelayMs}
              reducedMotion={reducedMotion}
              cardRef={(el) => {
                cardElementsRef.current[index] = el;
              }}
            />
          );
        })}
      </div>
    </section>
  );
};

export const TeamView: React.FC<TeamViewProps> = ({
  onSelectNav,
  onBackToOverview,
}) => {
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const pageHeaderRef = useRef<HTMLDivElement | null>(null);
  const headerRevealed = useElementRevealOnce(pageHeaderRef, reducedMotion);

  // Snap to top on dedicated Team view entry so below-the-fold cards wait for genuine user scroll
  useEffect(() => {
    if (typeof window !== 'undefined' && window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <div
      data-testid="dedicated-team-view"
      className="team-section-scope relative min-h-dvh w-full flex flex-col justify-between"
    >
      <HeroBrandHeader onResetHero={onBackToOverview} />

      <main className="relative z-10 flex-1 w-full px-5 sm:px-8 lg:px-10 pt-6 sm:pt-8 lg:pt-10 pb-14 sm:pb-20">
        <div className="mx-auto max-w-[1280px]">
          <div
            ref={pageHeaderRef}
            data-testid="team-page-header"
            data-revealed={headerRevealed ? 'true' : 'false'}
            className="team-reveal-heading flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#DCEAF4]"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0277BD]">
                Chapter Leadership · CIS11
              </p>
              <h1 className="mt-1 font-display font-bold tracking-[-0.025em] text-[#03253E] text-2xl sm:text-3xl lg:text-4xl">
                Team
              </h1>
            </div>

            <button
              type="button"
              onClick={onBackToOverview}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#DCEAF4] bg-white text-xs sm:text-sm font-semibold text-[#03395E] hover:border-[#009FE3] hover:text-[#0277BD] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
            >
              <ArrowLeft className="w-4 h-4 text-[#009FE3]" />
              <span>Back to Chapter</span>
            </button>
          </div>

          {/* Group 1: Executive Committee (ExCo) — 5 Members */}
          <CommitteeSection
            id="exco"
            eyebrow="ExCo · Core Officers"
            title="Executive Committee"
            members={TEAM_COMMITTEES.exco}
            reducedMotion={reducedMotion}
          />

          {/* Group 2: Standing Committee — 10 Members */}
          <CommitteeSection
            id="standing-committee"
            eyebrow="Committee Leads"
            title="Standing Committee"
            members={TEAM_COMMITTEES.standingCommittee}
            reducedMotion={reducedMotion}
          />
        </div>
      </main>

      <SiteFooter onNavigate={onSelectNav} />
    </div>
  );
};
