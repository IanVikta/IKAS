import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Container } from '@/components/common/Container';
import { siteConfig } from '@/data/siteConfig';

const serviceLinks = [
  { label: 'IKAS Home', to: '/services#ikas-home' },
  { label: 'IKAS Corporate', to: '/services#ikas-corporate' },
  { label: 'IKAS Events', to: '/events' },
  { label: 'IKAS Facility Support', to: '/services#ikas-facility-support' },
];

export function Footer() {
  return (
    <footer className="bg-ink-black text-white">
      <Container className="py-12 lg:py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Summary */}
          <div className="space-y-5 lg:col-span-4">
            <Link to="/" className="inline-block" aria-label={siteConfig.company.legalName}>
              <BrandLogo variant="white" className="h-12" />
            </Link>
            <p className="font-display text-sm font-semibold tracking-wide text-brand-primary">
              {siteConfig.company.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              Professional facility-services and events-management solutions for residential,
              corporate, commercial, institutional, and private clients in Uganda.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow mb-5 text-white">Navigation</h3>
            <ul className="space-y-3 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-white/70 transition-colors hover:text-brand-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Divisions */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow mb-5 text-white">Our Divisions</h3>
            <ul className="space-y-3 text-sm">
              {serviceLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-brand-primary"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow mb-5 text-white">Contact</h3>
            <ul className="space-y-3.5 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                <span>{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                <span>{siteConfig.contact.hours}</span>
              </li>
            </ul>

            {siteConfig.contact.socialLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {siteConfig.contact.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-sm border border-border-dark px-3 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-brand-primary hover:text-brand-primary"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* Bottom Bar */}
      <div className="border-t border-border-dark">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/55 sm:flex-row">
          <p>
            © {siteConfig.company.copyrightYear} {siteConfig.company.legalName}. All rights reserved.
          </p>
          <p>{siteConfig.company.serviceSummary}</p>
        </Container>
      </div>
    </footer>
  );
}
