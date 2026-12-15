import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'outline-light' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    to?: undefined;
    href?: undefined;
  };

type ButtonAsLink = BaseButtonProps &
  Omit<LinkProps, 'className' | 'children'> & {
    to: LinkProps['to'];
    href?: undefined;
  };

type ButtonAsAnchor = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    href: string;
    to?: undefined;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-primary text-white hover:bg-brand-hover active:bg-brand-deep border border-transparent',
  secondary:
    'bg-ink-black text-white hover:bg-ink-charcoal border border-transparent',
  outline:
    'bg-transparent text-ink-black border border-ink-black hover:bg-ink-black hover:text-white',
  'outline-light':
    'bg-transparent text-white border border-white/40 hover:border-white hover:bg-white hover:text-ink-black',
  ghost:
    'bg-transparent text-ink-black hover:text-brand-primary border border-transparent px-0',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2.5 text-xs tracking-[0.08em]',
  md: 'px-5 py-3 text-xs sm:px-6 sm:py-3.5 sm:text-sm tracking-[0.06em]',
  lg: 'px-6 py-3.5 text-xs sm:px-7 sm:py-4 sm:text-sm tracking-[0.06em]',
};

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children, ...rest } = props;

  const classes = cn(
    'group inline-flex items-center justify-center gap-2.5 rounded-sm font-display font-semibold uppercase transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60',
    variantStyles[variant],
    variant !== 'ghost' && sizeStyles[size],
    className
  );

  if ('to' in props && props.to !== undefined) {
    const { to, ...linkRest } = rest as Omit<LinkProps, 'className' | 'children'>;
    return (
      <Link to={to} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorRest } = rest as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'>;
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  const buttonRest = rest as Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;
  return (
    <button type={buttonRest.type ?? 'button'} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
