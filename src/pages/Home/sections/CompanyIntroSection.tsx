import { ArrowRight, Check } from 'lucide-react';
import hero2Image from '@/assets/images/hero2.JPG';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { EditorialImage } from '@/components/common/EditorialImage';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { homeData } from '@/data/homeData';

export function CompanyIntroSection() {
  const { intro } = homeData;

  return (
    <section className="border-b border-border-subtle bg-surface-neutral py-14 lg:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Asymmetrical Left Editorial Image (6 cols) */}
          <Reveal variant="curtain" duration={0.7} className="order-2 lg:order-1 lg:col-span-6">
            <EditorialImage
              src={hero2Image}
              aspect="3/2"
              placeholderCategory={intro.imageSlot.category}
              placeholderLabel={intro.imageSlot.label}
              alt={intro.imageSlot.alt}
              className="shadow-[var(--shadow-editorial)]"
            />
          </Reveal>

          {/* Right Editorial Copy (6 cols) */}
          <Reveal variant="fade-up" delay={0.1} className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeading eyebrow={intro.eyebrow} title={intro.heading} />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-charcoal sm:text-lg">
              {intro.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-8 grid gap-3 border-y border-border-subtle py-6 sm:grid-cols-2">
              {intro.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-medium text-ink-black">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-brand-tint text-brand-primary">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button to={intro.cta.to} variant="secondary">
                <span>{intro.cta.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
