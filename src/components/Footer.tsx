import { Mail, Phone } from 'lucide-react';
import { COMPANY, NAV_LINKS, getMailtoUrl, getWhatsAppUrl } from '../data/company';

function YouTubeBadgeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.27 3.6-6.27 3.6Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-burgundy text-ivory">
      <div className="ikkat-border-subtle opacity-60" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 pt-9 pb-24 sm:px-8 sm:pb-10 lg:px-10">
        <div className="grid items-start gap-x-8 gap-y-8 md:grid-cols-12">
          {/* Brand */}
          <div className="flex items-start gap-3 md:col-span-3">
            <svg
              viewBox="0 0 40 40"
              className="mt-0.5 h-9 w-9 shrink-0 text-gold-soft"
              fill="none"
              aria-hidden="true"
            >
              <path d="M20 2 L38 20 L20 38 L2 20 Z" stroke="currentColor" strokeWidth="1.4" />
              <path d="M20 9 L31 20 L20 31 L9 20 Z" stroke="currentColor" strokeWidth="1" opacity="0.85" />
              <circle cx="20" cy="20" r="2.2" fill="currentColor" />
            </svg>
            <div>
              <p className="font-serif text-base font-semibold leading-tight tracking-wide text-ivory uppercase">
                Mallikarjuna
                <span className="block text-sm text-gold-soft">Handloom Fabrics</span>
              </p>
              <p className="mt-1 font-sans text-[11px] text-ivory/75">
                {COMPANY.tagline}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold text-ivory">Quick Links</h3>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-sans text-[11px] text-ivory/80">
              {NAV_LINKS.map((link, idx) => (
                <span key={link.href} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                  <a href={link.href} className="transition-colors hover:text-gold-soft">
                    {link.label}
                  </a>
                  {idx < NAV_LINKS.length - 1 && (
                    <span className="text-ivory/35" aria-hidden="true">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Contact Us */}
          <div className="min-w-0 md:col-span-3">
            <h3 className="font-sans text-xs font-semibold text-ivory">Contact Us</h3>
            <div className="mt-2.5 space-y-2 font-sans text-xs text-ivory/85">
              <a
                href={getWhatsAppUrl(`Hello ${COMPANY.name}, I would like to connect.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-gold-soft"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#E3BD6D]" aria-hidden="true" />
                <span>{COMPANY.whatsappDisplay}</span>
              </a>
              <a
                href={getMailtoUrl(`Enquiry — ${COMPANY.name}`)}
                className="flex items-center gap-2 break-all transition-colors hover:text-gold-soft"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#E3BD6D]" aria-hidden="true" />
                <span>{COMPANY.email}</span>
              </a>
            </div>
          </div>

          {/* Follow Us */}
          <div className="md:col-span-1">
            <h3 className="font-sans text-xs font-semibold text-ivory">Follow Us</h3>
            <a
              href={COMPANY.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1.5 rounded-sm bg-[#E3BD6D]/90 px-2.5 py-1.5 font-sans text-[11px] font-semibold text-burgundy transition-colors hover:bg-[#EDD08E]"
            >
              <YouTubeBadgeIcon className="h-3.5 w-3.5" />
              <span>YouTube</span>
            </a>
          </div>

          {/* Copyright */}
          <div className="md:col-span-2 md:text-right">
            <p className="font-sans text-[11px] leading-relaxed text-ivory/75">
              {COMPANY.copyright}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
