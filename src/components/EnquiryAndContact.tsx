import React, { useEffect, useState } from 'react';
import {
  Phone,
  Send,
  MessageCircle,
  CheckCircle2,
  MapPin,
  Mail,
  Clock,
  Trash2,
} from 'lucide-react';
import {
  PHONE_DISPLAY_CALL,
  PHONE_DISPLAY_WHATSAPP,
  EMAIL_ADDRESS,
  WEBSITE_DISPLAY,
  buildWhatsAppUrl,
} from '../data/tours';

export interface SavedEnquiry {
  refId: string;
  name: string;
  phone: string;
  destination: string;
  travelDate: string;
  budget: string;
  createdAt: string;
}

export interface EnquiryPrefill {
  destination: string;
  notes?: string;
  timestamp: number;
}

interface EnquiryAndContactProps {
  prefill: EnquiryPrefill | null;
}

const STORAGE_KEY = 'prw_enquiries_v1';

export const EnquiryAndContact: React.FC<EnquiryAndContactProps> = ({ prefill }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [budget, setBudget] = useState('2 Travelers • Standard Luxury');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [latestEnquiry, setLatestEnquiry] = useState<SavedEnquiry | null>(null);
  const [history, setHistory] = useState<SavedEnquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!prefill) return;
    setDestination(prefill.destination);
    if (prefill.notes !== undefined) {
      setNotes(prefill.notes);
    }
    setLatestEnquiry(null);
    setFormError(null);
  }, [prefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanDest = destination.trim();

    if (cleanName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    const digitCount = cleanPhone.replace(/\D/g, '').length;
    if (digitCount < 8) {
      setFormError('Please enter a valid WhatsApp or phone number.');
      return;
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Please enter a valid email address or leave it blank.');
      return;
    }
    if (!cleanDest) {
      setFormError('Please specify a destination or tour package.');
      return;
    }

    setFormError(null);
    const refNumber = `PRW-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: SavedEnquiry = {
      refId: refNumber,
      name: cleanName,
      phone: cleanPhone,
      destination: cleanDest,
      travelDate: travelDate || 'Flexible',
      budget,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    const nextHistory = [record, ...history].slice(0, 5);
    setHistory(nextHistory);
    setLatestEnquiry(record);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
    } catch {
      // Ignore storage quota errors
    }
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const dynamicWhatsappMessage = [
    'Hello PR WORLD HOLIDAYS, I would like a custom itinerary & quote.',
    name.trim() ? `Name: ${name.trim()}` : '',
    phone.trim() ? `Phone: ${phone.trim()}` : '',
    destination.trim() ? `Destination: ${destination.trim()}` : '',
    travelDate ? `Travel Date: ${travelDate}` : '',
    budget ? `Category: ${budget}` : '',
    notes.trim() ? `Requests: ${notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <section
      id="enquiry"
      className="py-16 lg:py-20 bg-light-surface-container-low border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Customized Tour Enquiry Form */}
        <div className="lg:col-span-7 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 sm:p-8 shadow-sm">
          <p className="font-label text-label-sm text-gold-dark uppercase tracking-wider mb-1">
            Tailored For You
          </p>
          <h2 className="font-headline text-headline-md text-navy mb-2">
            Customized Tour Enquiry
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant mb-6">
            Share your preferred destination and travel dates—our specialists will send a bespoke
            itinerary &amp; quote within 2 hours.
          </p>

          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-primary">Full Name *</span>
              <input
                id="inq-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-gold focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-primary">
                WhatsApp / Phone *
              </span>
              <div className="relative flex items-center">
                <Phone
                  className="absolute left-3 w-4 h-4 text-light-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="inq-phone"
                  type="tel"
                  required
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 95525 38353"
                  className="w-full rounded border border-light-outline-variant bg-light-surface pl-10 pr-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-gold focus:outline-none"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-primary">Email Address</span>
              <input
                id="inq-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-gold focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-primary">
                Destination / Package *
              </span>
              <input
                id="inq-destination"
                type="text"
                required
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Kerala, Dubai, Kashi Yatra"
                className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-gold focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-primary">
                Travel Date / Month
              </span>
              <input
                id="inq-date"
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-gold focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-primary">
                Travelers &amp; Budget
              </span>
              <select
                id="inq-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-gold focus:outline-none"
              >
                <option value="2 Travelers • Standard Luxury">2 Travelers • Standard Luxury</option>
                <option value="Family (4+) • Premium 4-Star">Family (4+) • Premium 4-Star</option>
                <option value="Honeymoon • Ultra Luxury 5-Star">
                  Honeymoon • Ultra Luxury 5-Star
                </option>
                <option value="Group / Corporate Departure">Group / Corporate Departure</option>
              </select>
            </label>

            <label className="sm:col-span-2 flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-primary">
                Special Requests (Optional)
              </span>
              <textarea
                id="inq-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Hotel category, departure city, vegetarian meals, or senior assistance..."
                className="w-full rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-gold focus:outline-none"
              />
            </label>

            {formError && (
              <p
                role="alert"
                className="sm:col-span-2 font-body text-body-md text-light-error bg-light-error/5 border border-light-error/30 rounded px-3.5 py-2"
              >
                {formError}
              </p>
            )}

            <div className="sm:col-span-2 flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
              >
                <span>Request Custom Itinerary</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl(dynamicWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-gold-light text-gold-dark border border-gold font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send via WhatsApp</span>
              </a>
            </div>
          </form>

          {/* Confirmation Banner */}
          {latestEnquiry && (
            <div
              role="status"
              className="mt-6 p-4 rounded-md bg-gold-light border border-gold text-navy flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-title text-title-md text-navy">
                  Thank you! Your enquiry has been received ({latestEnquiry.refId}).
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Thank you, {latestEnquiry.name}. Our concierge will reach out on{' '}
                  {latestEnquiry.phone} with a custom quote for {latestEnquiry.destination}.
                </p>
              </div>
            </div>
          )}

          {/* Recent Saved Enquiries */}
          {history.length > 0 && (
            <div className="mt-6 pt-6 border-t border-light-outline-variant">
              <div className="flex items-center justify-between mb-3">
                <p className="font-title text-title-md text-navy inline-flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gold-dark" aria-hidden="true" />
                  <span>Your Recent Enquiries</span>
                </p>
                <button
                  type="button"
                  onClick={clearHistory}
                  className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-error transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              </div>
              <div className="space-y-2">
                {history.map((item) => (
                  <div
                    key={item.refId}
                    className="flex flex-wrap items-center justify-between gap-2 py-2 border-b border-light-surface-container last:border-b-0 font-body text-body-md"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-mono-md text-gold-dark mr-2 tabular-nums">
                        {item.refId}
                      </span>
                      <span className="text-navy font-title">{item.destination}</span>
                    </div>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      {item.createdAt} · {item.travelDate}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Contact Us Card */}
        <div
          id="contact"
          className="lg:col-span-5 rounded-lg bg-navy text-light-on-primary p-6 sm:p-8 flex flex-col justify-between gap-6 border border-gold lg:sticky lg:top-28"
        >
          <div className="flex flex-col gap-5">
            <div>
              <p className="font-label text-label-sm text-gold uppercase tracking-wider mb-1">
                Contact Us
              </p>
              <h2 className="font-headline text-headline-md text-light-on-primary">
                Speak With Our Travel Concierge
              </h2>
              <p className="font-body text-body-md text-light-on-primary-container mt-2">
                Instant quotes, flight &amp; visa guidance, and custom itineraries on call or
                WhatsApp.
              </p>
            </div>

            <div className="flex flex-col gap-4 pt-2">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-title text-title-md text-light-on-primary">Head Office</p>
                  <p className="font-body text-body-md text-light-on-primary-container">
                    Suite 402, Prestige Business Hub, MG Road, Mumbai — 400001, India
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-title text-title-md text-light-on-primary">
                    Call &amp; WhatsApp
                  </p>
                  <p className="font-mono text-mono-md text-light-on-primary-container tabular-nums">
                    WhatsApp: {PHONE_DISPLAY_WHATSAPP}
                  </p>
                  <p className="font-mono text-mono-md text-light-on-primary-container tabular-nums">
                    Call:{' '}
                    <a href="tel:+917757938353" className="hover:text-gold transition-colors">
                      {PHONE_DISPLAY_CALL}
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-title text-title-md text-light-on-primary">Email &amp; Web</p>
                  <p className="font-body text-body-md text-light-on-primary-container">
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="hover:text-gold transition-colors"
                    >
                      {EMAIL_ADDRESS}
                    </a>{' '}
                    • {WEBSITE_DISPLAY}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(
              'Hello PR WORLD HOLIDAYS, I would like to enquire about a tour package.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-gold text-navy font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change whitespace-nowrap"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>Chat on WhatsApp Now</span>
          </a>
        </div>
      </div>
    </section>
  );
};
