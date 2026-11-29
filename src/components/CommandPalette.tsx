import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Compass,
  Globe,
  Home,
  Palette,
  Search,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  BRAND,
  ECOSYSTEM_PROJECTS,
  type AppTabId,
  type LegalDocId,
} from '../config/siteConfig';
import { THEME_OPTIONS, type ThemeId } from '../hooks/useTheme';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (tab: AppTabId, options?: { scrollToId?: string }) => void;
  onOpenLegal: (doc: LegalDocId) => void;
  onOpenTour: () => void;
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
}

interface CommandItem {
  id: string;
  group: 'Screens' | 'Live Sites' | 'Color Themes' | 'Quick Actions';
  label: string;
  subtitle: string;
  keywords: string;
  swatch?: { bg: string; accent: string };
  href?: string;
  external?: boolean;
  icon: typeof Home;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onOpenLegal,
  onOpenTour,
  theme,
  onThemeChange,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const items = useMemo<CommandItem[]>(() => {
    const screenItems: CommandItem[] = [
      {
        id: 'nav-home',
        group: 'Screens',
        label: 'Home',
        subtitle: 'Hero, Bento Hub & Constellation Sandbox',
        keywords: 'home start landing bento hub',
        icon: Home,
        run: () => onNavigate('home'),
      },
      {
        id: 'nav-ecosystem',
        group: 'Screens',
        label: 'Live Sites Theater',
        subtitle: 'Interactive previews & orbital map of live projects',
        keywords: 'live sites preview iframe ecosystem projects',
        icon: Globe,
        run: () => onNavigate('ecosystem'),
      },
      {
        id: 'nav-hq',
        group: 'Screens',
        label: '3D Global HQ & Interior',
        subtitle: 'Explore the 3D campus, Royal Singhasan & holographic labs',
        keywords: '3d hq headquarters building interior server holo shivaji singhasan vision',
        icon: Box,
        run: () => onNavigate('vision', { scrollToId: 'headquarters' }),
      },
      {
        id: 'nav-updates',
        group: 'Screens',
        label: 'Launches & Updates',
        subtitle: 'Latest shipped features and ecosystem dispatches',
        keywords: 'updates news changelog releases',
        icon: Sparkles,
        run: () => onNavigate('updates'),
      },
      {
        id: 'nav-founder',
        group: 'Screens',
        label: 'Founder & Connect',
        subtitle: 'Meet Yashraj Jadhav or send a message',
        keywords: 'founder yashraj contact email connect',
        icon: User,
        run: () => onNavigate('founder'),
      },
    ];

    const projectItems: CommandItem[] = ECOSYSTEM_PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Live Sites',
      label: project.name,
      subtitle: `${project.category} · ${project.displayUrl}`,
      keywords: `${project.name} ${project.category} ${project.focus} ${project.displayUrl}`,
      href: project.url,
      external: true,
      icon: ArrowUpRight,
      run: () => onNavigate('ecosystem'),
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-tour',
        group: 'Quick Actions',
        label: 'Take the 15-second New User Guide',
        subtitle: 'Interactive tour of the coolest features on NEXUS',
        keywords: 'guide tour new user onboarding help start',
        icon: Compass,
        run: () => onOpenTour(),
      },
      {
        id: 'act-playground',
        group: 'Quick Actions',
        label: 'Open Constellation Sound Lab',
        subtitle: 'Plant glowing stars and play harmonic chimes',
        keywords: 'playground constellation stars audio sandbox play',
        icon: Sparkles,
        run: () => onNavigate('home', { scrollToId: 'playground' }),
      },
      {
        id: 'act-privacy',
        group: 'Quick Actions',
        label: 'Legal & Trust Center',
        subtitle: 'Terms, Privacy Policy, Accessibility & Security',
        keywords: 'legal terms privacy cookies security',
        icon: Globe,
        run: () => onOpenLegal('terms'),
      },
    ];

    const themeItems: CommandItem[] = THEME_OPTIONS.map((opt) => ({
      id: `theme-${opt.id}`,
      group: 'Color Themes',
      label: `${opt.name}${opt.id === theme ? ' (Active)' : ''}`,
      subtitle: `${opt.description} · ${opt.mode === 'dark' ? 'Dark' : 'Light'} atmosphere`,
      keywords: `theme color vibe ${opt.name} ${opt.description} ${opt.mode}`,
      swatch: { bg: opt.bgSwatch, accent: opt.accentSwatch },
      icon: Palette,
      run: () => onThemeChange(opt.id),
    }));

