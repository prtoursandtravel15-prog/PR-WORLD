/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TourSections } from './components/TourSections';
import { EnquiryAndContact, EnquiryPrefill } from './components/EnquiryAndContact';
import { Footer } from './components/Footer';
import { ItineraryModal } from './components/ItineraryModal';
import { SavedDrawer } from './components/SavedDrawer';
import {
  DOMESTIC_TOURS,
  INTERNATIONAL_TOURS,
  PILGRIMAGE_TOURS,
  GROUP_TOURS,
  TourPackage,
} from './data/tours';

const SAVED_STORAGE_KEY = 'prw_saved_tours_v1';

const ALL_TOURS: TourPackage[] = [
  ...DOMESTIC_TOURS,
  ...INTERNATIONAL_TOURS,
  ...PILGRIMAGE_TOURS,
  ...GROUP_TOURS,
];

export default function App() {
  const [activeTour, setActiveTour] = useState<TourPackage | null>(null);
  const [savedOpen, setSavedOpen] = useState(false);
  const [prefill, setPrefill] = useState<EnquiryPrefill | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const savedTours = useMemo(
    () => ALL_TOURS.filter((tour) => savedIds.includes(tour.id)),
    [savedIds]
  );

  const toggleSave = (tourId: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(tourId)
        ? prev.filter((id) => id !== tourId)
        : [...prev, tourId];
      try {
        localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const scrollToEnquiry = (destination: string, notes?: string) => {
    setPrefill({ destination, notes, timestamp: Date.now() });
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuickSearch = ({
    destination,
    month,
    travelers,
  }: {
    destination: string;
    month: string;
    travelers: string;
  }) => {
    const noteParts = [`Preferred group: ${travelers}`];
    if (month) noteParts.push(`Preferred month: ${month}`);
    scrollToEnquiry(destination, noteParts.join(' • '));
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header savedCount={savedIds.length} onOpenSaved={() => setSavedOpen(true)} />

      <main className="flex-1">
        <Hero onQuickSearch={handleQuickSearch} />

        <TourSections
          onEnquirePackage={(label) => scrollToEnquiry(label)}
          onViewItinerary={(tour) => setActiveTour(tour)}
          savedIds={savedIds}
          onToggleSave={toggleSave}
        />

        <EnquiryAndContact prefill={prefill} />
      </main>

      <Footer />

      <ItineraryModal
        tour={activeTour}
        isSaved={activeTour ? savedIds.includes(activeTour.id) : false}
        onClose={() => setActiveTour(null)}
        onEnquire={(label) => scrollToEnquiry(label)}
        onToggleSave={toggleSave}
      />

      <SavedDrawer
        open={savedOpen}
        tours={savedTours}
        onClose={() => setSavedOpen(false)}
        onRemove={toggleSave}
        onViewItinerary={(tour) => setActiveTour(tour)}
        onEnquireAll={(names) =>
          scrollToEnquiry(names, 'Please share a combined comparison quote for my shortlisted trips.')
        }
      />
    </div>
  );
}
