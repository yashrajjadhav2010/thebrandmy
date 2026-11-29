import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, Command, Compass } from 'lucide-react';
import {
  BRAND,
  ECOSYSTEM_PROJECTS,
  type AppTabId,
} from '../config/siteConfig';
import { HeroVisual } from './HeroVisual';

interface HeroProps {
  onNavigate: (tab: AppTabId, options?: { scrollToId?: string }) => void;
  onOpenCommand?: () => void;
  onOpenTour?: () => void;
}

export function Hero({ onNavigate, onOpenCommand, onOpenTour }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const easeOutExpo = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="keep-dark-stage relative min-h-[100svh] w-full overflow-hidden bg-[#050608] flex flex-col justify-between"
    >
      {/* Layered Atmospheric Light Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 58% at 74% 46%, color-mix(in srgb, var(--theme-accent) 18%, transparent) 0%, rgba(99, 102, 241, 0.05) 38%, rgba(5, 6, 8, 0) 72%), radial-gradient(circle at 18% 82%, rgba(139, 92, 246, 0.06) 0%, rgba(5, 6, 8, 0) 55%)',
        }}
      />

      {/* Real-Time Interactive 3D Sculptural Universe Centerpiece */}
      <div className="absolute inset-0 z-0 opacity-90 lg:opacity-100">
        <HeroVisual />
      </div>

      {/* Measured Contrast Scrims — Clear Mobile Upper Window for 3D Sculpture + Legible Text Zone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#050608] via-[#050608]/78 to-transparent lg:bg-gradient-to-r lg:from-[#050608]/94 lg:via-[#050608]/58 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 z-10 bg-gradient-to-t from-[#050608] via-[#050608]/70 to-transparent"
      />

      {/* Editorial Hero Composition */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-end lg:justify-center px-5 pt-32 pb-8 sm:px-8 sm:pt-48 sm:pb-14 lg:pt-28 lg:pb-20 lg:px-12">
        <div className="max-w-[740px]">
          {/* Subtle Architectural Eyebrow */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: easeOutExpo }}
            className="flex items-center gap-3 mb-5 sm:mb-7"
          >
            <span
              aria-hidden="true"
              className="h-px w-8"
              style={{
                background:
                  'linear-gradient(90deg, var(--theme-accent), rgba(255,255,255,0.3))',
              }}
            />
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.2em] text-[#B5BDD0]">
              {BRAND.heroEyebrow}
            </p>
          </motion.div>

          {/* Masked Kinetic Editorial Display Headline */}
          <h1 className="font-display text-[clamp(2.45rem,6.8vw,6.1rem)] font-semibold leading-[1.0] tracking-[-0.035em] text-[#F5F7FA]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.06, ease: easeOutExpo }}
              >
                {BRAND.heroHeadlineLines[0]}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block font-normal text-[#DCE7FF]/92"
                initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.78, delay: 0.15, ease: easeOutExpo }}
              >
                {BRAND.heroHeadlineLines[1]}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: easeOutExpo }}
            className="mt-5 sm:mt-7 max-w-lg text-[15px] sm:text-[18px] leading-[1.64] text-[#9FA8BA]"
          >
            {BRAND.heroSubheadline}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: easeOutExpo }}
            className="mt-7 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate(BRAND.primaryCta.tab)}
              className="group relative inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-3 overflow-hidden rounded-full bg-[#F5F7FA] px-7 py-3.5 text-sm font-semibold text-[#050608] whitespace-nowrap transition-all duration-200 hover:bg-[#DCE7FF] active:scale-[0.98]"
            >
              <span>{BRAND.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <div className="grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-4">
              <button
                type="button"
                onClick={() =>
                  onNavigate(BRAND.secondaryCta.tab, {
                    scrollToId: 'headquarters',
                  })
                }
                className="inline-flex min-h-[48px] sm:min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0A0D14]/80 px-4 sm:px-7 py-3 text-xs sm:text-sm font-medium text-[#F5F7FA] whitespace-nowrap transition-all duration-200 hover:border-white/35 hover:bg-[#10141D] active:scale-[0.98]"
              >
                <span>Tour 3D HQ</span>
              </button>

              {onOpenTour && (
                <button
                  type="button"
                  onClick={onOpenTour}
                  className="group inline-flex min-h-[48px] sm:min-h-[44px] items-center justify-center gap-1.5 rounded-full sm:rounded-none border border-white/12 sm:border-0 bg-[#0A0D14]/65 sm:bg-transparent px-4 sm:px-2 py-2 text-xs font-medium text-[#CBD5E1] whitespace-nowrap transition-colors duration-200 hover:text-[#F5F7FA] active:scale-[0.98]"
                >
                  <Compass className="h-3.5 w-3.5 text-[#4F7DF3] shrink-0" />
                  <span className="sm:underline sm:decoration-white/25 sm:underline-offset-4 sm:group-hover:decoration-[#4F7DF3]">
                    15s guide
                  </span>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Architectural Bottom Horizon Bar with Quick Jump & Interactive Scroll */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] px-5 py-4 sm:py-5 sm:px-8 lg:px-12">
        <a
          href="#explore-hub"
          className="group inline-flex min-h-[40px] items-center gap-2.5 text-xs font-medium text-[#969EAE] transition-colors duration-200 hover:text-[#F5F7FA]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 transition-colors duration-200 group-hover:border-white/35">
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
          </span>
          <span>Pick your lane below</span>
        </a>

        <div className="flex items-center gap-5 text-xs text-[#969EAE]">
          {onOpenCommand && (
            <button
              type="button"
              onClick={onOpenCommand}
              className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#CBD5E1] whitespace-nowrap transition-colors hover:text-[#F5F7FA]"
            >
              <Command className="h-3.5 w-3.5 text-[#4F7DF3]" />
              <span>Quick Jump</span>
              <kbd className="hidden sm:inline rounded border border-white/15 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-[#969EAE]">
                ⌘K
              </kbd>
            </button>
          )}

          <div className="hidden md:flex items-center gap-3">
            <span className="font-mono tabular-nums text-[#F5F7FA]/80">
              0{ECOSYSTEM_PROJECTS.length}
            </span>
            <span>Live Platforms</span>
            <span aria-hidden="true" className="text-white/20">
              /
            </span>
            <span>{BRAND.name} Digital Ecosystem</span>
          </div>
        </div>
      </div>
    </section>
  );
}
