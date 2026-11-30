import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  BoardMember,
  NavSectionId,
  TEAM_COMMITTEES,
} from '../data/chapterContent';
import {
  getCardEntranceDelayMs,
  getGroupHeadingDelayMs,
  TEAM_HEADER_DELAY_MS,
} from '../utils/teamAnimation';
import { BoardPortraitSvg } from './BoardPortraitSvg';
import { HeroBrandHeader } from './HeroHeader';
import { SiteFooter } from './SiteFooter';

interface TeamViewProps {
  onSelectNav: (section: NavSectionId) => void;
  onBackToOverview: () => void;
}

interface TeamMemberCardProps {
  member: BoardMember;
  entranceDelayMs: number;
  reducedMotion: boolean;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({
  member,
  entranceDelayMs,
  reducedMotion,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(member.image) && !imgFailed;

  return (
    <div
      data-testid={`team-card-${member.id}`}
      style={reducedMotion ? undefined : { animationDelay: `${entranceDelayMs}ms` }}
      className={`${
        reducedMotion ? '' : 'team-card-enter'
      } w-full max-w-[340px] sm:max-w-none sm:w-[calc((100%-1.5rem-1px)/2)] lg:w-[calc((100%-4.5rem-1px)/4)]`}
    >
      <article className="team-card-surface group relative aspect-[3/4] w-full overflow-hidden rounded-[24px] border-[3px] border-white ring-1 ring-[#DCEAF4] bg-[#062742] shadow-[0_16px_38px_-14px_rgba(3,57,94,0.22)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#D7F0FD] hover:ring-2 hover:ring-[#009FE3]/65 hover:shadow-[0_22px_46px_-12px_rgba(2,119,189,0.34)]">
        {/* Full-Bleed Portrait Slot (Photo when provided, clean placeholder surface otherwise) */}
        <div className="absolute inset-0 h-full w-full bg-[#DCEAF4]">
          {showPhoto ? (
            <img
              src={member.image!}
              alt={`${member.name} — ${member.position}`}
              referrerPolicy="no-referrer"
              loading="lazy"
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
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#02192B]/95 via-[#03395E]/62 via-48% to-transparent"
        />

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
  countLabel: string;
  members: BoardMember[];
  reducedMotion: boolean;
}

const CommitteeSection: React.FC<CommitteeSectionProps> = ({
  id,
  eyebrow,
  title,
  countLabel,
  members,
  reducedMotion,
}) => {
  const headingDelayMs = getGroupHeadingDelayMs(id, reducedMotion);

  return (
    <section
      id={id}
      data-testid={`team-group-${id}`}
      aria-labelledby={`${id}-heading`}
      className="mt-10 sm:mt-14 first:mt-8 sm:first:mt-10"
    >
      <div
        style={reducedMotion ? undefined : { animationDelay: `${headingDelayMs}ms` }}
        className={`${
          reducedMotion ? '' : 'team-reveal'
        } flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-[#DCEAF4]`}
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

        <span className="font-mono text-xs font-medium text-[#0277BD] bg-[#EBF4FA] border border-[#DCEAF4] rounded-full px-3 py-1">
          {countLabel}
        </span>
      </div>

      <div className="mt-6 sm:mt-7 flex flex-wrap justify-center gap-5 sm:gap-6">
        {members.map((member, index) => (
          <TeamMemberCard
            key={member.id}
            member={member}
            entranceDelayMs={getCardEntranceDelayMs(id, index, reducedMotion)}
            reducedMotion={reducedMotion}
          />
        ))}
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
      className="relative min-h-dvh w-full flex flex-col justify-between"
    >
      <HeroBrandHeader onResetHero={onBackToOverview} />

      <main className="relative z-10 flex-1 w-full px-5 sm:px-8 lg:px-10 pt-6 sm:pt-8 lg:pt-10 pb-14 sm:pb-20">
        <div className="mx-auto max-w-[1280px]">
          <div
            data-testid="team-page-header"
            style={
              reducedMotion ? undefined : { animationDelay: `${TEAM_HEADER_DELAY_MS}ms` }
            }
            className={`${
              reducedMotion ? '' : 'team-reveal'
            } flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#DCEAF4]`}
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
            countLabel={`${TEAM_COMMITTEES.exco.length} Members`}
            members={TEAM_COMMITTEES.exco}
            reducedMotion={reducedMotion}
          />

          {/* Group 2: Standing Committee — 10 Members */}
          <CommitteeSection
            id="standing-committee"
            eyebrow="Committee Leads"
            title="Standing Committee"
            countLabel={`${TEAM_COMMITTEES.standingCommittee.length} Members`}
            members={TEAM_COMMITTEES.standingCommittee}
            reducedMotion={reducedMotion}
          />
        </div>
      </main>

      <SiteFooter onNavigate={onSelectNav} />
    </div>
  );
};
