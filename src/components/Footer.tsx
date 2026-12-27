import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WEBSITE_DISPLAY, buildWhatsAppUrl } from '../data/tours';

export const Footer: React.FC = () => {
  return (
    <>
      {/* Footer */}
      <footer className="bg-navy text-light-on-primary border-t border-gold/40 pt-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="font-headline text-title-lg text-gold">PR WORLD HOLIDAYS</span>
            <p className="font-body text-body-md text-light-on-primary-container max-w-md">
              Every Journey Begins With A Story. Luxury domestic, international, pilgrimage,
              honeymoon, and group tour specialists.
            </p>
            <p className="font-mono text-mono-md text-gold-light">{WEBSITE_DISPLAY}</p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-title text-title-md text-gold-light mb-1">Tour Categories</h4>
            <a
              href="#domestic"
              className="font-body text-body-md text-light-on-primary-container hover:text-gold transition-colors"
            >
              Domestic Tours
            </a>
            <a
              href="#international"
              className="font-body text-body-md text-light-on-primary-container hover:text-gold transition-colors"
            >
              International Tours
            </a>
            <a
              href="#pilgrimage"
              className="font-body text-body-md text-light-on-primary-container hover:text-gold transition-colors"
            >
              Pilgrimage Tours
            </a>
            <a
              href="#honeymoon"
              className="font-body text-body-md text-light-on-primary-container hover:text-gold transition-colors"
            >
              Honeymoon Packages
            </a>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-title text-title-md text-gold-light mb-1">Quick Links</h4>
            <a
              href="#group-tours"
              className="font-body text-body-md text-light-on-primary-container hover:text-gold transition-colors"
            >
              Fixed Departures
            </a>
            <a
              href="#about"
              className="font-body text-body-md text-light-on-primary-container hover:text-gold transition-colors"
            >
              About Us
            </a>
            <a
              href="#enquiry"
              className="font-body text-body-md text-light-on-primary-container hover:text-gold transition-colors"
            >
              Custom Enquiry
            </a>
            <a
              href="#contact"
              className="font-body text-body-md text-light-on-primary-container hover:text-gold transition-colors"
            >
              Contact &amp; WhatsApp
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-light-primary-container flex flex-wrap items-center justify-between gap-4">
          <p className="font-label text-label-sm text-light-on-primary-container">
            © 2027 PR WORLD HOLIDAYS. All rights reserved.
          </p>
          <p className="font-label text-label-sm text-gold-light">
            Crafted for discerning Indian travelers
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Enquiry Button */}
      <a
        href={buildWhatsAppUrl(
          'Hello PR WORLD HOLIDAYS, I need help planning a trip.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with PR WORLD HOLIDAYS on WhatsApp"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-gold text-navy shadow-lg border border-navy hover:bg-light-secondary-container transition-transform duration-state-change hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span className="font-label text-label-lg hidden sm:inline whitespace-nowrap">
          WhatsApp Enquiry
        </span>
      </a>
    </>
  );
};
