import React from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react';
import { CONTACT_DETAILS, NavSectionId } from '../data/chapterContent';

interface SiteFooterProps {
  onNavigate: (target: NavSectionId) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  const footerLinks: { id: NavSectionId; label: string }[] = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
    { id: 'team', label: 'Team' },
  ];

  return (
    <footer className="relative z-10 w-full px-5 sm:px-8 lg:px-10 py-10 border-t border-[#DCEAF4] bg-transparent text-[#03253E]">
      <div className="mx-auto max-w-[1440px]">
        {/* Top Footer Bar: Left Wordmark, Center Links, Right Social Icons */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Chapter Mark / Wordmark */}
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('overview');
            }}
            className="inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3] rounded-md"
          >
            <img
              src="/assets/aistudio/CIS_LOGO_COLORED__1_-removebg-preview_40375b8d.png"
              alt="IEEE CIS Student Branch Chapter at IIT"
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="h-16 sm:h-20 lg:h-24 w-auto max-w-[260px] sm:max-w-[340px] lg:max-w-[380px] object-contain"
            />
          </a>

          {/* Center: Section Navigation Links (About · Projects · Contact · Team) */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm font-medium text-[#1E3A52]"
          >
            {footerLinks.map((item, idx) => (
              <React.Fragment key={item.id}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#4A6B85]">
                    ·
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="hover:text-[#009FE3] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3] rounded-sm"
                >
                  {item.label}
                </button>
              </React.Fragment>
            ))}
          </nav>

          {/* Right: Social / Channel Icon Links */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://www.instagram.com/ieeecisiit"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="IEEE CIS IIT on Instagram"
              className="w-9 h-9 rounded-full border border-[#DCEAF4] bg-white flex items-center justify-center text-[#03395E] hover:border-[#009FE3] hover:text-[#009FE3] transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/company/ieeecisiit"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="IEEE CIS IIT on LinkedIn"
              className="w-9 h-9 rounded-full border border-[#DCEAF4] bg-white flex items-center justify-center text-[#03395E] hover:border-[#009FE3] hover:text-[#009FE3] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${CONTACT_DETAILS.branchEmail}`}
              aria-label="Email IIT IEEE Student Branch"
              className="w-9 h-9 rounded-full border border-[#DCEAF4] bg-white flex items-center justify-center text-[#03395E] hover:border-[#009FE3] hover:text-[#009FE3] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <p className="mt-8 pt-6 border-t border-[#DCEAF4]/80 text-center text-xs text-[#4A6B85]">
          © 2026 IEEE Computational Intelligence Society Student Branch Chapter — Informatics Institute of Technology, Colombo (CIS11)
        </p>
      </div>
    </footer>
  );
};
