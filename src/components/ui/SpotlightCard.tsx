import {
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import { useReducedMotion } from 'motion/react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  accentColor?: string;
  enableTilt?: boolean;
  onClick?: () => void;
}

/**
 * Interactive cursor-spotlight surface with optional GPU-composited micro-tilt.
 * Respects prefers-reduced-motion and falls back cleanly on touch devices.
 */
export function SpotlightCard({
  children,
  className = '',
  accentColor = 'var(--theme-accent)',
  enableTilt = true,
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [pointer, setPointer] = useState({
    x: 50,
    y: 50,
    rx: 0,
    ry: 0,
    active: false,
  });

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setPointer({
      x: px * 100,
      y: py * 100,
      rx: enableTilt ? (0.5 - py) * 5.2 : 0,
      ry: enableTilt ? (px - 0.5) * 5.2 : 0,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setPointer((prev) => ({
      ...prev,
      rx: 0,
      ry: 0,
      active: false,
    }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform:
          !prefersReducedMotion && enableTilt && pointer.active
            ? `perspective(920px) rotateX(${pointer.rx.toFixed(2)}deg) rotateY(${pointer.ry.toFixed(2)}deg) translateZ(0)`
            : 'perspective(920px) rotateX(0deg) rotateY(0deg) translateZ(0)',
        transition: pointer.active
          ? 'transform 90ms cubic-bezier(0.16, 1, 0.3, 1), border-color 180ms ease'
          : 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1), border-color 180ms ease',
        willChange: enableTilt && !prefersReducedMotion ? 'transform' : undefined,
      }}
      className={`group/spot relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#080B12] ${className}`}
    >
      {/* Pointer-tracking optical spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-200"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${pointer.x}% ${pointer.y}%, color-mix(in srgb, ${accentColor} 18%, transparent), transparent 64%)`,
        }}
      />

      {/* Subtle top-edge optical specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px transition-opacity duration-200"
        style={{
          opacity: pointer.active ? 0.9 : 0.25,
          background: `linear-gradient(90deg, transparent 8%, ${accentColor} 50%, transparent 92%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
