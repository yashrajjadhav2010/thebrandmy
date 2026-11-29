import { motion, useReducedMotion } from 'motion/react';
import { Bell, Compass, Globe, Home, User } from 'lucide-react';
import type { ComponentType } from 'react';
import type { AppTabId } from '../config/siteConfig';

interface BottomAppNavProps {
  activeTab: AppTabId;
  onNavigate: (tab: AppTabId) => void;
}

interface AppDockItem {
  id: AppTabId;
  label: string;
  icon: ComponentType<{ className?: string }>;
}

const APP_DOCK_ITEMS: AppDockItem[] = [
  {
    id: 'home',
    label: 'Home',
    icon: Home,
  },
  {
    id: 'ecosystem',
    label: 'Live Sites',
    icon: Globe,
  },
  {
    id: 'updates',
    label: 'Updates',
    icon: Bell,
  },
  {
    id: 'vision',
    label: '3D HQ',
    icon: Compass,
  },
  {
    id: 'founder',
    label: 'Founder',
    icon: User,
  },
];

function triggerSubtleHaptic() {
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(8);
    }
  } catch {
    // Ignore unsupported vibration environments
  }
}

export function BottomAppNav({ activeTab, onNavigate }: BottomAppNavProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <nav
      aria-label="App screen navigation"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-white/[0.1] bg-[#050608]/88 backdrop-blur-xl pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div
        role="tablist"
        aria-label="App screens"
        className="mx-auto grid max-w-lg grid-cols-5 items-center px-2 pt-1.5 pb-1.5"
      >
        {APP_DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => {
                if (!isActive) triggerSubtleHaptic();
                onNavigate(item.id);
              }}
              className={`relative flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-2xl px-1.5 py-1 text-center transition-transform duration-150 active:scale-[0.93] ${
                isActive
                  ? 'text-[#F5F7FA]'
                  : 'text-[#969EAE] hover:text-[#F5F7FA]'
              }`}
            >
              <span className="relative flex h-7 w-12 items-center justify-center rounded-full">
                {isActive && (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : 'bottom-app-nav-pill'
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 440,
                      damping: 32,
                    }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full"
                    style={{
                      backgroundColor: 'var(--theme-accent-soft)',
                    }}
                  />
                )}
                <Icon
                  className={`relative z-10 h-[20px] w-[20px] shrink-0 transition-transform duration-200 ${
                    isActive
                      ? 'text-[#4F7DF3] scale-105'
                      : 'text-current scale-100'
                  }`}
                />
              </span>

              <span
                className={`relative z-10 text-[10px] leading-none tracking-[0.01em] whitespace-nowrap transition-colors ${
                  isActive ? 'font-semibold text-[#F5F7FA]' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
