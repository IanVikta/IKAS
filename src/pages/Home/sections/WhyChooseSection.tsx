import { ArrowRight, BadgeCheck } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Container } from '@/components/common/Container';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { homeData } from '@/data/homeData';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const sheetVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.28, delayChildren: 0.15 },
  },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, x: -14 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE } },
};

const boxVariants: Variants = {
  hidden: { backgroundColor: '#FFFFFF', borderColor: '#CFC9C9' },
  visible: {
    backgroundColor: '#FEEEF4',
    borderColor: '#EE306F',
    transition: { duration: 0.25, delay: 0.18 },
  },
};

const tickVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.38, delay: 0.22, ease: 'easeOut' },
  },
};

const stampVariants: Variants = {
  hidden: { opacity: 0, scale: 1.7, rotate: -18 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: -7,
    transition: { duration: 0.42, ease: EASE, delay: 0.1 },
  },
};

/**
 * "Supervisor Inspection Sheet" concept:
 * IKAS controls quality through checklists and supervisor inspections, so the six
 * service pillars are presented as checklist line items that tick themselves off
 * on scroll, followed by an "Inspected & Approved" stamp.
 */
export function WhyChooseSection() {
  const { whyChoose } = homeData;

  return (
    <section className="overflow-hidden border-b border-border-subtle bg-surface-neutral py-14 lg:py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={whyChoose.eyebrow}
              title={whyChoose.heading}
              description={whyChoose.description}
            />

            <Reveal delay={0.1} className="mt-8">
              <div className="border-l-2 border-brand-primary pl-5">
                <p className="font-display text-base font-semibold leading-relaxed text-ink-black sm:text-lg">
                  One accountable company for residential cleaning, corporate hygiene, event
                  management and property support.
                </p>
              </div>
              <Link
                to="/contact"
                className="group mt-6 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.12em] text-ink-black transition-colors hover:text-brand-primary"
              >
                <span>Request a Tailored Quote</span>
                <ArrowRight className="h-4 w-4 text-brand-primary transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          {/* Right: Inspection checklist sheet */}
          <div className="relative mx-auto w-full max-w-xl lg:col-span-7 lg:max-w-none">
            {/* Stacked paper layer behind the sheet */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-2 translate-y-2 rotate-[1.4deg] rounded-sm border border-border-subtle bg-surface-white/70 sm:translate-x-3 sm:translate-y-3"
            />

            <motion.div
              variants={sheetVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              className="relative rounded-sm border border-border-subtle bg-surface-white px-6 pb-7 pt-10 shadow-[var(--shadow-editorial)] sm:px-9 sm:pb-9"
            >
              {/* Clipboard clip */}
              <div
                aria-hidden="true"
                className="absolute -top-3 left-1/2 flex h-7 w-24 -translate-x-1/2 items-center justify-center rounded-sm bg-ink-black"
              >
                <span className="h-2 w-8 rounded-full bg-white/25" />
              </div>

              {/* Sheet header */}
              <div className="flex items-end justify-between gap-4 border-b-2 border-ink-black pb-4">
                <div>
                  <p className="eyebrow text-brand-primary">IKAS Service Standard</p>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-ink-black sm:text-2xl">
                    Inspection Checklist
                  </h3>
                </div>
                <p className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted sm:block">
                  06 / 06 Standards
                </p>
              </div>

              {/* Line items */}
              <ul>
                {whyChoose.items.map((item, idx) => (
                  <motion.li
                    key={item.title}
                    variants={rowVariants}
                    className="flex items-start gap-4 border-b border-dashed border-border-subtle py-4 sm:gap-5 sm:py-5"
                  >
                    {/* Animated checkbox */}
                    <motion.span
                      variants={boxVariants}
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] border-2"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-5 w-5"
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M5 12.5l4.5 4.5L19 7"
                          stroke="#EE306F"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          variants={tickVariants}
                        />
                      </svg>
                    </motion.span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="font-display text-base font-bold text-ink-black sm:text-lg">
                          {item.title}
                        </h4>
                        <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-ink-charcoal">
                        {item.description}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ul>

              {/* Sign-off row */}
              <div className="mt-7 flex items-end justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="h-px w-full max-w-[220px] bg-ink-black/60" />
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    Supervisor Sign-Off
                  </p>
                </div>

                <motion.div
                  variants={stampVariants}
                  className="flex shrink-0 items-center gap-2 rounded-sm border-2 border-brand-primary px-3 py-2 text-brand-primary"
                >
                  <BadgeCheck className="h-5 w-5" strokeWidth={2} />
                  <span className="font-display text-xs font-extrabold uppercase leading-tight tracking-[0.12em]">
                    Inspected
                    <br />&amp; Approved
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
