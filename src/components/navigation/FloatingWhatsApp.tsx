import { Link } from 'react-router-dom';
import { siteConfig } from '@/data/siteConfig';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Zm0 0a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

const buttonClasses =
  'group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-ink-black p-3.5 text-white shadow-[0_10px_28px_-8px_rgba(8,8,8,0.4)] ring-1 ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-primary sm:bottom-6 sm:right-6 sm:px-4 sm:py-3';

/**
 * Simple, clean floating WhatsApp button at the bottom-right.
 * - When VITE_WHATSAPP_NUMBER is configured, opens direct WhatsApp chat.
 * - Until the official number is supplied, routes cleanly to /contact (never uses a fake number).
 */
export function FloatingWhatsApp() {
  const rawNumber = siteConfig.contact.whatsappNumber.replace(/\D/g, '');

  if (rawNumber) {
    const href = `https://wa.me/${rawNumber}?text=${encodeURIComponent(
      siteConfig.contact.whatsappDefaultMessage
    )}`;

    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with IKAS on WhatsApp"
        className={buttonClasses}
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0 text-brand-primary transition-colors group-hover:text-white" />
        <span className="hidden font-display text-xs font-semibold uppercase tracking-[0.08em] sm:inline">
          WhatsApp
        </span>
      </a>
    );
  }

  return (
    <Link
      to="/contact"
      aria-label="Enquire with IKAS (WhatsApp number pending confirmation)"
      title="Chat on WhatsApp (connect official number in .env)"
      className={buttonClasses}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0 text-brand-primary transition-colors group-hover:text-white" />
      <span className="hidden font-display text-xs font-semibold uppercase tracking-[0.08em] sm:inline">
        WhatsApp
      </span>
    </Link>
  );
}
