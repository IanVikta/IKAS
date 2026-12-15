import { Image as ImageIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

export type ImageAspect = '16/10' | '16/9' | '4/3' | '4/5' | '3/2' | 'square';

interface EditorialImageProps {
  src?: string;
  alt: string;
  aspect?: ImageAspect;
  placeholderLabel?: string;
  placeholderCategory?: string;
  tone?: 'light' | 'dark';
  priority?: boolean;
  hoverZoom?: boolean;
  className?: string;
}

const aspectClasses: Record<ImageAspect, string> = {
  '16/10': 'aspect-[16/10]',
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '4/5': 'aspect-[4/5]',
  '3/2': 'aspect-[3/2]',
  square: 'aspect-square',
};

/**
 * EditorialImage enforces consistent aspect ratios (zero CLS), lazy loading,
 * and subtle hover zoom. When `src` is not yet supplied, it renders a refined
 * architectural photography placeholder frame ready for drop-in replacement.
 */
export function EditorialImage({
  src,
  alt,
  aspect = '16/10',
  placeholderLabel,
  placeholderCategory = 'Editorial Photography',
  tone = 'light',
  priority = false,
  hoverZoom = false,
  className,
}: EditorialImageProps) {
  const isDark = tone === 'dark';

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-sm',
        aspectClasses[aspect],
        isDark
          ? 'border border-border-dark bg-[#141414]'
          : 'border border-border-subtle bg-surface-neutral',
        className
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding={priority ? 'sync' : 'async'}
          className={cn(
            'h-full w-full object-cover',
            hoverZoom && 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
          )}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={cn(
            'relative flex h-full w-full flex-col items-center justify-center p-6 text-center',
            hoverZoom && 'transition-transform duration-500 ease-out group-hover:scale-[1.02]'
          )}
        >
          {/* Subtle architectural framing lines */}
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-4 rounded-sm border border-dashed',
              isDark ? 'border-white/15' : 'border-ink-black/15'
            )}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l-2 border-t-2 border-brand-primary"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b-2 border-r-2 border-brand-primary"
          />

          <div
            className={cn(
              'mb-3 inline-flex h-11 w-11 items-center justify-center rounded-sm',
              isDark ? 'bg-white/10 text-brand-primary' : 'bg-surface-white text-brand-primary shadow-xs'
            )}
          >
            <ImageIcon className="h-5 w-5" />
          </div>

          <p className="eyebrow text-brand-primary">{placeholderCategory}</p>
          <p
            className={cn(
              'mt-2 max-w-xs text-xs leading-relaxed sm:text-sm',
              isDark ? 'text-white/70' : 'text-ink-muted'
            )}
          >
            {placeholderLabel || alt}
          </p>
        </div>
      )}
    </div>
  );
}
