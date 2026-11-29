import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Globe,
  Palette,
  Sparkles,
  X,
} from 'lucide-react';
import { BRAND, type AppTabId } from '../config/siteConfig';
import { THEME_OPTIONS, type ThemeId } from '../hooks/useTheme';

interface NewUserTourModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (tab: AppTabId, options?: { scrollToId?: string }) => void;
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
}

interface TourStep {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  tip: string;
  icon: typeof Globe;
  ctaLabel: string;
  action: 'ecosystem' | 'hq' | 'playground' | 'theme';
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'step-live',
    index: '01',
    label: 'Live Sites Theater',
    title: 'Test-drive every live platform right inside the app.',
    description:
      'Skip hopping across browser tabs. Switch between desktop and mobile frames, inspect JEE TAPASYA, BOARD TAPASYA, and YASHRAJ FRAMES live, or explore their orbital map.',
    tip: 'Swipe left or right on the showcase stage, or expand any preview into fullscreen.',
    icon: Globe,
    ctaLabel: 'Jump to Live Sites',
    action: 'ecosystem',
  },
  {
    id: 'step-hq',
    index: '02',
    label: 'Interactive 3D Global HQ',
    title: 'Step inside our 3D architectural campus.',
    description:
      'Orbit the NEXUS Spire, pay respect at the Royal Singhasan plaza, flip between Twilight and Daylight, and slice open the glass shell to inspect holographic desks and server racks inside.',
    tip: 'Switch to Interior mode in the bottom bar to teleport directly into the Server Core or R&D Holo-Lab.',
    icon: Box,
    ctaLabel: 'Open 3D Global HQ',
    action: 'hq',
  },
  {
    id: 'step-play',
    index: '03',
    label: 'Constellation Sound Lab',
    title: 'Tap to plant stars and create harmonic waves.',
    description:
      'Scroll down on the Home screen to play with our interactive physics canvas—plant glowing constellation anchors, swirl particles into gravity orbits, and toggle pentatonic chimes.',
    tip: 'Works with mouse, trackpad, or touch. Enable audio for subtle musical notes on every tap.',
    icon: Sparkles,
    ctaLabel: 'Play in Sound Lab',
    action: 'playground',
  },
  {
    id: 'step-vibe',
    index: '04',
    label: 'Make It Your Vibe',
    title: 'Switch color atmospheres anytime—even right now.',
    description:
      'Try Volt Noir for an electric lime edge, Hyper Violet for midnight energy, or flip to Daylight Ivory and Glacier Sky. Press ⌘K or Ctrl+K anywhere to quick-jump across the entire universe.',
    tip: 'Scroll to the bottom of any screen to grab and flick our interactive 3D Nimbu Mirchi.',
    icon: Palette,
    ctaLabel: 'Done — Start Exploring',
    action: 'theme',
  },
];