    return [...screenItems, ...projectItems, ...actionItems, ...themeItems];
  }, [onNavigate, onOpenLegal, onOpenTour, onThemeChange, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const order: CommandItem['group'][] = [
      'Screens',
      'Live Sites',
      'Quick Actions',
      'Color Themes',
    ];
    return order
      .map((group) => ({
        group,
        items: filtered.filter((item) => item.group === group),
      }))
      .filter((section) => section.items.length > 0);
  }, [filtered]);

  const flatList = useMemo(
    () => grouped.flatMap((section) => section.items),
    [grouped]
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((idx) =>
          flatList.length === 0 ? 0 : (idx + 1) % flatList.length
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((idx) =>
          flatList.length === 0
            ? 0
            : (idx - 1 + flatList.length) % flatList.length
        );
      } else if (e.key === 'Enter' && flatList[selectedIndex]) {
        e.preventDefault();
        flatList[selectedIndex].run();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, flatList, selectedIndex]);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Quick jump command menu for ${BRAND.name}`}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={handleClose}
          className="fixed inset-0 z-[80] flex items-end sm:items-start justify-center bg-black/75 backdrop-blur-[2px] sm:px-4 sm:pt-[12vh] sm:pb-6"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 28, scale: 0.99 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 24, scale: 0.99 }
            }
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-t-3xl sm:rounded-2xl border-t sm:border border-white/15 bg-[#0A0D14] shadow-[0_28px_80px_rgba(0,0,0,0.65)] pb-[env(safe-area-inset-bottom)]"
          >
            {/* Mobile Sheet Drag Handle */}
            <div className="flex justify-center pt-2.5 pb-1 sm:hidden" aria-hidden="true">
              <span className="h-1.5 w-10 rounded-full bg-white/20" />
            </div>

            {/* Search Input Header (16px font on mobile prevents iOS Safari zoom) */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 sm:px-5 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#4F7DF3]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search screens, sites, 3D HQ, or themes..."
                aria-label="Search screens, live sites, and themes"
                className="w-full bg-transparent text-base sm:text-sm text-[#F5F7FA] placeholder:text-[#969EAE] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="min-h-[36px] px-2 text-xs text-[#969EAE] hover:text-[#F5F7FA] whitespace-nowrap"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close quick jump menu"
                className="inline-flex h-10 w-10 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-xl sm:rounded-lg border border-white/12 text-[#969EAE] transition-colors hover:border-white/30 hover:text-[#F5F7FA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[64svh] sm:max-h-[60vh] overflow-y-auto p-2.5 sm:p-3">
              {flatList.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="font-display text-base font-medium text-[#F5F7FA]">
                    No matches for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#969EAE]">
                    Try searching for HQ, JEE, Volt, Guide, or Playground.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {grouped.map((section) => (
                    <div key={section.group}>
                      <p className="px-3 pb-1.5 text-[11px] font-medium tracking-[0.06em] text-[#969EAE]">
                        {section.group}
                      </p>
                      <div className="space-y-1">
                        {section.items.map((item) => {
                          const flatIdx = flatList.indexOf(item);
                          const isSelected = flatIdx === selectedIndex;
                          const Icon = item.icon;

                          const rowClass = `flex min-h-[52px] sm:min-h-[46px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 active:scale-[0.99] ${
                            isSelected
                              ? 'bg-[#101521] text-[#F5F7FA]'
                              : 'text-[#DCE2EE] hover:bg-white/[0.04]'
                          }`;

                          const innerContent = (
                            <>
                              <div className="flex items-center gap-3 min-w-0">
                                {item.swatch ? (
                                  <span
                                    aria-hidden="true"
                                    className="flex h-9 w-9 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg border border-white/15"
                                    style={{ backgroundColor: item.swatch.bg }}
                                  >
                                    <span
                                      className="h-3 w-3 rounded-full"
                                      style={{
                                        backgroundColor: item.swatch.accent,
                                      }}
                                    />
                                  </span>
                                ) : (
                                  <span className="flex h-9 w-9 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#050608] text-[#4F7DF3]">
                                    <Icon className="h-4 w-4" />
                                  </span>
                                )}
                                <div className="min-w-0">
                                  <p className="text-sm font-medium truncate text-[#F5F7FA]">
                                    {item.label}
                                  </p>
                                  <p className="text-xs text-[#969EAE] truncate">
                                    {item.subtitle}
                                  </p>
                                </div>
                              </div>

                              <span className="shrink-0 text-[#969EAE]">
                                {item.external ? (
                                  <ArrowUpRight className="h-4 w-4" />
                                ) : (
                                  <ArrowRight
                                    className={`h-4 w-4 transition-transform duration-150 ${
                                      isSelected
                                        ? 'translate-x-0.5 text-[#4F7DF3]'
                                        : ''
                                    }`}
                                  />
                                )}
                              </span>
                            </>
                          );

                          if (item.external && item.href) {
                            return (
                              <a
                                key={item.id}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onMouseEnter={() => setSelectedIndex(flatIdx)}
                                onClick={handleClose}
                                className={rowClass}
                              >
                                {innerContent}
                              </a>
                            );
                          }

                          return (
                            <button
                              key={item.id}
                              type="button"
                              onMouseEnter={() => setSelectedIndex(flatIdx)}
                              onClick={() => {
                                item.run();
                                handleClose();
                              }}
                              className={rowClass}
                            >
                              {innerContent}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quiet Footer */}
            <div className="hidden sm:flex items-center justify-between gap-4 border-t border-white/[0.08] bg-[#070A10] px-5 py-2.5 text-[11px] text-[#969EAE]">
              <div className="flex items-center gap-3">
                <span className="font-mono">↑ ↓ Navigate</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">Enter Open</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">Esc Close</span>
              </div>
              <span className="font-mono tabular-nums">
                {flatList.length} results
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
