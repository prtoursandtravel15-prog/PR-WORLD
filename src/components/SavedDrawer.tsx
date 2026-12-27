import React, { useEffect } from 'react';
import { X, Trash2, MessageCircle, ArrowRight } from 'lucide-react';
import { TourPackage, buildWhatsAppUrl } from '../data/tours';

interface SavedDrawerProps {
  open: boolean;
  tours: TourPackage[];
  onClose: () => void;
  onRemove: (tourId: string) => void;
  onViewItinerary: (tour: TourPackage) => void;
  onEnquireAll: (names: string) => void;
}

export const SavedDrawer: React.FC<SavedDrawerProps> = ({
  open,
  tours,
  onClose,
  onRemove,
  onViewItinerary,
  onEnquireAll,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const combinedNames = tours.map((t) => t.title).join(', ');
  const waUrl = buildWhatsAppUrl(
    `Hello PR WORLD HOLIDAYS, I saved these packages and would like a quote: ${combinedNames}.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-navy/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Saved trip packages"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-light-surface-container-lowest h-full shadow-2xl border-l border-light-outline-variant flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 bg-navy text-light-on-primary flex items-center justify-between">
          <div>
            <h2 className="font-headline text-title-lg text-gold-light">Saved Shortlist</h2>
            <p className="font-body text-label-sm text-light-on-primary-container tabular-nums">
              {tours.length} {tours.length === 1 ? 'package' : 'packages'} shortlisted
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved shortlist"
            className="w-9 h-9 rounded-full bg-light-primary-container flex items-center justify-center hover:bg-navy border border-gold/40"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {tours.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant text-center py-12">
              No packages saved yet. Tap the bookmark icon on any tour to compare options here.
            </p>
          ) : (
            tours.map((tour) => (
              <div
                key={tour.id}
                className="p-4 rounded-md border border-light-outline-variant bg-light-surface flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-mono text-mono-md text-gold-dark tabular-nums">
                    {tour.duration} • {tour.price}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewItinerary(tour);
                    }}
                    className="font-title text-title-md text-navy text-left hover:text-gold-dark transition-colors block mt-0.5"
                  >
                    {tour.title}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(tour.id)}
                  aria-label={`Remove ${tour.title}`}
                  className="p-1.5 text-light-on-surface-variant hover:text-light-error transition-colors shrink-0"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>

        {tours.length > 0 && (
          <div className="p-5 border-t border-light-outline-variant bg-light-surface-container-low space-y-2.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnquireAll(combinedNames);
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
            >
              <span>Request Quote for All</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-gold-light text-gold-dark border border-gold font-label text-label-lg hover:bg-light-secondary-container transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Share Shortlist on WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
