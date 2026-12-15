import { useEffect, useState } from 'react';
import { ArrowRight, Menu } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { MobileDrawer } from '@/components/navigation/MobileDrawer';
import { ScrollProgressBar } from '@/components/navigation/ScrollProgressBar';
import { siteConfig } from '@/data/siteConfig';
import { cn } from '@/utils/cn';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full bg-surface-white/95 backdrop-blur-sm transition-all duration-200',
          scrolled ? 'border-b border-border-subtle shadow-[0_6px_24px_-18px_rgba(8,8,8,0.25)]' : 'border-b border-border-subtle/60'
        )}
      >
        <Container className="flex h-20 items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link to="/" className="shrink-0" aria-label={`${siteConfig.company.legalName} — Home`}>
            <BrandLogo variant="colored" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {siteConfig.navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 font-display text-sm font-semibold tracking-[-0.01em] transition-colors',
                    isActive ? 'text-brand-primary' : 'text-ink-black hover:text-brand-primary'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-brand-primary"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden shrink-0 lg:block">
            <Button to={siteConfig.primaryCta.to} size="sm">
              <span>{siteConfig.primaryCta.label}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-ink-black transition-colors hover:bg-surface-neutral hover:text-brand-primary lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </Container>
        <ScrollProgressBar />
      </header>

      <MobileDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
