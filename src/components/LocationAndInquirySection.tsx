import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageCircle } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { SITE } from '../data/siteContent';
import {
  buildWhatsAppPrefillUrl,
  type QuoteFormErrors,
  type QuoteFormValues,
  validateQuoteForm,
} from '../utils/scrollStory';

const INITIAL_FORM: QuoteFormValues = {
  fullName: '',
  email: '',
  from: '',
  to: '',
  departureDate: '',
  passengers: '',
  notes: '',
};

export function LocationAndInquirySection() {
  const [values, setValues] = useState<QuoteFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof QuoteFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateQuoteForm(values);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  const whatsappPrefill = submitted ? buildWhatsAppPrefillUrl(values) : SITE.whatsappBase;

  return (
    <section
      id="location"
      aria-labelledby="inquiry-heading"
      className="scroll-mt-16 [color-scheme:light] bg-[#fbf3e3] text-[#021d12] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 items-start">
          {/* Left column: Google Maps Directions & Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#a3822b]">
              Private enquiries &amp; location
            </p>
            <h2
              id="inquiry-heading"
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#021d12] text-balance"
            >
              Begin the journey
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3a5042]">
              Share where you would like to go to prepare your charter request, or open Google Maps directions to the Elite Jet LLC office in Boynton Beach.
            </p>

            {/* Architectural location card with direct Google Maps directions */}
            <div className="mt-8 overflow-hidden rounded-lg border border-[#e6dac0] bg-[#05261a] text-[#fbf3e3]">
              {/* Subtle geometric aviation grid visual */}
              <div className="relative h-36 overflow-hidden bg-gradient-to-br from-[#0b3321] via-[#05261a] to-[#021d12] p-6">
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full opacity-20"
                  viewBox="0 0 400 160"
                  fill="none"
                >
                  <path d="M0 40H400M0 80H400M0 120H400M80 0V160M160 0V160M240 0V160M320 0V160" stroke="#e6cd8a" strokeWidth="0.6" />
                  <path d="M35 128Q155 24 318 76" stroke="#e6cd8a" strokeWidth="1.4" strokeDasharray="4 4" />
                  <circle cx="318" cy="76" r="5" fill="#e6cd8a" />
                  <circle cx="318" cy="76" r="14" stroke="#e6cd8a" strokeOpacity="0.45" strokeWidth="1" />
                </svg>
                <div className="relative flex h-full flex-col justify-between">
                  <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#e6cd8a]">
                    Boynton Beach · Florida
                  </span>
                  <div className="flex items-end justify-between gap-4">
                    <p className="font-display text-lg text-[#fbf3e3]">
                      {SITE.legalEntity}
                    </p>
                    <MapPin className="h-5 w-5 text-[#e6cd8a] shrink-0" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <address className="not-italic text-sm leading-relaxed text-[#fbf3e3]/90">
                  {SITE.address}
                </address>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={SITE.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="google-maps-directions-link"
                    className="inline-flex items-center gap-2 rounded-md bg-[#e6cd8a] px-4 py-2.5 text-xs font-semibold text-[#021d12] hover:bg-[#f0dba1] transition-colors whitespace-nowrap"
                  >
                    Open Google Maps directions
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Quiet direct links */}
            <div className="mt-7 flex flex-col gap-3 text-sm text-[#3a5042]">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2.5 hover:text-[#021d12] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#a3822b]" aria-hidden="true" />
                <span>{SITE.email}</span>
              </a>
              <a
                href={SITE.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[#021d12] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#a3822b]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[#021d12] transition-colors"
              >
                <ArrowUpRight className="h-4 w-4 text-[#a3822b]" aria-hidden="true" />
                <span>Instagram: {SITE.instagramHandle}</span>
              </a>
              <a
                href={SITE.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[#021d12] transition-colors"
              >
                <ArrowUpRight className="h-4 w-4 text-[#a3822b]" aria-hidden="true" />
                <span>Official site: elitejetllc.com</span>
              </a>
            </div>
          </div>

          {/* Right column: Validated Quote Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#e6dac0] bg-white p-6 sm:p-10">
              {submitted ? (
                <div className="panel-reveal" role="status" aria-live="polite" data-testid="quote-confirmation">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-[#0b3321] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-2xl font-medium text-[#021d12]">
                        Your itinerary summary is ready
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#3a5042]">
                        Prepared for <strong>{values.fullName}</strong> ({values.from} to {values.to}). Submitting a request does not book a flight or confirm aircraft availability. Choose how you would like to send your request below.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-6 grid gap-3 sm:grid-cols-2 rounded-md border border-[#e6dac0] bg-[#fbf3e3]/60 p-4 text-sm">
                    <div>
                      <dt className="text-xs text-[#3a5042]">Route</dt>
                      <dd className="font-medium text-[#021d12]">
                        {values.from} → {values.to}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#3a5042]">Contact email</dt>
                      <dd className="font-medium text-[#021d12]">{values.email}</dd>
                    </div>
                    {values.departureDate && (
                      <div>
                        <dt className="text-xs text-[#3a5042]">Preferred date</dt>
                        <dd className="font-medium text-[#021d12] tabular-nums">{values.departureDate}</dd>
                      </div>
                    )}
                    {values.passengers && (
                      <div>
                        <dt className="text-xs text-[#3a5042]">Passengers</dt>
                        <dd className="font-medium text-[#021d12] tabular-nums">{values.passengers}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={SITE.jetInsightUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#05261a] px-5 py-3 text-sm font-semibold text-[#fbf3e3] hover:bg-[#0b3321] transition-colors whitespace-nowrap"
                    >
                      Continue on JetInsight
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={whatsappPrefill}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[#05261a]/25 px-5 py-3 text-sm font-medium text-[#021d12] hover:bg-[#fbf3e3] transition-colors whitespace-nowrap"
                    >
                      Send via WhatsApp
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-3 py-2 text-xs font-medium text-[#3a5042] underline underline-offset-4 hover:text-[#021d12] cursor-pointer"
                    >
                      Edit itinerary
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-6">
                    <h3 className="font-display text-2xl font-medium text-[#021d12]">
                      Request a private charter quote
                    </h3>
                    <p className="mt-1.5 text-sm text-[#3a5042]">
                      Share your trip details once in one place. Final pricing and aircraft availability are confirmed separately.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="quote-name" className="block text-xs font-semibold text-[#021d12]">
                        Full name *
                      </label>
                      <input
                        id="quote-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={values.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="Alex Morgan"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'quote-name-error' : undefined}
                        className="mt-1.5 w-full rounded-md border border-[#e6dac0] bg-[#fbf3e3]/35 px-3.5 py-2.5 text-sm text-[#021d12] placeholder:text-[#3a5042]/55 focus:border-[#05261a] focus:outline-none focus:ring-2 focus:ring-[#05261a]/15"
                      />
                      {errors.fullName && (
                        <p id="quote-name-error" className="mt-1 text-xs font-medium text-[#8a1c17]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-email" className="block text-xs font-semibold text-[#021d12]">
                        Email *
                      </label>
                      <input
                        id="quote-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="alex@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'quote-email-error' : undefined}
                        className="mt-1.5 w-full rounded-md border border-[#e6dac0] bg-[#fbf3e3]/35 px-3.5 py-2.5 text-sm text-[#021d12] placeholder:text-[#3a5042]/55 focus:border-[#05261a] focus:outline-none focus:ring-2 focus:ring-[#05261a]/15"
                      />
                      {errors.email && (
                        <p id="quote-email-error" className="mt-1 text-xs font-medium text-[#8a1c17]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-from" className="block text-xs font-semibold text-[#021d12]">
                        From *
                      </label>
                      <input
                        id="quote-from"
                        name="from"
                        type="text"
                        value={values.from}
                        onChange={(e) => handleChange('from', e.target.value)}
                        placeholder="Palm Beach (KPBI)"
                        aria-invalid={Boolean(errors.from)}
                        aria-describedby={errors.from ? 'quote-from-error' : undefined}
                        className="mt-1.5 w-full rounded-md border border-[#e6dac0] bg-[#fbf3e3]/35 px-3.5 py-2.5 text-sm text-[#021d12] placeholder:text-[#3a5042]/55 focus:border-[#05261a] focus:outline-none focus:ring-2 focus:ring-[#05261a]/15"
                      />
                      {errors.from && (
                        <p id="quote-from-error" className="mt-1 text-xs font-medium text-[#8a1c17]">
                          {errors.from}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-to" className="block text-xs font-semibold text-[#021d12]">
                        To *
                      </label>
                      <input
                        id="quote-to"
                        name="to"
                        type="text"
                        value={values.to}
                        onChange={(e) => handleChange('to', e.target.value)}
                        placeholder="Teterboro (KTEB)"
                        aria-invalid={Boolean(errors.to)}
                        aria-describedby={errors.to ? 'quote-to-error' : undefined}
                        className="mt-1.5 w-full rounded-md border border-[#e6dac0] bg-[#fbf3e3]/35 px-3.5 py-2.5 text-sm text-[#021d12] placeholder:text-[#3a5042]/55 focus:border-[#05261a] focus:outline-none focus:ring-2 focus:ring-[#05261a]/15"
                      />
                      {errors.to && (
                        <p id="quote-to-error" className="mt-1 text-xs font-medium text-[#8a1c17]">
                          {errors.to}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-date" className="block text-xs font-semibold text-[#021d12]">
                        Preferred date
                      </label>
                      <input
                        id="quote-date"
                        name="departureDate"
                        type="date"
                        value={values.departureDate}
                        onChange={(e) => handleChange('departureDate', e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#e6dac0] bg-[#fbf3e3]/35 px-3.5 py-2.5 text-sm text-[#021d12] tabular-nums focus:border-[#05261a] focus:outline-none focus:ring-2 focus:ring-[#05261a]/15"
                      />
                    </div>

                    <div>
                      <label htmlFor="quote-passengers" className="block text-xs font-semibold text-[#021d12]">
                        Passengers
                      </label>
                      <input
                        id="quote-passengers"
                        name="passengers"
                        type="number"
                        min={1}
                        max={24}
                        value={values.passengers}
                        onChange={(e) => handleChange('passengers', e.target.value)}
                        placeholder="e.g. 6"
                        aria-invalid={Boolean(errors.passengers)}
                        aria-describedby={errors.passengers ? 'quote-passengers-error' : undefined}
                        className="mt-1.5 w-full rounded-md border border-[#e6dac0] bg-[#fbf3e3]/35 px-3.5 py-2.5 text-sm text-[#021d12] tabular-nums placeholder:text-[#3a5042]/55 focus:border-[#05261a] focus:outline-none focus:ring-2 focus:ring-[#05261a]/15"
                      />
                      {errors.passengers && (
                        <p id="quote-passengers-error" className="mt-1 text-xs font-medium text-[#8a1c17]">
                          {errors.passengers}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="quote-notes" className="block text-xs font-semibold text-[#021d12]">
                      Timing or trip preferences
                    </label>
                    <textarea
                      id="quote-notes"
                      name="notes"
                      rows={3}
                      value={values.notes}
                      onChange={(e) => handleChange('notes', e.target.value)}
                      placeholder="Flexible departure window, return plans, or special preferences"
                      className="mt-1.5 w-full rounded-md border border-[#e6dac0] bg-[#fbf3e3]/35 px-3.5 py-2.5 text-sm text-[#021d12] placeholder:text-[#3a5042]/55 focus:border-[#05261a] focus:outline-none focus:ring-2 focus:ring-[#05261a]/15"
                    />
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="rounded-md bg-[#05261a] px-6 py-3 text-sm font-semibold text-[#fbf3e3] hover:bg-[#0b3321] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07301f]"
                    >
                      Send enquiry
                    </button>

                    <a
                      href={SITE.jetInsightUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link inline-flex items-center gap-1 text-xs font-medium text-[#3a5042] hover:text-[#021d12] transition-colors"
                    >
                      Or open JetInsight form directly
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <p className="mt-4 text-xs text-[#3a5042]">
                    Does not book a flight or confirm aircraft availability. Review our legal notices in the footer before submitting.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
