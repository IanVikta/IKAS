import { motion } from 'framer-motion';
import type { ProcessStage } from '@/data/homeData';
import { cn } from '@/utils/cn';

interface ProcessTimelineProps {
  stages: readonly ProcessStage[];
  className?: string;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Editorial 6-stage operational process grid:
 * Clean typographic hierarchy, architectural hairline dividers, staggered
 * animate-on-scroll entrance, and restrained magenta hover accents.
 */
export function ProcessTimeline({ stages, className }: ProcessTimelineProps) {
  return (
    <motion.ol
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.075 } },
      }}
      className={cn(
        'grid border-t border-ink-black/15 sm:grid-cols-2 lg:grid-cols-3',
        className
      )}
    >
      {stages.map((stage, idx) => {
        const isThirdCol = (idx + 1) % 3 === 0;
        const isSecondColSm = (idx + 1) % 2 === 0;

        return (
          <motion.li
            key={stage.number}
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.52, ease: EDITORIAL_EASE },
              },
            }}
            className={cn(
              'group relative border-b border-ink-black/15 py-7 transition-colors duration-300 hover:bg-surface-neutral/50 sm:px-7 lg:px-8 lg:py-8',
              !isSecondColSm && 'sm:border-r',
              !isThirdCol ? 'lg:border-r' : 'lg:border-r-0',
              idx % 3 === 0 && 'lg:pl-0',
              isThirdCol && 'lg:pr-0'
            )}
          >
            {/* Subtle top magenta line that draws across on hover */}
            <span
              aria-hidden="true"
              className="absolute left-0 top-[-1px] h-[2px] w-0 bg-brand-primary transition-all duration-300 ease-out group-hover:w-20"
            />

            <div className="flex items-baseline gap-4">
              <span className="font-display text-4xl font-light tracking-tight text-ink-black/25 transition-colors duration-300 group-hover:text-brand-primary lg:text-5xl">
                {stage.number}
              </span>
              <h3 className="font-display text-lg font-bold tracking-tight text-ink-black">
                {stage.title}
              </h3>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-charcoal sm:text-[15px]">
              {stage.description}
            </p>
          </motion.li>
        );
      })}
    </motion.ol>
  );
}
