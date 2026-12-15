import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialImage } from '@/components/common/EditorialImage';
import type { HomeServiceItem } from '@/data/homeData';

interface ServiceCardProps {
  service: HomeServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-border-subtle bg-surface-white transition-all duration-300 hover:border-ink-black/25 hover:shadow-[var(--shadow-editorial)]">
      <Link to={service.to} className="block overflow-hidden" aria-label={service.title}>
        <EditorialImage
          src={service.imageSlot.src}
          alt={service.imageSlot.alt}
          aspect="16/10"
          hoverZoom
          placeholderCategory={service.imageSlot.category}
          placeholderLabel={service.imageSlot.label}
          className="rounded-none border-0 border-b border-border-subtle"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="eyebrow text-brand-primary">{service.subtitle}</span>
          <span className="font-mono text-xs font-semibold text-ink-muted">{service.number}</span>
        </div>

        <h3 className="font-display text-2xl font-bold tracking-tight text-ink-black">
          <Link to={service.to} className="transition-colors group-hover:text-brand-primary">
            {service.title}
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-charcoal sm:text-base">
          {service.description}
        </p>

        <div className="mt-6 border-t border-border-subtle pt-5">
          <Link
            to={service.to}
            className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.1em] text-ink-black transition-colors group-hover:text-brand-primary"
          >
            <span>Explore Service</span>
            <ArrowRight className="h-4 w-4 text-brand-primary transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
