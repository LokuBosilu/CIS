import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NavSectionId, TOP_NAV_ITEMS } from '../data/chapterContent';

interface HeroHeaderProps {
  activeSection: NavSectionId | null;
  onSelectSection: (section: NavSectionId) => void;
  onResetHero: () => void;
}

export const HeroHeader: React.FC<HeroHeaderProps> = ({
  activeSection,
  onSelectSection,
  onResetHero,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onSelectSection(id);
  };

  return (
    <header className="relative z-30 w-full px-5 sm:px-8 lg:px-10 pt-4 sm:pt-5">
      <div className="mx-auto max-w-[1440px] flex items-center justify-between gap-6">
        {/* Zone 1 (Top-Left Header Brand): IEEE CIS IIT Student Branch Chapter logo */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onResetHero();
          }}
          className="group inline-flex items-center whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3] rounded-lg py-0.5"
        >
          <img
            src="/assets/aistudio/CIS_LOGO_COLORED__1_-removebg-preview_40375b8d.png"
            alt="Informatics Institute of Technology IEEE Student Branch — A Student Chapter of the IEEE Computational Intelligence Society"
            referrerPolicy="no-referrer"
            className="h-16 sm:h-24 lg:h-[108px] w-auto max-w-[290px] sm:max-w-[440px] lg:max-w-[520px] object-contain transition-transform duration-200 group-hover:scale-[1.015]"
          />
        </a>

        {/* Zone 2 (Top-Right Navigation Bar): Overview, About, Projects, Contact, Team ↗ */}
        <nav
          aria-label="Hero chapter navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {TOP_NAV_ITEMS.map((item) => {
            const isHeroDefault =
              item.id === 'overview' &&
              (activeSection === null || activeSection === 'overview');
            const isActive = activeSection === item.id || isHeroDefault;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-[13px] lg:text-sm inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3] rounded-sm ${
                  isActive
                    ? 'font-semibold text-[#0277BD]'
                    : 'font-medium text-[#1E3A52] hover:text-[#009FE3]'
                }`}
              >
                <span>{item.label}</span>
                {item.isExternalView && (
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#009FE3] shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#009FE3] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Mobile menu button (< md) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCEAF4] bg-[#F6FAFD] text-[#03395E] hover:border-[#009FE3] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Compact Mobile Navigation Popover */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile hero navigation"
          className="md:hidden mt-3 rounded-xl border border-[#DCEAF4] bg-[#F6FAFD] shadow-lg p-2 flex flex-col gap-1"
        >
          {TOP_NAV_ITEMS.map((item) => {
            const isHeroDefault =
              item.id === 'overview' &&
              (activeSection === null || activeSection === 'overview');
            const isActive = activeSection === item.id || isHeroDefault;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm flex items-center justify-between transition-colors ${
                  isActive
                    ? 'bg-[#EBF4FA] font-semibold text-[#0277BD]'
                    : 'font-medium text-[#1E3A52] hover:bg-[#EBF4FA]/70'
                }`}
              >
                <span>{item.label}</span>
                {item.isExternalView && (
                  <ArrowUpRight
                    className="w-4 h-4 text-[#009FE3]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
