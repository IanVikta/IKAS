import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { Reveal } from '@/components/common/Reveal';
import { cn } from '@/utils/cn';

interface CtaBannerProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCtaLabel?: string;
  primaryCtaTo?: string;
  secondaryCtaLabel?: string;
  secondaryCtaTo?: string;
  theme?: 'neutral' | 'dark';
}

export function CtaBanner({
  eyebrow = 'Engage IKAS',
  title,
  description,
  primaryCtaLabel = 'Request a Quote',
  primaryCtaTo = '/contact',
  secondaryCtaLabel,
  secondaryCtaTo,
  theme = 'neutral',
}: CtaBannerProps) {
  const isDark = theme === 'dark';

  return (
    <section
      className={cn(
        'border-t py-14 lg:py-16',
        isDark
          ? 'border-border-dark bg-ink-black text-white'
          : 'border-border-subtle bg-surface-neutral text-ink-black'
      )}
    >
      <Container>
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-3">
                <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
                <span className="eyebrow text-brand-primary">{eyebrow}</span>
              </div>
              <h2
                className={cn(
                  'font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem]',
                  isDark ? 'text-white' : 'text-ink-black'
                )}
              >
                {title}
              </h2>
              <p
                className={cn(
                  'mt-4 text-base leading-relaxed sm:text-lg',
                  isDark ? 'text-white/75' : 'text-ink-charcoal'
                )}
              >
                {description}
              </p>
            </div>

            <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button to={primaryCtaTo} size="lg" className="w-full sm:w-auto">
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>

              {secondaryCtaLabel && secondaryCtaTo && (
                <Button
                  to={secondaryCtaTo}
                  variant={isDark ? 'outline-light' : 'outline'}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>{secondaryCtaLabel}</span>
                </Button>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
