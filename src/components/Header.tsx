import React, { useState } from 'react';
import {
  Phone,
  Globe,
  MessageCircle,
  Menu,
  X,
  Bookmark,
} from 'lucide-react';
import {
  PHONE_DISPLAY_CALL,
  WEBSITE_DISPLAY,
  WEBSITE_URL,
  buildWhatsAppUrl,
} from '../data/tours';

interface HeaderProps {
  savedCount: number;
  onOpenSaved: () => void;
}

const NAV_LINKS = [
  { href: '#domestic', label: 'Domestic', mobileLabel: 'Domestic Tour Packages' },
  { href: '#international', label: 'International', mobileLabel: 'International Tour Packages' },
  { href: '#pilgrimage', label: 'Pilgrimage', mobileLabel: 'Pilgrimage Tours' },
  { href: '#honeymoon', label: 'Honeymoon', mobileLabel: 'Honeymoon Packages' },
  { href: '#group-tours', label: 'Group Tours', mobileLabel: 'Group Tours & Fixed Departures' },
  { href: '#about', label: 'About', mobileLabel: 'About Us' },
  { href: '#contact', label: 'Contact', mobileLabel: 'Contact Us' },
];

export const Header: React.FC<HeaderProps> = ({ savedCount, onOpenSaved }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHeaderUrl = buildWhatsAppUrl(
    'Hello PR WORLD HOLIDAYS, I would like to plan a holiday.'
  );

  return (
    <>
      {/* Top Announcement Strip */}
      <div className="bg-navy text-light-on-primary border-b border-light-primary-container py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <p className="font-body text-label-sm text-light-on-primary-container">
            <span className="text-gold font-label">PR WORLD HOLIDAYS</span> — Every Journey Begins With A Story.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="tel:+917757938353"
              className="inline-flex items-center gap-1.5 font-mono text-mono-md text-light-on-primary hover:text-gold transition-colors duration-state-change tabular-nums whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              <span>{PHONE_DISPLAY_CALL}</span>
            </a>
            <a
              href={WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 font-label text-label-sm text-light-on-primary-container hover:text-gold transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              <span>{WEBSITE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#home"
            className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
          >
            <div className="w-11 h-11 rounded-full bg-navy flex items-center justify-center border border-gold shrink-0">
              <Globe className="w-5 h-5 text-gold" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-navy tracking-wide leading-none whitespace-nowrap">
                PR WORLD HOLIDAYS
              </span>
              <span className="font-label text-label-sm text-gold-dark tracking-wider uppercase whitespace-nowrap">
                Luxury Travel Concierge
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-4 xl:gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-label text-label-lg text-light-on-surface-variant hover:text-navy transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2 shrink-0">
            {savedCount > 0 && (
              <button
                type="button"
                onClick={onOpenSaved}
                aria-label={`View ${savedCount} saved trip packages`}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded border border-light-outline-variant text-navy hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <Bookmark className="w-4 h-4 text-gold-dark fill-gold-dark" aria-hidden="true" />
                <span className="font-mono text-mono-md tabular-nums">{savedCount}</span>
              </button>
            )}
            <a
              href={whatsappHeaderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded bg-gold-light text-gold-dark border border-gold font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href="#enquiry"
              className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold whitespace-nowrap shrink-0"
            >
              <span>Plan Trip</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant text-navy hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-4 shadow-md"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
              <a
                href="#home"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded font-label text-label-lg text-navy hover:bg-light-surface-container-low"
              >
                Home
              </a>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded font-label text-label-lg text-light-on-surface-variant hover:bg-light-surface-container-low"
                >
                  {link.mobileLabel}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-light-outline-variant grid grid-cols-2 gap-3">
                <a
                  href="#enquiry"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg whitespace-nowrap"
                >
                  Plan Your Trip
                </a>
                <a
                  href={whatsappHeaderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-gold-light text-gold-dark border border-gold font-label text-label-lg whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
