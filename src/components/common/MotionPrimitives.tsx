import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';

export const ARCH_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealTextProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Smooth bottom-to-top editorial text reveal.
 * Uses masked container + gentle upward slide with architectural easing.
 */
export function RevealText({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: RevealTextProps) {
  if (immediate) {
    return (
      <div className={`overflow-hidden pb-[0.18em] -mb-[0.18em] ${className}`}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay, ease: ARCH_EASE }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden pb-[0.18em] -mb-[0.18em] ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.9, delay, ease: ARCH_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface FadeInSectionProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

/**
 * Subtle viewport fade-in transition for architectural sections and grid items.
 */
export function FadeInSection({
  children,
  delay = 0,
  className = '',
  y = 20,
}: FadeInSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.9, delay, ease: ARCH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Refined page-level fade and vertical settle on route navigation.
 */
export function PageTransition({ children, className = '' }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: ARCH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  format?: 'number' | 'year';
  durationMs?: number;
  className?: string;
}

function formatCounterValue(value: number, format: 'number' | 'year'): string {
  return format === 'year' ? String(value) : value.toLocaleString('en-IN');
}

/**
 * Smooth scroll-triggered number counter animation for milestone statistics.
 * - Renders the true final value initially (hydration-safe and no-JS fallback).
 * - Animates smoothly from 0 to target once when entering the viewport.
 * - Guarantees final value settles even if rAF is throttled or interrupted.
 * - Respects prefers-reduced-motion by keeping the final value static.
 */
export function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  format = 'number',
  durationMs = 3000,
  className = '',
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState<number>(target);
  const hasAnimatedRef = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimatedRef.current) return;

    let rafId = 0;
    let fallbackTimer = 0;
    let observer: IntersectionObserver | null = null;

    const finalize = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (fallbackTimer) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = 0;
      }
      setDisplayValue(target);
    };

    try {
      const prefersReduced =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced || typeof IntersectionObserver === 'undefined') {
        hasAnimatedRef.current = true;
        setDisplayValue(target);
        return;
      }

      const startAnimation = () => {
        if (hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;

        const safeDuration = Math.max(durationMs, 300);
        const startTime = performance.now();

        setDisplayValue(0);

        // Safety net: ensure counter always lands on exact final value even if rAF is throttled
        fallbackTimer = window.setTimeout(finalize, safeDuration + 250);

        const tick = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(Math.max(elapsed / safeDuration, 0), 1);
          // Smooth architectural ease-out deceleration so values settle gracefully into their final targets
          const eased = 1 - Math.pow(1 - progress, 2.6);
          const nextValue = progress >= 1 ? target : Math.round(target * eased);

          setDisplayValue((prev) => (prev === nextValue ? prev : nextValue));

          if (progress < 1) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            finalize();
          }
        };

        rafId = window.requestAnimationFrame(tick);
      };

      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry?.isIntersecting) return;

          observer?.disconnect();
          observer = null;
          startAnimation();
        },
        { threshold: 0.15, rootMargin: '0px 0px -24px 0px' },
      );

      observer.observe(el);
    } catch {
      hasAnimatedRef.current = true;
      setDisplayValue(target);
    }

    return () => {
      observer?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      // If unmounted mid-animation or effect re-runs, never leave stale 0
      if (hasAnimatedRef.current) {
        setDisplayValue(target);
      }
    };
  }, [durationMs, target]);

  const formatted = formatCounterValue(displayValue, format);
  const finalLabel = `${prefix}${formatCounterValue(target, format)}${suffix}`;

  return (
    <span
      ref={ref}
      aria-label={finalLabel}
      className={`inline-block tabular-nums whitespace-nowrap ${className}`}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
