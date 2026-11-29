import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Box,
  Camera,
  Command,
  Compass,
  Flame,
  Layers,
  Orbit,
  Palette,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  BRAND,
  ECOSYSTEM_PROJECTS,
  type AppTabId,
} from '../config/siteConfig';
import { THEME_OPTIONS, type ThemeId } from '../hooks/useTheme';
import { SpotlightCard } from './ui/SpotlightCard';

interface GenZBentoHubProps {
  onNavigate: (tab: AppTabId, options?: { scrollToId?: string }) => void;
  onOpenCommand: () => void;
  onOpenTour: () => void;
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
}

type PathId = 'student' | '3d' | 'visual' | 'builder';

interface StarterPath {
  id: PathId;
  label: string;
  icon: typeof BookOpen;
  kicker: string;
  headline: string;
  summary: string;
  primaryCta: string;
  primaryAction: { tab: AppTabId; scrollToId?: string; externalUrl?: string };
  secondaryCta: string;
  secondaryAction: { tab: AppTabId; scrollToId?: string };
}

const STARTER_PATHS: StarterPath[] = [
  {
    id: 'student',
    label: 'Study & Prep',
    icon: BookOpen,
    kicker: 'Education Platforms · Live Now',
    headline: 'Focused study spaces with zero noise.',
    summary:
      'Jump straight into JEE TAPASYA and BOARD TAPASYA — distraction-free study platforms previewable live right inside our interactive theater.',
    primaryCta: 'Preview Study Platforms',
    primaryAction: { tab: 'ecosystem' },
    secondaryCta: 'Open JEE TAPASYA',
    secondaryAction: { tab: 'updates' },
  },
  {
    id: '3d',
    label: '3D Spatial HQ',
    icon: Box,
    kicker: 'Interactive WebGL Campus',
    headline: 'Tour our 3D Global HQ & holographic labs.',
    summary:
      'Orbit the NEXUS Spire, explore the Chhatrapati Shivaji Maharaj Royal Singhasan plaza, and slice open the glass shell to inspect holographic desks and server racks.',
    primaryCta: 'Launch 3D Global HQ',
    primaryAction: { tab: 'vision', scrollToId: 'headquarters' },
    secondaryCta: 'Play Constellation Lab',
    secondaryAction: { tab: 'home', scrollToId: 'playground' },
  },
  {
    id: 'visual',
    label: 'Visual & Craft',
    icon: Camera,
    kicker: 'Photography & Design Systems',
    headline: 'Light, framing, and kinetic web craft.',
    summary:
      'Browse YASHRAJ FRAMES for minimalist photography, test our desktop & mobile live preview frames, or switch across 6 curated color atmospheres.',
    primaryCta: 'Explore Visual Archive',
    primaryAction: { tab: 'ecosystem' },
    secondaryCta: 'Read Latest Drops',
    secondaryAction: { tab: 'updates' },
  },
  {
    id: 'builder',
    label: 'Collab & Build',
    icon: Zap,
    kicker: 'Direct Line to Founder',
    headline: 'Got an idea? Build something bold together.',
    summary:
      'Meet founder Yashraj Jadhav, explore upcoming technology concepts in our Vision lab, or drop a message directly with zero gatekeepers.',
    primaryCta: 'Meet the Founder',
    primaryAction: { tab: 'founder' },
    secondaryCta: 'Send a Direct Note',
    secondaryAction: { tab: 'founder', scrollToId: 'contact' },
  },
];

type VibeReactionId = 'bold' | 'clean' | 'future' | 'craft';

interface VibeReaction {
  id: VibeReactionId;
  label: string;
  icon: typeof Flame;
  accent: string;
}

const VIBE_REACTIONS: VibeReaction[] = [
  { id: 'bold', label: 'Bold', icon: Flame, accent: '#F97316' },
  { id: 'clean', label: 'Clean', icon: Sparkles, accent: '#38BDF8' },
  { id: 'future', label: 'Future', icon: Orbit, accent: '#A78BFA' },
  { id: 'craft', label: 'Craft', icon: Layers, accent: '#B8FF2C' },
];

const REACTION_STORAGE_KEY = 'nexus-vibe-reactions-v1';

interface BurstParticle {
  id: number;
  reactionId: VibeReactionId;
  dx: number;
}

function loadStoredReactions(): Record<VibeReactionId, number> {
  const defaults: Record<VibeReactionId, number> = {
    bold: 0,
    clean: 0,
    future: 0,
    craft: 0,
  };
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(REACTION_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<Record<VibeReactionId, number>>;
    return {
      bold: Number(parsed.bold) || 0,
      clean: Number(parsed.clean) || 0,
      future: Number(parsed.future) || 0,
      craft: Number(parsed.craft) || 0,
    };
  } catch {
    return defaults;
  }
}

