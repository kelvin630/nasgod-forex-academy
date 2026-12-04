import { ReactNode, useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#0077B6] via-[#00A8E8] to-[#0077B6] pointer-events-none no-print"
      style={{ scaleX }}
    />
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  amount?: number | 'some' | 'all';
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.55,
  direction = 'up',
  distance = 22,
  amount = 0.1,
}: ScrollRevealProps) {
  const offset =
    direction === 'up'
      ? { y: distance, x: 0 }
      : direction === 'down'
        ? { y: -distance, x: 0 }
        : direction === 'left'
          ? { x: distance, y: 0 }
          : direction === 'right'
            ? { x: -distance, y: 0 }
            : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  amount?: number | 'some' | 'all';
}

export function StaggerGrid({
  children,
  className = '',
  staggerDelay = 0.07,
  amount = 0.08,
}: StaggerGridProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.04,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE_EXPO },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxFloat({
  children,
  className = '',
  offset = 24,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

export function ScaleProgressBar({
  pct,
  className = 'h-full bg-[#0077B6] rounded-full',
  useViewport = false,
}: {
  pct: number;
  className?: string;
  useViewport?: boolean;
}) {
  const clamped = Math.max(0, Math.min(100, pct)) / 100;

  if (useViewport) {
    return (
      <motion.div
        className={`origin-left ${className}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: clamped }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: EASE_EXPO }}
      />
    );
  }

  return (
    <motion.div
      className={`origin-left ${className}`}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: clamped }}
      transition={{ duration: 0.65, ease: EASE_EXPO }}
    />
  );
}
