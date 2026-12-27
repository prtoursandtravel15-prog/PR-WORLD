import React, { useState } from 'react';
import {
  Umbrella,
  Waves,
  Castle,
  Mountain,
  ArrowRight,
  Heart,
  Star,
  Bookmark,
  Calendar,
} from 'lucide-react';
import {
  DOMESTIC_TOURS,
  INTERNATIONAL_TOURS,
  PILGRIMAGE_TOURS,
  GROUP_TOURS,
  PILGRIMAGE_IMAGE,
  HONEYMOON_IMAGE,
  TourPackage,
  DomesticRegion,
  IconKey,
} from '../data/tours';
import { SafeImage } from './SafeImage';

interface TourSectionsProps {
  onEnquirePackage: (packageLabel: string) => void;
  onViewItinerary: (tour: TourPackage) => void;
  savedIds: string[];
  onToggleSave: (tourId: string) => void;
}

function renderIcon(icon?: IconKey) {
  switch (icon) {
    case 'beach':
      return <Umbrella className="w-7 h-7 text-gold-dark" aria-hidden="true" />;
    case 'diving':
      return <Waves className="w-7 h-7 text-gold-dark" aria-hidden="true" />;
    case 'fort':
      return <Castle className="w-7 h-7 text-gold-dark" aria-hidden="true" />;
    case 'landscape':
      return <Mountain className="w-7 h-7 text-gold-dark" aria-hidden="true" />;
    default:
      return null;
  }
}

