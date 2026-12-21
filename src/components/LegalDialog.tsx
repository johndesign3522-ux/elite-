import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { PRIVACY_NOTICE, SITE, TERMS_NOTICE } from '../data/siteContent';

export type ActiveDialogType = null | 'quote' | 'privacy' | 'terms';

interface LegalDialogProps {
  dialogType: ActiveDialogType;
  onClose: () => void;
  onJumpToInquiry: () => void;
}

export function LegalDialog({ dialogType, onClose, onJumpToInquiry }: LegalDialogProps) {
  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (dialogType && !dialog.open) {
      dialog.showModal();
    } else if (!dialogType && dialog.open) {
      dialog.close();
    }
  }, [dialogType]);

  const legalDoc = dialogType === 'privacy' ? PRIVACY_NOTICE : dialogType === 'terms' ? TERMS_NOTICE : null;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="elite-dialog-title"
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-xl border border-[#fbf3e3]/20 bg-[#05261a] p-0 text-[#fbf3e3] shadow-2xl"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[#fbf3e3]/15 bg-[#021d12] px-6 py-4">
        <div className="flex items-center gap-4">
          <img
            src={SITE.assets.brandLogo}
            alt={SITE.brand}
            width={132}
            height={24}
            className="h-5 w-auto object-contain"
          />
          <h2 id="elite-dialog-title" className="sr-only sm:not-sr-only sm:border-l sm:border-[#fbf3e3]/20 sm:pl-4 font-display text-sm font-medium text-[#e6cd8a]">
            {dialogType === 'quote'
              ? 'Request a quote'
              : legalDoc?.title ?? 'Elite Jet'}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#fbf3e3]/20 text-[#fbf3e3] hover:bg-[#0b3321] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="max-h-[75vh] overflow-y-auto px-6 py-6">
        {dialogType === 'quote' ? (
          <div className="space-y-5">
            <p className="text-sm leading-relaxed text-[#b7c4a6]">
              Share your route, dates, passenger count, and contact details once in the request form. Submitting a quote request does not book a flight or confirm aircraft availability.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={SITE.jetInsightUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between gap-4 rounded-lg border border-[#e6cd8a]/40 bg-[#0b3321] p-5 hover:border-[#e6cd8a] transition-colors"
              >
                <div>
                  <p className="font-display text-lg text-[#fbf3e3]">JetInsight request form</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#b7c4a6]">
                    Open Elite Jet&apos;s official hosted quote request form directly.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e6cd8a]">
                  Open JetInsight
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>

              <a
                href={SITE.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between gap-4 rounded-lg border border-[#fbf3e3]/20 bg-[#0b3321] p-5 hover:border-[#e6cd8a]/60 transition-colors"
              >
                <div>
                  <p className="font-display text-lg text-[#fbf3e3]">WhatsApp enquiry</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#b7c4a6]">
                    Send a direct message to enquire about private aviation services.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#fbf3e3]">
                  Chat on WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#fbf3e3]/15 pt-5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToInquiry();
                }}
                className="rounded-md bg-[#e6cd8a] px-5 py-2.5 text-sm font-semibold text-[#021d12] hover:bg-[#f0dba1] transition-colors cursor-pointer"
              >
                Prepare itinerary on this page
              </button>
              <a
                href={SITE.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#b7c4a6] hover:text-[#e6cd8a] transition-colors"
              >
                Directions to Boynton Beach
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : legalDoc ? (
          <div className="space-y-5 text-sm leading-relaxed text-[#b7c4a6]">
            <p className="text-xs text-[#e6cd8a]">
              {SITE.legalEntity} · Effective {legalDoc.effectiveDate}
              {'governingLaw' in legalDoc && legalDoc.governingLaw
                ? ` · Governing law: ${legalDoc.governingLaw}`
                : ''}
            </p>
            {legalDoc.sections.map((section) => (
              <div key={section.heading}>
                <h3 className="font-display text-base font-medium text-[#fbf3e3]">
                  {section.heading}
                </h3>
                <p className="mt-1.5">{section.body}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </dialog>
  );
}
