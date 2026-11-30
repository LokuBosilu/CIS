import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NavSectionId, TOP_NAV_ITEMS } from '../data/chapterContent';

interface HeroBrandHeaderProps {
  onResetHero: () => void;
}

export const HeroBrandHeader: React.FC<HeroBrandHeaderProps> = ({
  onResetHero,
}) => {
  return (
    <header className="relative z-30 w-full px-5 sm:px-8 lg:px-10 py-3 sm:py-4 shrink-0">
      <div className="mx-auto max-w-[1440px] flex items-center justify-start">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            onResetHero();
          }}
          className="group inline-flex items-center whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3] rounded-lg py-0.5"
        >
          <img
            src="/assets/aistudio/CIS_LOGO_COLORED__1_-removebg-preview_40375b8d.png"
            alt="Informatics Institute of Technology IEEE Student Branch — A Student Chapter of the IEEE Computational Intelligence Society"
            referrerPolicy="no-referrer"
            className="w-auto h-16 sm:h-24 md:h-[74px] lg:h-[108px] max-w-[calc(100vw-96px)] sm:max-w-[440px] md:max-w-[260px] lg:max-w-[520px] object-contain transition-transform duration-200 group-hover:scale-[1.015]"
          />
        </a>
      </div>
    </header>
  );
};

interface FloatingNavPillProps {
  activeSection: NavSectionId | null;
  onSelectSection: (section: NavSectionId) => void;
}

export const FloatingNavPill: React.FC<FloatingNavPillProps> = ({
  activeSection,
  onSelectSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onSelectSection(id);
  };

  return (
    <div className="pointer-events-none fixed top-0 left-0 right-0 z-50 px-5 sm:px-8 lg:px-10 pt-4 sm:pt-5 lg:pt-6">
      <div className="mx-auto max-w-[1440px] flex flex-col items-end">
        {/* Top-Right Pinned Curved Pill Container */}
        <nav
          aria-label="Hero chapter navigation"
          className="pointer-events-auto hidden md:flex items-center gap-0.5 lg:gap-1 rounded-full border border-[#DCEAF4] bg-[#F6FAFD]/90 backdrop-blur-md px-1.5 lg:px-2 py-1 lg:py-1.5 shadow-sm shadow-[#03395E]/8"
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
                className={`px-2.5 lg:px-4 py-1 lg:py-1.5 rounded-full text-xs lg:text-sm inline-flex items-center gap-0.5 lg:gap-1 whitespace-nowrap shrink-0 transition-[transform,box-shadow] duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3] ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0277BD] to-[#009FE3] text-white font-semibold shadow-xs'
                    : 'font-medium text-[#1E3A52] hover:text-[#0277BD] hover:bg-[#EBF4FA]/85'
                }`}
              >
                <span>{item.label}</span>
                {item.isExternalView && (
                  <ArrowUpRight
                    className={`w-3 h-3 lg:w-3.5 lg:h-3.5 shrink-0 ${
                      isActive ? 'text-white' : 'text-[#009FE3]'
                    }`}
                    aria-hidden="true"
                  />
                )}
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
          className="pointer-events-auto md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#DCEAF4] bg-[#F6FAFD]/90 backdrop-blur-md text-[#03395E] hover:border-[#009FE3] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Compact Mobile Navigation Popover */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile hero navigation"
            className="pointer-events-auto md:hidden mt-3 w-full max-w-xs rounded-2xl border border-[#DCEAF4] bg-[#F6FAFD]/95 backdrop-blur-md shadow-lg p-2 flex flex-col gap-1"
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
                  className={`w-full text-left px-4 py-2.5 rounded-full text-sm flex items-center justify-between transition-[transform,box-shadow] duration-150 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0277BD] to-[#009FE3] font-semibold text-white'
                      : 'font-medium text-[#1E3A52] hover:bg-[#EBF4FA]/80'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.isExternalView && (
                    <ArrowUpRight
                      className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#009FE3]'}`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
};
