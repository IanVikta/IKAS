import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  as: HeadingTag = 'h2',
  className,
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -50px 0px' }}
      transition={{ duration: 0.68, ease: EDITORIAL_EASE }}
      className={cn(isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl', className)}
    >
      {eyebrow && (
        <div
          className={cn(
            'mb-4 inline-flex items-center gap-3',
            isCenter && 'justify-center'
          )}
        >
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2, margin: '0px 0px -50px 0px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: EDITORIAL_EASE }}
            style={{ transformOrigin: 'left center' }}
            className="h-px w-8 bg-brand-primary"
            aria-hidden="true"
          />
          <span className="eyebrow text-brand-primary">{eyebrow}</span>
        </div>
      )}

      <HeadingTag
        className={cn(
          'font-display font-bold tracking-tight',
          HeadingTag === 'h1'
            ? 'text-4xl leading-[1.06] sm:text-5xl lg:text-6xl'
            : HeadingTag === 'h2'
              ? 'text-3xl leading-[1.12] sm:text-4xl lg:text-[2.75rem]'
              : 'text-2xl leading-[1.2] sm:text-3xl',
          isDark ? 'text-white' : 'text-ink-black'
        )}
      >
        {title}
      </HeadingTag>

      {description && (
        <div
          className={cn(
            'mt-5 text-base leading-relaxed sm:text-lg',
            isDark ? 'text-white/75' : 'text-ink-charcoal'
          )}
        >
          {description}
        </div>
      )}
    </motion.div>
  );
}
