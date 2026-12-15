import logoColored from '@/assets/brand/ikas-logo-colored.png';
import logoWhite from '@/assets/brand/ikas-logo-white.png';
import { siteConfig } from '@/data/siteConfig';
import { cn } from '@/utils/cn';

interface BrandLogoProps {
  variant?: 'colored' | 'white';
  className?: string;
}

/**
 * Renders the official IKAS logo artwork preserving exact 2:1 proportions (600x300).
 */
export function BrandLogo({ variant = 'colored', className }: BrandLogoProps) {
  return (
    <img
      src={variant === 'white' ? logoWhite : logoColored}
      alt={siteConfig.company.legalName}
      width={600}
      height={300}
      className={cn('h-11 w-auto object-contain select-none sm:h-12', className)}
    />
  );
}
