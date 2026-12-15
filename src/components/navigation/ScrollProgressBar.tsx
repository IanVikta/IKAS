import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Ultra-thin (2px) editorial reading progress bar anchored cleanly to the sticky Navbar.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] bg-brand-primary"
    />
  );
}
