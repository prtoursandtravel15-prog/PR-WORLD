import React, { useEffect } from 'react';
import {
  X,
  Calendar,
  Building2,
  Check,
  Minus,
  MessageCircle,
  Bookmark,
  ArrowRight,
} from 'lucide-react';
import { TourPackage, buildWhatsAppUrl } from '../data/tours';
import { SafeImage } from './SafeImage';

interface ItineraryModalProps {
  tour: TourPackage | null;
  isSaved: boolean;
  onClose: () => void;
  onEnquire: (packageLabel: string) => void;
  onToggleSave: (tourId: string) => void;
}

export const ItineraryModal: React.FC<ItineraryModalProps> = ({
  tour,
  isSaved,
  onClose,
  onEnquire,
  onToggleSave,
}) => {
  useEffect(() => {
    if (!tour) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [tour, onClose]);

  if (!tour) return null;

  const waUrl = buildWhatsAppUrl(
    `Hello PR WORLD HOLIDAYS, I am interested in the ${tour.title} (${tour.duration}, ${tour.price}). Please share the full itinerary and pricing.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/70 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="itinerary-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-navy text-light-on-primary shrink-0">
          {tour.image ? (
            <div className="relative h-48 sm:h-56 overflow-hidden">
              <SafeImage
                src={tour.image}
                alt={tour.imageAlt || tour.title}
                fallbackLabel={tour.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-transparent" />
              <div className="absolute bottom-4 left-6 right-14">
                <p className="font-mono text-mono-md text-gold-light tabular-nums">
                  {tour.duration} • {tour.price}
                </p>
                <h2
                  id="itinerary-modal-title"
                  className="font-headline text-headline-md text-light-on-primary"
                >
                  {tour.title}
                </h2>
              </div>
            </div>
          ) : (
            <div className="p-6 pr-16 border-b border-gold/40">
              <p className="font-mono text-mono-md text-gold-light tabular-nums">
                {tour.duration} • {tour.price}
              </p>
              <h2
                id="itinerary-modal-title"
                className="font-headline text-headline-md text-light-on-primary mt-1"
              >
                {tour.title}
              </h2>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close itinerary details"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-navy/85 text-light-on-primary border border-gold/60 flex items-center justify-center hover:bg-light-primary-container transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          <p className="font-body text-body-md text-light-on-surface-variant">{tour.summary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-light-outline-variant">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  Best Time to Visit
                </p>
                <p className="font-title text-title-md text-navy">{tour.bestSeason}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Building2 className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  Stay Category
                </p>
                <p className="font-title text-title-md text-navy">{tour.hotelTier}</p>
              </div>
            </div>
          </div>

          {/* Day-by-Day Plan */}
          <div>
            <h3 className="font-title text-title-lg text-navy mb-4">Day-by-Day Highlights</h3>
            <ol className="space-y-4">
              {tour.itinerary.map((item) => (
                <li
                  key={item.day}
                  className="flex items-start gap-4 pb-4 border-b border-light-surface-container last:border-b-0 last:pb-0"
                >
                  <span className="shrink-0 w-14 py-1 text-center rounded bg-gold-light text-gold-dark font-mono text-mono-md tabular-nums">
                    Day {item.day}
                  </span>
                  <div>
                    <p className="font-title text-title-md text-navy">{item.title}</p>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Inclusions & Exclusions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <h4 className="font-title text-title-md text-navy mb-2">Package Inclusions</h4>
              <ul className="space-y-2">
                {tour.inclusions.map((inc) => (
                  <li
                    key={inc}
                    className="flex items-start gap-2 font-body text-body-md text-light-on-surface-variant"
                  >
                    <Check className="w-4 h-4 text-whatsapp shrink-0 mt-1" aria-hidden="true" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-title text-title-md text-navy mb-2">Exclusions</h4>
              <ul className="space-y-2">
                {tour.exclusions.map((exc) => (
                  <li
                    key={exc}
                    className="flex items-start gap-2 font-body text-body-md text-light-on-surface-variant"
                  >
                    <Minus className="w-4 h-4 text-light-outline shrink-0 mt-1" aria-hidden="true" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Modal Footer */}
        <div className="p-4 sm:px-6 bg-light-surface-container-low border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onToggleSave(tour.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-navy font-label text-label-lg hover:bg-light-surface-container transition-colors whitespace-nowrap"
          >
            <Bookmark
              className={`w-4 h-4 ${isSaved ? 'fill-gold text-gold-dark' : ''}`}
              aria-hidden="true"
            />
            <span>{isSaved ? 'Saved' : 'Save Trip'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-gold-light text-gold-dark border border-gold font-label text-label-lg hover:bg-light-secondary-container transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnquire(tour.enquiryLabel);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
