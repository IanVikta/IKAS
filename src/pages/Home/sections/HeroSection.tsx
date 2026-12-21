import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import heroImage from '@/assets/images/hero.jpg';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { EditorialImage } from '@/components/common/EditorialImage';
import { homeData } from '@/data/homeData';

export function HeroSection() {
  const { hero } = homeData;

  return (
    <section className="relative overflow-hidden border-b border-border-subtle bg-surface-white py-10 sm:py-14 lg:py-16">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
              <span className="eyebrow text-brand-primary">{hero.eyebrow}</span>
            </div>

            <h1 className="font-display text-[2.5rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-black sm:text-5xl lg:text-[3.35rem] xl:text-[3.9rem]">
              CLEAN SPACES.
              <br />
              <span className="text-brand-primary">EXCEPTIONAL</span> SERVICE.
            </h1>

            <p className="mt-6 max-w-2xl font-display text-lg font-semibold leading-snug text-ink-black sm:text-xl">
              {hero.supportingHeadline}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-charcoal sm:text-lg">
              {hero.supportingParagraph}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button to={hero.primaryCta.to} size="lg" className="w-full sm:w-auto">
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button to={hero.secondaryCta.to} variant="outline" size="lg" className="w-full sm:w-auto">
                <span>{hero.secondaryCta.label}</span>
              </Button>
            </div>

            {/* Factual Service Scope Strip */}
            <div className="mt-10 border-t border-border-subtle pt-6">
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ink-muted sm:text-sm">
                {hero.serviceScope.map((scope) => (
                  <li key={scope} className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" aria-hidden="true" />
                    <span>{scope}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Editorial Photography Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            {/* Subtle editorial magenta accent bar */}
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 hidden h-28 w-28 border-b-2 border-l-2 border-brand-primary sm:block"
            />
            <EditorialImage
              src={heroImage}
              aspect="3/2"
              priority
              placeholderCategory={hero.imageSlot.category}
              placeholderLabel={hero.imageSlot.label}
              alt={hero.imageSlot.alt}
              className="relative z-10 shadow-[var(--shadow-editorial)]"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
