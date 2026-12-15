import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface IconBoxProps {
  children: ReactNode;
  variant?: 'tint' | 'dark' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const variantClasses = {
  tint: 'bg-brand-tint text-brand-primary',
  dark: 'bg-white/10 text-brand-primary border border-white/10',
  outline: 'bg-surface-white text-brand-primary border border-border-subtle',
};

const sizeClasses = {
  sm: 'h-10 w-10',
  md: 'h-12 w-12',
  lg: 'h-14 w-14',
};

export function IconBox({ children, variant = 'tint', size = 'md', className }: IconBoxProps) {
  return (
    <div
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-sm',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </div>
  );
}
