import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUYER_JOURNEY_PROJECT_TYPES,
  HERO_PROJECT_TYPES,
  INDIAN_MOBILE_REGEX,
  PREFERRED_TIMES,
} from '../lib/defaults';

export type ActiveModalType =
  | null
  | 'strategy_call'
  | 'talk_with_arunmani'
  | 'buyer_journey_method';

interface EnquiryModalsProps {
  activeModal: ActiveModalType;
  onClose: () => void;
}

function openExternalWhatsApp(url: string) {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function EnquiryModals({ activeModal, onClose }: EnquiryModalsProps) {
  const firstInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [mobile, setMobile] = useState('');
  const [city, setCity] = useState('');
  const [heroProjectType, setHeroProjectType] = useState<string>(
    HERO_PROJECT_TYPES[0],
  );
  const [methodProjectType, setMethodProjectType] = useState<string>(
    BUYER_JOURNEY_PROJECT_TYPES[0],
  );
  const [preferredTime, setPreferredTime] = useState<string>(
    PREFERRED_TIMES[0],
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!activeModal) return;
    setError('');
    setRedirectUrl(null);
    setSubmitting(false);

    const timer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const isStrategy = activeModal === 'strategy_call';
  const isArunmani = activeModal === 'talk_with_arunmani';
  const isMethod = activeModal === 'buyer_journey_method';

  const heading = isStrategy
    ? "Let's Discuss Your Project."
    : isArunmani
      ? 'Talk With Arunmani.'
      : 'Unlock the Buyer Journey Method.';

  const description = isStrategy
    ? 'Share your project details below to continue directly with our team on WhatsApp.'
    : isArunmani
      ? 'Share your preferred time to connect directly with Arunmani on WhatsApp regarding your project.'
      : 'Enter your details below to receive our Proven Buyer Journey Method directly on WhatsApp.';

  const submitLabel = isMethod
    ? 'UNLOCK MY BUYER JOURNEY'
    : 'CONTINUE TO WHATSAPP';

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting || !activeModal) return;
    setError('');

    const trimmedName = name.trim();
    const trimmedCompany = companyName.trim();
    const trimmedMobile = mobile.trim();
    const trimmedCity = city.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!trimmedCompany) {
      setError('Please enter your company name.');
      return;
    }
    if (!INDIAN_MOBILE_REGEX.test(trimmedMobile)) {
      setError(
        'Please enter a valid 10-digit Indian mobile number (e.g. 9080632564 or +91 9080632564).',
      );
      return;
    }
    if ((isStrategy || isMethod) && trimmedCity.length < 2) {
      setError('Please enter your city / location.');
      return;
    }

    let message = '';

    if (isStrategy) {
      message = [
        'Hi The Digital GOAT,',
        '',
        'I am interested in your Real Estate Marketing Services.',
        '',
        `Name: ${trimmedName}`,
        `Company Name: ${trimmedCompany}`,
        `Mobile Number: ${trimmedMobile}`,
        `City: ${trimmedCity}`,
        `Project Type: ${heroProjectType}`,
        '',
        'I would like to discuss my project and marketing requirements.',
        '',
        'Please contact me.',
      ].join('\n');
    } else if (isMethod) {
      message = [
        'Hi The Digital GOAT,',
        '',
        'I would like to know more about your Proven Buyer Journey Method.',
        '',
        `Name: ${trimmedName}`,
        `Company: ${trimmedCompany}`,
        `Mobile: ${trimmedMobile}`,
        `City: ${trimmedCity}`,
        `Project Type: ${methodProjectType}`,
        '',
        'Please share more details.',
      ].join('\n');
    } else {
      message = [
        'Hi Arunmani & The Digital GOAT,',
        '',
        'I would like to schedule a direct conversation about our real estate project.',
        '',
        `Name: ${trimmedName}`,
        `Company Name: ${trimmedCompany}`,
        `Mobile Number: ${trimmedMobile}`,
        `Preferred Discussion Time: ${preferredTime}`,
        '',
        'Please let me know a suitable slot.',
      ].join('\n');
    }

    const whatsappUrl = buildWhatsAppUrl(message);
    setSubmitting(true);
    setRedirectUrl(whatsappUrl);
    openExternalWhatsApp(whatsappUrl);

    setName('');
    setCompanyName('');
    setMobile('');
    setCity('');

    window.setTimeout(() => {
      setSubmitting(false);
    }, 900);
  }

  const inputClass =
    'w-full rounded-[10px] bg-[#16050B] border border-[#64172D] px-4 py-3 text-sm text-[#F7E8D5] placeholder:text-[#D8C3C6]/50 focus:border-[#C43D63] focus:outline-none min-h-[46px]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#16050B]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-panel w-full sm:max-w-lg max-h-[92svh] overflow-y-auto rounded-t-[20px] sm:rounded-[20px] p-6 sm:p-8 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute top-5 right-5 w-10 h-10 rounded-[10px] border border-[#64172D] bg-[#16050B] flex items-center justify-center text-[#D8C3C6] hover:text-[#F7E8D5] hover:border-[#C43D63] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="pr-10">
          <h3
            id="enquiry-modal-heading"
            className="font-display text-2xl sm:text-[1.75rem] font-bold text-[#F7E8D5] tracking-tight"
          >
            {heading}
          </h3>
          <p className="mt-2 text-sm text-[#D8C3C6] leading-relaxed">
            {description}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor="enq-name"
              className="block text-xs font-semibold text-[#F7E8D5] mb-1.5"
            >
              {isMethod ? 'Full Name *' : 'Name *'}
            </label>
            <input
              ref={firstInputRef}
              id="enq-name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="enq-company"
              className="block text-xs font-semibold text-[#F7E8D5] mb-1.5"
            >
              Company Name *
            </label>
            <input
              id="enq-company"
              type="text"
              required
              autoComplete="organization"
              placeholder="Your real estate company / developer name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="enq-mobile"
              className="block text-xs font-semibold text-[#F7E8D5] mb-1.5"
            >
              Mobile Number *
            </label>
            <input
              id="enq-mobile"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              placeholder="+91 90806 32564"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className={inputClass}
            />
          </div>

          {(isStrategy || isMethod) && (
            <>
              <div>
                <label
                  htmlFor="enq-city"
                  className="block text-xs font-semibold text-[#F7E8D5] mb-1.5"
                >
                  {isStrategy ? 'City / Location *' : 'City *'}
                </label>
                <input
                  id="enq-city"
                  type="text"
                  required
                  placeholder="e.g., Chennai, Coimbatore, Madurai, Trichy"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="enq-project-type"
                  className="block text-xs font-semibold text-[#F7E8D5] mb-1.5"
                >
                  Project Type *
                </label>
                <select
                  id="enq-project-type"
                  required
                  value={isStrategy ? heroProjectType : methodProjectType}
                  onChange={(e) =>
                    isStrategy
                      ? setHeroProjectType(e.target.value)
                      : setMethodProjectType(e.target.value)
                  }
                  className={inputClass}
                >
                  {(isStrategy
                    ? HERO_PROJECT_TYPES
                    : BUYER_JOURNEY_PROJECT_TYPES
                  ).map((opt) => (
                    <option key={opt} value={opt} className="bg-[#240711]">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          {isArunmani && (
            <div>
              <label
                htmlFor="enq-time"
                className="block text-xs font-semibold text-[#F7E8D5] mb-1.5"
              >
                Preferred Discussion Time *
              </label>
              <select
                id="enq-time"
                required
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className={inputClass}
              >
                {PREFERRED_TIMES.map((slot) => (
                  <option key={slot} value={slot} className="bg-[#240711]">
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-[#C43D63]/60 bg-[#3A0B1C] px-4 py-3 text-xs sm:text-sm text-[#F7E8D5]"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-cream w-full px-6 py-4 text-sm inline-flex items-center justify-center gap-2 min-h-[52px] disabled:opacity-60 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{submitting ? 'Opening WhatsApp…' : submitLabel}</span>
          </button>

          {redirectUrl && (
            <div className="rounded-xl border border-[#C43D63]/45 bg-[#3A0B1C]/80 px-4 py-3 text-center space-y-2">
              <p className="text-xs text-[#D8C3C6]">
                WhatsApp should open automatically with your pre-filled message.
                If it did not open, tap below:
              </p>
              <a
                href={redirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#F7E8D5] underline underline-offset-4 hover:text-[#C43D63] transition-colors"
              >
                <span>Open WhatsApp Chat</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          )}

          {isArunmani && !redirectUrl && (
            <a
              href={buildWhatsAppUrl(
                'Hi Arunmani & The Digital GOAT,\n\nI would like to schedule a discussion about our real estate project.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-cream w-full px-5 py-3 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 min-h-[46px]"
            >
              <MessageCircle className="w-4 h-4 text-[#C43D63]" />
              <span>Or Message Directly on WhatsApp</span>
            </a>
          )}
        </form>
      </div>
    </div>
  );
}
