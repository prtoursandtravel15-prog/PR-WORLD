import React, { useState } from 'react';
import {
  BadgeCheck,
  ArrowRight,
  MessageCircle,
  Search,
  Award,
  Users,
  Headphones,
  ShieldCheck,
} from 'lucide-react';
import { HERO_IMAGE, buildWhatsAppUrl } from '../data/tours';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onQuickSearch: (payload: { destination: string; month: string; travelers: string }) => void;
}

const DESTINATION_OPTIONS = [
  { value: 'Kerala Backwaters (5N/6D)', label: 'Kerala — Backwaters & Hills' },
  { value: 'Kashmir Paradise (6N/7D)', label: 'Kashmir — Srinagar & Gulmarg' },
  { value: 'Royal Rajasthan (6N/7D)', label: 'Rajasthan — Royal Palaces' },
  { value: 'Dubai & Abu Dhabi Royale (5N/6D)', label: 'Dubai — Marina & Desert' },
  { value: 'Maldives Overwater Luxury (4N/5D)', label: 'Maldives — Overwater Villas' },
  { value: 'Bali Island Sanctuary (6N/7D)', label: 'Bali — Ubud & Seminyak' },
  { value: 'Kashi & 12 Jyotirlinga Yatra', label: 'Pilgrimage — Kashi / Jyotirlinga' },
];

const TRUST_ITEMS = [
  {
    icon: Award,
    title: '15+ Years',
    subtitle: 'Indian Travel Expertise',
    tabular: true,
  },
  {
    icon: Users,
    title: '12,500+ Guests',
    subtitle: 'Curated Happy Journeys',
    tabular: true,
  },
  {
    icon: Headphones,
    title: '24/7 Concierge',
    subtitle: 'Dedicated Trip Manager',
    tabular: false,
  },
  {
    icon: ShieldCheck,
    title: '100% Tailored',
    subtitle: 'Transparent Pricing',
    tabular: false,
  },
];

export const Hero: React.FC<HeroProps> = ({ onQuickSearch }) => {
  const [destination, setDestination] = useState(DESTINATION_OPTIONS[0].value);
  const [month, setMonth] = useState('2027-02');
  const [travelers, setTravelers] = useState('2 Adults (Couple)');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch({ destination, month, travelers });
  };

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="relative bg-navy text-light-on-primary overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={HERO_IMAGE}
            alt="Luxury resort infinity pool overlooking turquoise ocean at golden hour"
            className="w-full h-full object-cover object-center"
            fallbackLabel="PR WORLD HOLIDAYS"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/35" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-primary-container/95 border border-gold">
              <BadgeCheck className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm text-gold-light uppercase tracking-wider">
                Every Journey Begins With A Story
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Handcrafted Luxury &amp; Sacred Journeys Across the Globe
            </h1>

            <p className="font-body text-body-lg text-light-on-primary-container max-w-prose text-pretty">
              From private Kerala houseboats and royal Rajasthan palaces to Maldives overwater villas
              and revered Kashi yatras—PR WORLD HOLIDAYS crafts seamless, unforgettable travel experiences.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-gold text-navy font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change whitespace-nowrap"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello PR WORLD HOLIDAYS, please share holiday packages.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border border-gold text-light-on-primary bg-navy/75 font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Trip Finder Bar */}
          <form
            onSubmit={handleSubmit}
            className="mt-12 p-6 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
          >
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-navy">
                Where would you like to go?
              </span>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-navy focus:ring-2 focus:ring-gold focus:outline-none"
              >
                {DESTINATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-navy">
                Preferred Travel Month
              </span>
              <input
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-navy focus:ring-2 focus:ring-gold focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-navy">Travelers</span>
              <select
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
                className="w-full rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-navy focus:ring-2 focus:ring-gold focus:outline-none"
              >
                <option value="2 Adults (Couple)">2 Adults (Couple)</option>
                <option value="4 Adults (Family)">4 Adults (Family)</option>
                <option value="6+ Group">6+ Group Tour</option>
                <option value="Senior Citizens">Senior Citizens</option>
              </select>
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>Check Availability</span>
            </button>
          </form>
        </div>
      </section>

      {/* Trust Credentials Strip */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_ITEMS.map(({ icon: Icon, title, subtitle, tabular }) => (
            <div key={title} className="flex items-center gap-3">
              <Icon className="w-7 h-7 text-gold-dark shrink-0" aria-hidden="true" />
              <div>
                <p
                  className={`font-title text-title-md text-navy ${
                    tabular ? 'tabular-nums' : ''
                  }`}
                >
                  {title}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