export function NewUserTourModal({
  open,
  onClose,
  onNavigate,
  theme,
  onThemeChange,
}: NewUserTourModalProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    setStepIdx(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setStepIdx((prev) => Math.min(TOUR_STEPS.length - 1, prev + 1));
      }
      if (e.key === 'ArrowLeft') {
        setStepIdx((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const current = TOUR_STEPS[stepIdx] ?? TOUR_STEPS[0];
  const Icon = current.icon;

  const handlePrimaryAction = () => {
    if (current.action === 'ecosystem') {
      onClose();
      onNavigate('ecosystem');
    } else if (current.action === 'hq') {
      onClose();
      onNavigate('vision', { scrollToId: 'headquarters' });
    } else if (current.action === 'playground') {
      onClose();
      onNavigate('home', { scrollToId: 'playground' });
    } else {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Quick guide to ${BRAND.name}`}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-[2px] sm:px-4 sm:py-6"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 28, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 24, scale: 0.98 }
            }
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[90svh] overflow-y-auto rounded-t-3xl sm:rounded-2xl border-t sm:border border-white/15 bg-[#0A0D14] shadow-[0_28px_80px_rgba(0,0,0,0.65)] pb-[env(safe-area-inset-bottom)]"
          >
            {/* Mobile Sheet Drag Handle */}
            <div className="flex justify-center pt-2.5 pb-1 sm:hidden" aria-hidden="true">
              <span className="h-1.5 w-10 rounded-full bg-white/20" />
            </div>

            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 sm:px-6 py-3.5 sm:py-4">
              <div className="flex items-center gap-2.5 text-xs text-[#969EAE]">
                <span className="font-mono tabular-nums text-[#4F7DF3]">
                  {current.index} / 0{TOUR_STEPS.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>First-Time Explorer Guide</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close guide"
                className="inline-flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-xl sm:rounded-lg border border-white/12 text-[#969EAE] transition-colors hover:border-white/30 hover:text-[#F5F7FA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Step Progress Track */}
            <div className="grid grid-cols-4 gap-1.5 px-5 sm:px-6 pt-3.5">
              {TOUR_STEPS.map((step, idx) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  aria-label={`Go to step ${idx + 1}: ${step.label}`}
                  className="group py-2 focus-visible:outline-none"
                >
                  <span
                    className={`block h-1.5 sm:h-1 w-full rounded-full transition-colors duration-200 ${
                      idx <= stepIdx
                        ? 'bg-[#4F7DF3]'
                        : 'bg-white/12 group-hover:bg-white/25'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Step Content */}
            <div className="px-5 py-5 sm:px-7 sm:py-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, x: 14 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, x: -14 }
                  }
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-center gap-3 text-xs font-medium text-[#4F7DF3]">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#050608]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>{current.label}</span>
                  </div>

                  <h2 className="mt-4 font-display text-xl sm:text-[1.7rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[#F5F7FA]">
                    {current.title}
                  </h2>

                  <p className="mt-3 text-sm leading-[1.68] text-[#DCE2EE]">
                    {current.description}
                  </p>

                  {/* Live Theme Swatches on Step 4 */}
                  {current.action === 'theme' && (
                    <div
                      role="radiogroup"
                      aria-label="Try a color atmosphere"
                      className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2"
                    >
                      {THEME_OPTIONS.map((opt) => {
                        const active = opt.id === theme;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => onThemeChange(opt.id)}
                            className={`flex min-h-[46px] items-center gap-2 rounded-xl border px-3 py-2 text-left transition-colors active:scale-[0.98] ${
                              active
                                ? 'border-[#4F7DF3] bg-[#101521] text-[#F5F7FA]'
                                : 'border-white/10 bg-[#050608] text-[#969EAE] hover:border-white/25 hover:text-[#F5F7FA]'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-black/20"
                              style={{ backgroundColor: opt.bgSwatch }}
                            >
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: opt.accentSwatch }}
                              />
                            </span>
                            <span className="text-xs font-medium truncate">
                              {opt.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <p className="mt-5 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-[#969EAE]">
                    Tip · {current.tip}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Navigation (Thumb-Friendly Full-Width CTA on Phone) */}
            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5 border-t border-white/[0.08] bg-[#070A10] px-5 sm:px-6 py-4">
              <div className="grid grid-cols-2 sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                  disabled={stepIdx === 0}
                  className="inline-flex h-11 sm:h-10 items-center justify-center gap-1.5 rounded-full border border-white/12 bg-[#050608] px-4 text-xs font-medium text-[#F5F7FA] whitespace-nowrap transition-colors hover:border-white/30 disabled:opacity-35"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </button>
                {stepIdx < TOUR_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setStepIdx((i) => Math.min(TOUR_STEPS.length - 1, i + 1))
                    }
                    className="inline-flex h-11 sm:h-10 items-center justify-center gap-1.5 rounded-full border border-white/12 bg-[#050608] px-4 text-xs font-medium text-[#F5F7FA] whitespace-nowrap transition-colors hover:border-white/30"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex sm:hidden h-11 items-center justify-center rounded-full border border-white/12 bg-[#050608] px-4 text-xs font-medium text-[#969EAE] whitespace-nowrap"
                  >
                    Close
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handlePrimaryAction}
                className="inline-flex min-h-[48px] sm:min-h-[40px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#F5F7FA] px-5 py-2.5 sm:py-2 text-xs font-semibold text-[#050608] whitespace-nowrap transition-all duration-200 hover:bg-[#DCE7FF] active:scale-[0.98]"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