export function GenZBentoHub({
  onNavigate,
  onOpenCommand,
  onOpenTour,
  theme,
  onThemeChange,
}: GenZBentoHubProps) {
  const [selectedPath, setSelectedPath] = useState<PathId>('3d');
  const [reactions, setReactions] =
    useState<Record<VibeReactionId, number>>(loadStoredReactions);
  const [bursts, setBursts] = useState<BurstParticle[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    try {
      window.localStorage.setItem(
        REACTION_STORAGE_KEY,
        JSON.stringify(reactions)
      );
    } catch {
      // Ignore storage restrictions
    }
  }, [reactions]);

  const activePath =
    STARTER_PATHS.find((p) => p.id === selectedPath) ?? STARTER_PATHS[0];

  const handleTapReaction = (id: VibeReactionId) => {
    setReactions((prev) => ({ ...prev, [id]: prev[id] + 1 }));
    try {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(6);
      }
    } catch {
      // Ignore unsupported vibration
    }
    if (prefersReducedMotion) return;
    const burstId = Date.now() + Math.random();
    const dx = Math.round((Math.random() - 0.5) * 32);
    setBursts((prev) => [...prev.slice(-8), { id: burstId, reactionId: id, dx }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== burstId));
    }, 750);
  };

  const totalTaps =
    reactions.bold + reactions.clean + reactions.future + reactions.craft;

  const marqueeItems: {
    id: string;
    label: string;
    meta: string;
    onClick: () => void;
  }[] = [
    ...ECOSYSTEM_PROJECTS.map((proj) => ({
      id: proj.id,
      label: proj.name,
      meta: proj.category,
      onClick: () => onNavigate('ecosystem'),
    })),
    {
      id: 'marquee-hq',
      label: '3D GLOBAL HQ',
      meta: 'Interactive Campus',
      onClick: () => onNavigate('vision', { scrollToId: 'headquarters' }),
    },
    {
      id: 'marquee-lab',
      label: 'CONSTELLATION LAB',
      meta: 'Audio Sandbox',
      onClick: () => onNavigate('home', { scrollToId: 'playground' }),
    },
  ];

  return (
    <section
      id="explore-hub"
      aria-labelledby="bento-hub-heading"
      className="relative bg-[#050608] py-12 sm:py-24 hairline-t"
    >
      {/* Kinetic Clickable Ecosystem Marquee Strip */}
      <div className="mb-10 sm:mb-16 overflow-hidden border-y border-white/[0.08] bg-[#080B12] py-3.5">
        <div
          className="animate-marquee-scroll flex items-center gap-8"
          aria-label="Quick access across ecosystem platforms"
        >
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex shrink-0 items-center gap-8 pr-8"
            >
              {marqueeItems.map((item) => (
                <button
                  key={`${dupIdx}-${item.id}`}
                  type="button"
                  tabIndex={dupIdx === 1 ? -1 : 0}
                  onClick={item.onClick}
                  className="group inline-flex items-center gap-3 whitespace-nowrap text-left transition-colors"
                >
                  <span className="font-display text-sm sm:text-base font-semibold tracking-[0.04em] text-[#F5F7FA] group-hover:text-[#4F7DF3] transition-colors">
                    {item.label}
                  </span>
                  <span className="text-xs text-[#969EAE]">{item.meta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#969EAE] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4F7DF3]" />
                  <span
                    aria-hidden="true"
                    className="ml-4 text-white/15 select-none"
                  >
                    /
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Intro Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#969EAE] mb-3">
              Interactive Hub · Built for Fast Exploration
            </p>
            <h2
              id="bento-hub-heading"
              className="font-display text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.06] tracking-[-0.028em] text-[#F5F7FA]"
            >
              Pick your lane, switch the vibe, jump straight in.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenTour}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/12 bg-[#0A0D14] px-4 py-2 text-xs font-medium text-[#F5F7FA] whitespace-nowrap transition-colors hover:border-[#4F7DF3]/60 hover:bg-[#101521]"
            >
              <Compass className="h-3.5 w-3.5 text-[#4F7DF3]" />
              <span>New here? 15s Guide</span>
            </button>

            <button
              type="button"
              onClick={onOpenCommand}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/12 bg-[#0A0D14] px-4 py-2 text-xs font-medium text-[#F5F7FA] whitespace-nowrap transition-colors hover:border-[#4F7DF3]/60 hover:bg-[#101521]"
            >
              <Command className="h-3.5 w-3.5 text-[#4F7DF3]" />
              <span>Quick Jump</span>
              <span className="font-mono text-[11px] text-[#969EAE]">⌘K</span>
            </button>
          </div>
        </div>

        {/* Asymmetric Gen Z Spotlight Bento Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Card 1 (Wide 7-col): Interactive "Start Here" Path Picker for New Users */}
          <SpotlightCard className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between">
            <div className="flex h-full flex-col justify-between gap-6 sm:gap-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#969EAE]">
                  <span>01 · Start Here</span>
                  <span>Choose what brought you to {BRAND.name}</span>
                </div>

                {/* Segmented Goal Switcher */}
                <div
                  role="tablist"
                  aria-label="Choose your starting path"
                  className="mt-4 sm:mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2"
                >
                  {STARTER_PATHS.map((path) => {
                    const Icon = path.icon;
                    const active = path.id === selectedPath;
                    return (
                      <button
                        key={path.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedPath(path.id)}
                        className={`inline-flex min-h-[48px] sm:min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 active:scale-[0.97] ${
                          active
                            ? 'border-[#4F7DF3] bg-[#F5F7FA] text-[#050608] font-semibold'
                            : 'border-white/10 bg-[#050608] text-[#969EAE] hover:border-white/25 hover:text-[#F5F7FA]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{path.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Recommendation Dossier */}
                <div className="mt-7 min-h-[156px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePath.id}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion ? undefined : { opacity: 0, y: -8 }
                      }
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="text-xs font-medium text-[#4F7DF3]">
                        {activePath.kicker}
                      </p>
                      <h3 className="mt-2 font-display text-2xl sm:text-[1.85rem] font-semibold leading-[1.14] tracking-[-0.022em] text-[#F5F7FA]">
                        {activePath.headline}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-[1.7] text-[#969EAE]">
                        {activePath.summary}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-5 hairline-t">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      activePath.primaryAction.tab,
                      activePath.primaryAction.scrollToId
                        ? { scrollToId: activePath.primaryAction.scrollToId }
                        : undefined
                    )
                  }
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F5F7FA] px-5 py-2.5 text-xs font-semibold text-[#050608] whitespace-nowrap transition-all duration-200 hover:bg-[#DCE7FF] active:scale-[0.98]"
                >
                  <span>{activePath.primaryCta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      activePath.secondaryAction.tab,
                      activePath.secondaryAction.scrollToId
                        ? { scrollToId: activePath.secondaryAction.scrollToId }
                        : undefined
                    )
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/12 bg-[#050608] px-4 py-2.5 text-xs font-medium text-[#F5F7FA] whitespace-nowrap transition-colors hover:border-white/30"
                >
                  <span>{activePath.secondaryCta}</span>
                </button>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2 (5-col): Instant Live Vibe & Atmosphere Studio */}
          <SpotlightCard className="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between">
            <div className="flex h-full flex-col justify-between gap-5 sm:gap-6">
              <div>
                <div className="flex items-center justify-between text-xs text-[#969EAE]">
                  <span className="inline-flex items-center gap-1.5">
                    <Palette className="h-3.5 w-3.5 text-[#4F7DF3]" />
                    <span>02 · Atmosphere Studio</span>
                  </span>
                  <span className="font-mono tabular-nums">
                    0{THEME_OPTIONS.length} vibes
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#F5F7FA]">
                  Remix the whole aesthetic in one tap.
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#969EAE]">
                  Try Volt Noir or Hyper Violet for bold dark energy, or switch
                  to crisp daylight paper anytime.
                </p>

                <div
                  role="radiogroup"
                  aria-label="Instant theme switcher"
                  className="mt-5 flex gap-2.5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0"
                >
                  {THEME_OPTIONS.map((option) => {
                    const active = option.id === theme;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => onThemeChange(option.id)}
                        className={`flex min-h-[54px] shrink-0 w-[156px] sm:w-auto snap-start items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-all duration-200 active:scale-[0.97] ${
                          active
                            ? 'border-[#4F7DF3] bg-[#101521] text-[#F5F7FA]'
                            : 'border-white/[0.08] bg-[#050608] text-[#969EAE] hover:border-white/25 hover:text-[#F5F7FA]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-black/20"
                          style={{ backgroundColor: option.bgSwatch }}
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: option.accentSwatch }}
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-semibold truncate text-[#F5F7FA]">
                            {option.name}
                          </span>
                          <span className="block text-[10px] text-[#969EAE] truncate">
                            {option.mode === 'dark' ? 'Dark' : 'Light'}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 3 (5-col): 3D Global HQ Instant Portal Card */}
          <SpotlightCard
            accentColor="#4F7DF3"
            className="keep-dark-stage lg:col-span-5 p-6 sm:p-8 bg-[#070A12]"
          >
            <div className="relative flex h-full flex-col justify-between gap-6">
              {/* Crisp Architectural Wireframe Accent Motif */}
              <svg
                aria-hidden="true"
                viewBox="0 0 260 120"
                className="pointer-events-none absolute -top-2 -right-3 h-28 w-52 opacity-30"
                fill="none"
              >
                <ellipse
                  cx="165"
                  cy="64"
                  rx="82"
                  ry="26"
                  stroke="var(--theme-accent)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <ellipse
                  cx="165"
                  cy="64"
                  rx="52"
                  ry="16"
                  stroke="#F5F7FA"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
                <path
                  d="M165 14 L182 64 L165 78 L148 64 Z"
                  stroke="var(--theme-accent)"
                  strokeWidth="1.2"
                />
              </svg>

              <div>
                <div className="flex items-center gap-2 text-xs text-[#969EAE]">
                  <span className="font-mono text-[#4F7DF3]">03</span>
                  <span aria-hidden="true">·</span>
                  <span>3D Interactive Campus</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold leading-[1.14] tracking-[-0.02em] text-[#F5F7FA]">
                  Walk inside our 3D Global HQ.
                </h3>
                <p className="mt-2.5 text-sm leading-[1.68] text-[#969EAE]">
                  Explore the NEXUS Spire, Royal Singhasan plaza, holographic
                  desks, blade server aisles, and dynamic lighting in real-time
                  3D.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
                <span className="font-mono text-[11px] text-[#969EAE]">
                  Exterior · Interior · Holo Glow
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('vision', { scrollToId: 'headquarters' })
                  }
                  className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#F5F7FA] px-5 py-2 text-xs font-semibold text-[#050608] whitespace-nowrap transition-all duration-200 hover:bg-[#DCE7FF] active:scale-[0.98]"
                >
                  <span>Enter 3D HQ</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 4 (7-col): Tactile Vibe Check & Rapid Shortcuts */}
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-8">
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#969EAE]">
                    <span className="font-mono text-[#4F7DF3]">04</span>
                    <span aria-hidden="true">·</span>
                    <span>Vibe Check</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#F5F7FA]">
                    Tap what hits different.
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#969EAE] max-w-md">
                    Drop a quick vibe reaction as you explore—saved locally on
                    your device with zero tracking.
                  </p>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <span className="block font-mono text-2xl font-semibold tabular-nums text-[#F5F7FA]">
                    {String(totalTaps).padStart(2, '0')}
                  </span>
                  <span className="text-[11px] text-[#969EAE]">
                    Your vibe taps
                  </span>
                </div>
              </div>

              {/* Tactile Reaction Buttons with Floating +1 Bursts */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {VIBE_REACTIONS.map((item) => {
                  const Icon = item.icon;
                  const count = reactions[item.id];
                  const activeBursts = bursts.filter(
                    (b) => b.reactionId === item.id
                  );

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleTapReaction(item.id)}
                      className="group relative flex min-h-[68px] flex-col items-start justify-between rounded-xl border border-white/10 bg-[#050608] p-3.5 text-left transition-all duration-150 hover:border-white/30 active:scale-[0.95]"
                    >
                      <div className="flex w-full items-center justify-between">
                        <Icon
                          className="h-4 w-4 transition-transform duration-150 group-hover:scale-110"
                          style={{ color: item.accent }}
                        />
                        <span className="font-mono text-xs tabular-nums text-[#F5F7FA]">
                          {count}
                        </span>
                      </div>
                      <span className="mt-2 text-xs font-medium text-[#DCE2EE]">
                        {item.label}
                      </span>

                      {/* Floating Tactile +1 Burst */}
                      <AnimatePresence>
                        {activeBursts.map((burst) => (
                          <motion.span
                            key={burst.id}
                            aria-hidden="true"
                            initial={{ opacity: 1, y: 0, x: 0, scale: 0.9 }}
                            animate={{
                              opacity: 0,
                              y: -36,
                              x: burst.dx,
                              scale: 1.15,
                            }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.65, ease: 'easeOut' }}
                            style={{ color: item.accent }}
                            className="pointer-events-none absolute top-2 right-3 font-mono text-xs font-semibold"
                          >
                            +1
                          </motion.span>
                        ))}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 hairline-t text-xs text-[#969EAE]">
                <span>
                  Pro tip · Press{' '}
                  <kbd className="rounded border border-white/15 bg-[#050608] px-1.5 py-0.5 font-mono text-[11px] text-[#F5F7FA]">
                    ⌘K
                  </kbd>{' '}
                  or{' '}
                  <kbd className="rounded border border-white/15 bg-[#050608] px-1.5 py-0.5 font-mono text-[11px] text-[#F5F7FA]">
                    Ctrl+K
                  </kbd>{' '}
                  anywhere to jump across the app.
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('ecosystem')}
                  className="inline-flex items-center gap-1.5 font-medium text-[#F5F7FA] hover:text-[#4F7DF3] transition-colors whitespace-nowrap"
                >
                  <span>Explore all 0{ECOSYSTEM_PROJECTS.length} live sites</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
