import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { TEAM_BOARD_MEMBERS } from '../data/chapterContent';
import { BoardPortraitSvg } from './BoardPortraitSvg';
import { HeroHeader } from './HeroHeader';
import { SiteFooter } from './SiteFooter';
import { NavSectionId } from '../data/chapterContent';

interface TeamViewProps {
  onSelectNav: (section: NavSectionId) => void;
  onBackToOverview: () => void;
}

export const TeamView: React.FC<TeamViewProps> = ({
  onSelectNav,
  onBackToOverview,
}) => {
  return (
    <div
      data-testid="dedicated-team-view"
      className="relative min-h-dvh w-full flex flex-col justify-between"
    >
      <HeroHeader
        activeSection="team"
        onSelectSection={onSelectNav}
        onResetHero={onBackToOverview}
      />

      <main className="relative z-10 flex-1 w-full px-5 sm:px-8 lg:px-10 py-10 sm:py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DCEAF4]">
            <div>
              <h1 className="font-display font-bold tracking-[-0.025em] text-[#03253E] text-2xl sm:text-3xl lg:text-4xl">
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

          {/* Dedicated Board Member Grid: Strictly Portraits + Names Only */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {TEAM_BOARD_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="rounded-xl border border-[#DCEAF4] bg-white/95 overflow-hidden shadow-xs"
              >
                <div className="aspect-[12/13] w-full bg-[#EBF4FA] overflow-hidden border-b border-[#DCEAF4]">
                  <BoardPortraitSvg variant={member.variant} name={member.name} />
                </div>
                <div className="px-5 py-4">
                  <h2 className="font-display text-base sm:text-lg font-bold text-[#03253E]">
                    {member.name}
                  </h2>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter onNavigate={onSelectNav} />
    </div>
  );
};
