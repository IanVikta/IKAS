import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import logoColored from '@/assets/brand/ikas-logo-colored.png';
import { siteConfig } from '@/data/siteConfig';

const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Minimal, seamless editorial preloader on a single pure white canvas:
 * - Masked rise of the official colored IKAS logo.
 * - Symmetrical magenta hairline + tagline + quiet corner counter.
 * - Clean, unified fade-lift exit with zero split seams or creases.
 */
export function BrandPreloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [visible]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 1050;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setPercent(Math.round(eased * 100));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 1350);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(hideTimer);
    };
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading IKAS Integrated Facility Solutions Ltd"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: REVEAL_EASE }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-surface-white px-6"
        >
          {/* Masked Official Colored IKAS Logo Rise */}
          <div className="overflow-hidden py-2">
            <motion.img
              src={logoColored}
              alt={siteConfig.company.legalName}
              width={600}
              height={300}
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.08, ease: REVEAL_EASE }}
              className="h-16 w-auto select-none object-contain sm:h-20"
            />
          </div>

          {/* Symmetrical Magenta Hairline */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.55, delay: 0.34, ease: REVEAL_EASE }}
            className="mt-5 h-px w-20 bg-brand-primary"
          />

          {/* Masked Tagline Rise */}
          <div className="mt-4 overflow-hidden">
            <motion.p
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.44, ease: REVEAL_EASE }}
              className="eyebrow text-ink-charcoal"
            >
              {siteConfig.company.tagline}
            </motion.p>
          </div>

          {/* Quiet Corner Architectural Counter */}
          <div className="pointer-events-none absolute bottom-8 right-8 hidden items-baseline gap-2 sm:flex">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted/70">
              IKAS
            </span>
            <span className="font-mono text-sm font-medium tabular-nums text-ink-black/70">
              {String(percent).padStart(3, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
