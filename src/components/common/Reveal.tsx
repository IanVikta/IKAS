import type { ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';
import { cn } from '@/utils/cn';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export type RevealVariant = 'fade-up' | 'fade-left' | 'fade-right' | 'curtain' | 'none';

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

const getVariantConfig = (variant: RevealVariant, y: number) => {
  switch (variant) {
    case 'fade-left':
      return {
        initial: { opacity: 0, x: -34 },
        animate: { opacity: 1, x: 0 },
      };
    case 'fade-right':
      return {
        initial: { opacity: 0, x: 34 },
        animate: { opacity: 1, x: 0 },
      };
    case 'curtain':
      return {
        initial: { opacity: 0, clipPath: 'inset(14% 0% 0% 0%)', scale: 1.06 },
        animate: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
      };
    case 'none':
      return {
        initial: { opacity: 1 },
        animate: { opacity: 1 },
      };
    case 'fade-up':
    default:
      return {
        initial: { opacity: 0, y },
        animate: { opacity: 1, y: 0 },
      };
  }
};

/**
 * Modern editorial Animate-on-Scroll wrapper powered by Framer Motion.
 * Uses negative bottom viewport margin so reveals trigger cleanly inside the user's sightline
 * and automatically respects OS prefers-reduced-motion via <MotionConfig reducedMotion="user">.
 */
export function Reveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.72,
  y = 34,
  className,
}: RevealProps) {
  const { initial, animate } = getVariantConfig(variant, y);

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount: 0.16, margin: '0px 0px -60px 0px' }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  stagger?: number;
  delayChildren?: number;
  className?: string;
}

const createGroupVariants = (stagger: number, delayChildren: number): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.62,
      ease: EDITORIAL_EASE,
    },
  },
};

/**
 * Coordinates crisp sequential cascade for grids, cards, and architectural rows on scroll.
 */
export function StaggerGroup({
  children,
  stagger = 0.09,
  delayChildren = 0.05,
  className,
}: StaggerGroupProps) {
  return (
    <motion.div
      variants={createGroupVariants(stagger, delayChildren)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.14, margin: '0px 0px -50px 0px' }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  return (
    <motion.div variants={itemVariants} className={cn(className)}>
      {children}
    </motion.div>
  );
}

/**
 * Architectural hairline divider that draws smoothly from left to right on scroll.
 */
export function HairlineReveal({ className }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: 'left center' }}
      className={cn('h-px w-full bg-border-subtle', className)}
    />
  );
}