export const TourSections: React.FC<TourSectionsProps> = ({
  onEnquirePackage,
  onViewItinerary,
  savedIds,
  onToggleSave,
}) => {
  const [domFilter, setDomFilter] = useState<'all' | DomesticRegion>('all');

  const filteredDomestic = DOMESTIC_TOURS.filter(
    (tour) => domFilter === 'all' || tour.region === domFilter
  );

  const featuredDomestic = filteredDomestic.filter((t) => t.featured);
  const secondaryDomestic = filteredDomestic.filter((t) => !t.featured);

  const featuredInternational = INTERNATIONAL_TOURS.filter((t) => t.featured);
  const secondaryInternational = INTERNATIONAL_TOURS.filter((t) => !t.featured);

  const isSaved = (id: string) => savedIds.includes(id);

  return (
    <>
      {/* Domestic Tour Packages */}
      <section id="domestic" className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-label text-label-sm text-gold-dark uppercase tracking-wider mb-2">
              Incredible India
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-navy text-balance">
              Domestic Tour Packages
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-2 text-pretty">
              Handpicked luxury stays and private chauffeur-driven itineraries across Kerala,
              Kashmir, Rajasthan, Goa, Andaman, North East, Mysore, and Ooty.
            </p>
          </div>

          {/* Region Filter Tabs */}
          <div role="tablist" aria-label="Domestic regions" className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'All (8)' },
                { id: 'south', label: 'South & Islands' },
                { id: 'north', label: 'North & East' },
              ] as const
            ).map((tab) => {
              const active = domFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDomFilter(tab.id)}
                  className={`px-4 py-2 rounded-full font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Domestic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {featuredDomestic.map((tour) => (
            <article
              key={tour.id}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                  <button
                    type="button"
                    onClick={() => onViewItinerary(tour)}
                    aria-label={`View itinerary for ${tour.title}`}
                    className="w-full h-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <SafeImage
                      src={tour.image || ''}
                      alt={tour.imageAlt || tour.title}
                      fallbackLabel={tour.title}
                      className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleSave(tour.id)}
                    aria-label={isSaved(tour.id) ? `Remove ${tour.title} from saved trips` : `Save ${tour.title}`}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-light-surface-container-lowest/90 text-navy flex items-center justify-center shadow-sm hover:bg-gold-light transition-colors duration-state-change"
                  >
                    <Bookmark
                      className={`w-4 h-4 ${isSaved(tour.id) ? 'fill-gold text-gold-dark' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
                <div className="p-5 flex flex-col gap-2">
                  <span className="font-mono text-mono-md text-gold-dark tabular-nums">
                    {tour.duration} • {tour.price}
                  </span>
                  <h3 className="font-title text-title-lg text-navy">
                    <button
                      type="button"
                      onClick={() => onViewItinerary(tour)}
                      className="text-left hover:text-gold-dark transition-colors duration-state-change"
                    >
                      {tour.title}
                    </button>
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {tour.summary}
                  </p>
                </div>
              </div>
              <footer className="px-5 pb-5 pt-3 border-t border-light-outline-variant flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onEnquirePackage(tour.enquiryLabel)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
                >
                  <span>Enquire Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => onViewItinerary(tour)}
                  className="px-3 py-2.5 rounded border border-light-outline-variant text-navy font-label text-label-sm hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap"
                >
                  Details
                </button>
              </footer>
            </article>
          ))}

          {secondaryDomestic.map((tour) => (
            <article
              key={tour.id}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  {renderIcon(tour.icon)}
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-mono-md text-gold-dark tabular-nums whitespace-nowrap">
                      {tour.duration} • {tour.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleSave(tour.id)}
                      aria-label={isSaved(tour.id) ? `Remove ${tour.title} from saved trips` : `Save ${tour.title}`}
                      className="text-light-on-surface-variant hover:text-gold-dark transition-colors"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved(tour.id) ? 'fill-gold text-gold-dark' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
                <h3 className="font-title text-title-lg text-navy">
                  <button
                    type="button"
                    onClick={() => onViewItinerary(tour)}
                    className="text-left hover:text-gold-dark transition-colors duration-state-change"
                  >
                    {tour.title}
                  </button>
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {tour.summary}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onEnquirePackage(tour.enquiryLabel)}
                  className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap"
                >
                  Enquire Now
                </button>
                <button
                  type="button"
                  onClick={() => onViewItinerary(tour)}
                  className="px-3 py-2.5 rounded border border-light-outline-variant text-navy font-label text-label-sm hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap"
                >
                  Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* International Tour Packages */}
      <section
        id="international"
        className="py-16 lg:py-20 bg-light-surface-container-low border-y border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="font-label text-label-sm text-gold-dark uppercase tracking-wider mb-2">
              Global Escapes
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-navy text-balance">
              International Tour Packages
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-2 text-pretty">
              Seamless visa assistance, 5-star stays, and private airport transfers across Dubai,
              Bali, Maldives, Thailand, Singapore, Vietnam, Mauritius, and Nepal.
            </p>
          </div>

          {/* Top 3 Visual International Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 items-stretch">
            {featuredInternational.map((tour) => (
              <article
                key={tour.id}
                className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                    <button
                      type="button"
                      onClick={() => onViewItinerary(tour)}
                      aria-label={`View itinerary for ${tour.title}`}
                      className="w-full h-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <SafeImage
                        src={tour.image || ''}
                        alt={tour.imageAlt || tour.title}
                        fallbackLabel={tour.title}
                        className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleSave(tour.id)}
                      aria-label={isSaved(tour.id) ? `Remove ${tour.title} from saved trips` : `Save ${tour.title}`}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-light-surface-container-lowest/90 text-navy flex items-center justify-center shadow-sm hover:bg-gold-light transition-colors duration-state-change"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved(tour.id) ? 'fill-gold text-gold-dark' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <span className="font-mono text-mono-md text-gold-dark tabular-nums">
                      {tour.duration} • {tour.price}
                    </span>
                    <h3 className="font-title text-title-lg text-navy">
                      <button
                        type="button"
                        onClick={() => onViewItinerary(tour)}
                        className="text-left hover:text-gold-dark transition-colors duration-state-change"
                      >
                        {tour.title}
                      </button>
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {tour.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-light-outline-variant flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEnquirePackage(tour.enquiryLabel)}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
                  >
                    Enquire Now
                  </button>
                  <button
                    type="button"
                    onClick={() => onViewItinerary(tour)}
                    className="px-3.5 py-2.5 rounded border border-light-outline-variant text-navy font-label text-label-sm hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap"
                  >
                    Itinerary
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Remaining 5 International Destinations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {secondaryInternational.map((tour) => (
              <article
                key={tour.id}
                className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-md text-gold-dark tabular-nums">
                      {tour.duration} • {tour.price}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-navy mt-1">
                    <button
                      type="button"
                      onClick={() => onViewItinerary(tour)}
                      className="text-left hover:text-gold-dark transition-colors"
                    >
                      {tour.title}
                    </button>
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                    {tour.summary}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onEnquirePackage(tour.enquiryLabel)}
                    className="text-left font-label text-label-lg text-navy hover:text-gold-dark inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onViewItinerary(tour)}
                    className="font-label text-label-sm text-light-on-surface-variant hover:text-navy whitespace-nowrap"
                  >
                    View Plan
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sacred Pilgrimage Tours */}
      <section id="pilgrimage" className="py-16 lg:py-20 bg-navy text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <p className="font-label text-label-sm text-gold uppercase tracking-wider">
                Sacred Yatra Circuits
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
                Divine Pilgrimage Tours
              </h2>
              <p className="font-body text-body-md text-light-on-primary-container text-pretty">
                Thoughtfully paced spiritual journeys designed with senior-friendly comfort,
                assisted darshan, pure sattvic vegetarian dining, and clean 4-star accommodations.
              </p>
              <div className="rounded-md overflow-hidden border border-gold bg-light-primary-container">
                <SafeImage
                  src={PILGRIMAGE_IMAGE}
                  alt="Evening Ganga Aarti lamps on the historic ghats of Kashi Varanasi"
                  fallbackLabel="Kashi Ganga Aarti"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              {PILGRIMAGE_TOURS.map((tour) => (
                <article
                  key={tour.id}
                  className="rounded-md bg-light-primary-container border border-gold/40 p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <h3 className="font-title text-title-lg text-gold-light">{tour.title}</h3>
                    <p className="font-body text-body-md text-light-on-primary-container mt-1">
                      {tour.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onEnquirePackage(tour.enquiryLabel)}
                      className="self-start font-label text-label-lg text-gold hover:underline inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>Enquire for Yatra</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onViewItinerary(tour)}
                      className="font-label text-label-sm text-light-on-primary-container hover:text-gold-light whitespace-nowrap"
                    >
                      View Circuit
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Honeymoon Packages Banner */}
      <section id="honeymoon" className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-xl overflow-hidden bg-navy text-light-on-primary border border-gold">
          <SafeImage
            src={HONEYMOON_IMAGE}
            alt="Romantic candlelit private beach dinner at twilight"
            fallbackLabel="Signature Honeymoon"
            className="w-full h-96 lg:h-[420px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/20 flex items-center">
            <div className="p-8 sm:p-12 max-w-xl min-w-0 flex flex-col gap-4">
              <span className="font-label text-label-sm text-gold uppercase tracking-wider">
                Bespoke Romance
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
                Signature Honeymoon Packages
              </h2>
              <p className="font-body text-body-md text-light-on-primary-container text-pretty">
                Celebrate your new beginning with private pool villas in Bali, overwater suites in
                the Maldives, or cozy shikara evenings in Kashmir—complete with candlelit dinners
                and floral suite decor.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onEnquirePackage('Signature Honeymoon Package')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-gold text-navy font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change whitespace-nowrap"
                >
                  <span>Plan Your Honeymoon</span>
                  <Heart className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Group Tours & Fixed Departures */}
      <section
        id="group-tours"
        className="py-16 lg:py-20 bg-light-surface-container-low border-y border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="font-label text-label-sm text-gold-dark uppercase tracking-wider mb-2">
              Escorted Departures
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-navy text-balance">
              Group Tours &amp; Fixed Departures
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-2">
              Travel with friendly Indian tour managers, guaranteed hotel confirmations, and
              all-inclusive sightseeing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {GROUP_TOURS.map((tour) => (
              <article
                key={tour.id}
                className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-2">
                  <span className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-light text-gold-dark font-mono text-mono-md tabular-nums">
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {tour.departureDate} • {tour.seatsStatus}
                    </span>
                  </span>
                  <h3 className="font-title text-title-lg text-navy">
                    <button
                      type="button"
                      onClick={() => onViewItinerary(tour)}
                      className="text-left hover:text-gold-dark transition-colors"
                    >
                      {tour.title}
                    </button>
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {tour.summary}
                  </p>
                </div>
                <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-title-md text-navy tabular-nums">
                    {tour.price}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onViewItinerary(tour)}
                      className="px-3 py-2 rounded border border-light-outline-variant text-navy font-label text-label-sm hover:bg-light-surface-container-low whitespace-nowrap"
                    >
                      Plan
                    </button>
                    <button
                      type="button"
                      onClick={() => onEnquirePackage(tour.enquiryLabel)}
                      className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
                    >
                      Reserve Seat
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Us & Customer Testimonials */}
      <section id="about" className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* About Us */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <p className="font-label text-label-sm text-gold-dark uppercase tracking-wider">
              About Us
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-navy text-balance">
              PR WORLD HOLIDAYS
            </h2>
            <p className="font-body text-body-lg text-light-on-surface text-pretty">
              At <strong className="font-title text-navy">PR WORLD HOLIDAYS</strong>, we believe{' '}
              <em>Every Journey Begins With A Story</em>. Founded on warm Indian hospitality and
              meticulous global logistics, we design holidays where every flight, hotel, transfer,
              and local experience feels effortless.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Whether it is a multi-generational family yatra to Kashi, a honeymoon in the Maldives,
              or a corporate group retreat in Dubai, our specialists stand by you from the first
              enquiry until you return home.
            </p>
          </div>

          {/* Customer Testimonials */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="font-headline text-headline-md text-navy">
              Stories From Our Travelers
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-sm flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-1 text-gold" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-gold text-gold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    &ldquo;PR WORLD HOLIDAYS planned our parents&rsquo; Kashi &amp; Rameswaram
                    pilgrimage with such care. VIP darshan and clean hotels made it completely
                    stress-free.&rdquo;
                  </p>
                </div>
                <div>
                  <p className="font-title text-title-md text-navy">Rajesh &amp; Meera Kulkarni</p>
                  <p className="font-label text-label-sm text-gold-dark">Pune • Pilgrimage Yatra</p>
                </div>
              </article>

              <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-sm flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-1 text-gold" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-gold text-gold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    &ldquo;Our Maldives honeymoon was straight out of a dream! Every seaplane
                    transfer and water villa upgrade was handled seamlessly on WhatsApp.&rdquo;
                  </p>
                </div>
                <div>
                  <p className="font-title text-title-md text-navy">Siddharth &amp; Ananya Nair</p>
                  <p className="font-label text-label-sm text-gold-dark">
                    Bengaluru • Maldives Honeymoon
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
