import React, { useCallback, useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { BrainArtifactCanvas } from './components/BrainArtifactCanvas';
import { CommentsSection } from './components/CommentsSection';
import { ContactSection } from './components/ContactSection';
import { GallerySection } from './components/GallerySection';
import { HeroDrawer } from './components/HeroDrawer';
import { FloatingNavPill, HeroBrandHeader } from './components/HeroHeader';
import { ProjectsSection } from './components/ProjectsSection';
import { SiteFooter } from './components/SiteFooter';
import { TeamView } from './components/TeamView';
import { DrawerSectionId, NavSectionId } from './data/chapterContent';
import { getSafeExternalUrl } from './utils/externalLinks';

const AUTO_PULSE_INTERVAL_MS = 3500;
const BOOT_FADE_MS = 1850;
const BOOT_DURATION_MS = 2150;

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion();

  const [isBooting, setIsBooting] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return true;
  });

  const [assemblyActive, setAssemblyActive] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });

  const [assemblyState, setAssemblyState] = useState<'booting' | 'assembling' | 'ready'>(() => {
    if (typeof window === 'undefined') return 'ready';
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return 'ready';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return 'ready';
    }
    return 'booting';
  });

  const [isBootFading, setIsBootFading] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const [activeNav, setActiveNav] = useState<NavSectionId>('overview');
  const [showTeamView, setShowTeamView] = useState(false);
  const [activeDrawer, setActiveDrawer] = useState<DrawerSectionId | null>(null);
  const joinFormUrl = getSafeExternalUrl(
    (import.meta.env.VITE_JOIN_FORM_URL ?? '').trim()
  );

  // 2-second initial reveal overlay anchored after first paint before inward 3D particle assembly
  useEffect(() => {
    if (!isBooting) return;
    let fadeTimer = 0;
    let timer = 0;
    const rafId = window.requestAnimationFrame(() => {
      fadeTimer = window.setTimeout(() => {
        setIsBootFading(true);
      }, BOOT_FADE_MS);
      timer = window.setTimeout(() => {
        setIsBooting(false);
        setIsBootFading(false);
        setAssemblyState('assembling');
        setAssemblyActive(true);
      }, BOOT_DURATION_MS);
    });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(timer);
    };
  }, [isBooting]);

  // Fixed-timeframe automatic pulses across the 3D artifact
  useEffect(() => {
    if (isBooting || reducedMotion || assemblyState !== 'ready' || showTeamView) {
      return;
    }
    const intervalId = window.setInterval(() => {
      setPulseCount((c) => c + 1);
    }, AUTO_PULSE_INTERVAL_MS);
    return () => window.clearInterval(intervalId);
  }, [isBooting, reducedMotion, assemblyState, showTeamView]);

  // Track active section smoothly during scroll
  useEffect(() => {
    if (showTeamView) return;
    const ids: NavSectionId[] = ['overview', 'about', 'projects', 'contact'];
    const handleScroll = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.32;
      let current: NavSectionId = 'overview';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMid) {
          current = id;
        }
      }
      setActiveNav(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showTeamView]);

  const handleAssemblyComplete = useCallback(() => {
    setAssemblyState('ready');
  }, []);

  const handleCanvasPulse = useCallback(() => {
    setPulseCount((c) => c + 1);
  }, []);

  const scrollToSection = useCallback(
    (id: NavSectionId) => {
      if (id === 'team') {
        setShowTeamView(true);
        setActiveNav('team');
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }

      const doScroll = () => {
        setActiveNav(id);
        if (id === 'overview') {
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
          return;
        }
        const target = document.getElementById(id);
        if (target) {
          const pillHeaderOffset = 72;
          const targetTop = target.getBoundingClientRect().top + window.scrollY - pillHeaderOffset;
          window.scrollTo({
            top: Math.max(0, targetTop),
            behavior: reducedMotion ? 'auto' : 'smooth',
          });
        } else {
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        }
      };

      if (showTeamView) {
        setShowTeamView(false);
        window.requestAnimationFrame(doScroll);
      } else {
        doScroll();
      }
    },
    [showTeamView, reducedMotion]
  );

  const handleResetOverview = useCallback(() => {
    setShowTeamView(false);
    setActiveNav('overview');
    setActiveDrawer(null);
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [reducedMotion]);

  return (
    <div
      data-hero-state={assemblyState}
      data-lens="neural"
      data-view={showTeamView ? 'team' : 'orbital'}
      className="relative min-h-dvh w-full bg-[#F6FAFD] text-[#03253E]"
    >
      {/* Initial 2-second loading overlay before inward assembly */}
      {isBooting && (
        <div
          data-testid="hero-loading-overlay"
          aria-live="polite"
          aria-label="Loading Informatics Institute of Technology IEEE Computational Intelligence Society Student Chapter"
          className={`fixed inset-0 z-50 bg-[#F6FAFD] flex flex-col items-center justify-center px-6 transition-opacity duration-300 ${
            isBootFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <img
            src="/assets/aistudio/CIS_LOGO_COLORED__1_-removebg-preview_40375b8d.png"
            alt="Informatics Institute of Technology IEEE Student Branch — A Student Chapter of the IEEE Computational Intelligence Society"
            referrerPolicy="no-referrer"
            className="w-72 sm:w-96 max-w-[85vw] h-auto object-contain"
          />
          <div className="mt-6 w-48 h-1 rounded-full bg-[#DCEAF4] overflow-hidden">
            <div className="h-full w-full rounded-full bg-[#009FE3] hero-boot-progress" />
          </div>
        </div>
      )}

      {/* Consistent minimalist light-mode background across the entire web application */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F6FAFD]"
      >
        <img
          src="/assets/aistudio/Gemini_Generated_Image_vpihxzvpihxzvpih_bef20cb8.jpg"
          alt=""
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          className="w-full h-full object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_72%_at_50%_40%,transparent_34%,rgba(246,250,253,0.68)_84%,#F6FAFD_100%)]" />
      </div>

      {/* Top-Right Pinned Navigation Pill Group (hidden during loading preloader) */}
      {!isBooting && (
        <FloatingNavPill
          activeSection={showTeamView ? 'team' : activeNav}
          onSelectSection={scrollToSection}
        />
      )}

      {/* Dedicated Team View (separate from the main vertical content flow) */}
      {showTeamView ? (
        <TeamView
          onSelectNav={scrollToSection}
          onBackToOverview={handleResetOverview}
        />
      ) : (
        <>
          <main className="relative z-10 w-full">
            {/* HERO SECTION (100% preserved layout, top logo header, 3D artifact, headline, subheader & CTAs) */}
            <section
              id="overview"
              className="hero-section-tablet relative min-h-dvh lg:h-dvh w-full overflow-x-hidden lg:overflow-hidden hero-canvas-backdrop flex flex-col justify-between"
            >
            {/* Subtle architectural focal guide ring for Zone 3 (Hero Visual) */}
            <div
              aria-hidden="true"
              className="hero-ring-tablet pointer-events-none absolute left-1/2 top-[24%] sm:top-[35%] md:top-[40%] lg:top-[37%] -translate-x-1/2 -translate-y-1/2 z-0 w-[300px] h-[300px] sm:w-[490px] sm:h-[490px] lg:w-[575px] lg:h-[575px] rounded-full border border-dashed border-[#DCEAF4]"
            />

            {/* Zone 4: Decorative vertical dashed structural guides matching wireframe */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute left-[15%] top-[40%] h-[42%] w-16 rounded-lg border border-dashed border-[#DCEAF4] bg-[#EBF4FA]/35 z-0"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute right-[21%] top-[43%] h-[34%] w-14 rounded-lg border border-dashed border-[#DCEAF4] bg-[#EBF4FA]/35 z-0"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute right-[5.5%] top-[50%] h-[22%] w-10 rounded-lg border border-dashed border-[#DCEAF4] bg-[#EBF4FA]/35 z-0"
            />

            {/* Interactive 3D Hero Artifact Canvas (Zone 3 orbital focal core + edge-inward assembly) */}
            <BrainArtifactCanvas
              lensMode="neural"
              assemblyActive={assemblyActive}
              replayCount={0}
              pulseCount={pulseCount}
              reducedMotion={reducedMotion}
              onPulse={handleCanvasPulse}
              onAssemblyComplete={handleAssemblyComplete}
            />

            {/* Zone 1 (Top-Left Header Brand): Scrolls naturally with hero */}
            {!isBooting ? (
              <HeroBrandHeader onResetHero={handleResetOverview} />
            ) : (
              <div
                aria-hidden="true"
                className="pointer-events-none h-[88px] sm:h-[128px] lg:h-[140px] shrink-0"
              />
            )}

            {/* Upper-Center Focal Spacer keeping Zone 3 100% unobstructed */}
            <div
              aria-hidden="true"
              className="hero-spacer-tablet pointer-events-none flex-1 min-h-[260px] sm:min-h-[350px] md:min-h-[300px] lg:min-h-[410px]"
            />

            {/* Lower Hero Composition: Zones 6, 8, 9, 10 */}
            <div className="hero-copy-tablet relative z-20 pointer-events-none w-full px-5 sm:px-8 lg:px-10 pb-5 sm:pb-7 md:pb-10 lg:pb-7">
              <div className="mx-auto max-w-[1440px]">
                {/* Zone 6: Full-Width Display Headline */}
                <div className="mb-3 sm:mb-4">
                  <h1 className="font-display font-bold tracking-[-0.03em] text-[#03253E] text-[clamp(1.75rem,3.25vw,2.95rem)] leading-[1.08] text-balance">
                    Where Computational Intelligence Comes Alive
                  </h1>
                </div>

                {/* Bottom Row: Zone 8 (Left), Zone 9 (Center), Zone 10 (Right) */}
                <div className="pointer-events-auto pt-4 border-t border-[#DCEAF4] grid grid-cols-1 lg:grid-cols-[1.1fr_auto_1.25fr] items-end gap-5 lg:gap-8">
                  {/* Zone 8 (Bottom-Left Chapter Callout) */}
                  <div className="max-w-md">
                    <p className="text-xs font-semibold text-[#0277BD] tracking-wide">
                      IEEE Region 10 · Sri Lanka Section · CIS11
                    </p>
                    <p className="mt-1 text-[13px] sm:text-sm leading-relaxed text-[#1E3A52]">
                      A student-run technical chapter at the Informatics Institute of
                      Technology focused on artificial intelligence, machine learning, and
                      computational intelligence—connecting students with industry
                      practitioners through workshops, company visits, and
                      inter-university competitions.
                    </p>
                  </div>

                  {/* Zone 9 (Bottom-Center Action Cue) */}
                  <div className="flex justify-center order-last lg:order-none">
                    <button
                      type="button"
                      onClick={() => scrollToSection('about')}
                      className="group inline-flex flex-col items-center gap-1 px-4 py-1.5 rounded-lg text-xs font-semibold text-[#03395E] hover:text-[#009FE3] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
                    >
                      <span>Explore Chapter</span>
                      <ChevronDown className="w-4 h-4 text-[#009FE3] transition-transform duration-150 group-hover:translate-y-0.5" />
                    </button>
                  </div>

                  {/* Zone 10 (Bottom-Right CTA Block) */}
                  <div className="flex flex-col items-start lg:items-end lg:self-center gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => scrollToSection('projects')}
                        className="px-4 py-2.5 rounded-lg bg-[#03395E] text-white text-xs sm:text-[13px] font-semibold hover:bg-[#02263F] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
                      >
                        Explore Flagship Programmes
                      </button>
                      {joinFormUrl ? (
                        <a
                          href={joinFormUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-[#DCEAF4] bg-white text-[#03395E] text-xs sm:text-[13px] font-semibold hover:border-[#009FE3] hover:text-[#0277BD] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
                        >
                          Join IEEE CIS (@ieeecisiit)
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveDrawer('join')}
                          className="px-4 py-2.5 rounded-lg border border-[#DCEAF4] bg-white text-[#03395E] text-xs sm:text-[13px] font-semibold hover:border-[#009FE3] hover:text-[#0277BD] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
                        >
                          Join IEEE CIS (@ieeecisiit)
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Content Sections Underneath the Hero matching home_page_content_body_wireframe */}
          <AboutSection onOpenTeam={() => scrollToSection('team')} />
          <GallerySection />
          <ProjectsSection />
          <CommentsSection />
          <ContactSection />
          </main>
          <SiteFooter onNavigate={scrollToSection} />
        </>
      )}

      {/* Compact Popover Drawer for Join IEEE CIS (@ieeecisiit) */}
      <HeroDrawer
        section={activeDrawer}
        onClose={() => setActiveDrawer(null)}
        onNavigate={(target) => {
          if (target === 'about' || target === 'projects' || target === 'contact' || target === 'team') {
            setActiveDrawer(null);
            scrollToSection(target);
          } else {
            setActiveDrawer(target);
          }
        }}
      />
    </div>
  );
}
