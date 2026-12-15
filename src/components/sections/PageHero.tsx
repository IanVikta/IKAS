import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/common/Container';
import { Breadcrumbs, type BreadcrumbItem } from '@/components/navigation/Breadcrumbs';
import { cn } from '@/utils/cn';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  theme?: 'light' | 'dark';
  actions?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  theme = 'light',
  actions,
}: PageHeroProps) {
  const isDark = theme === 'dark';

  return (
    <section
      className={cn(
        'border-b py-12 sm:py-14 lg:py-16',
        isDark
          ? 'border-border-dark bg-ink-black text-white'
          : 'border-border-subtle bg-surface-neutral text-ink-black'
      )}
    >
      <Container>
        <Breadcrumbs items={breadcrumbs} theme={theme} />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-4 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
            <span className="eyebrow text-brand-primary">{eyebrow}</span>
          </div>

          <h1
            className={cn(
              'font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl',
              isDark ? 'text-white' : 'text-ink-black'
            )}
          >
            {title}
          </h1>

          <p
            className={cn(
              'mt-5 text-base leading-relaxed sm:text-lg',
              isDark ? 'text-white/75' : 'text-ink-charcoal'
            )}
          >
            {description}
          </p>

          {actions && (
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              {actions}
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
