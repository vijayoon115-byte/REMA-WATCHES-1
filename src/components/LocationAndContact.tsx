import { FormEvent, useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface FormState {
  name: string;
  contact: string;
  topic: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  contact: '',
  topic: 'General Inquiry',
  message: '',
};

export function LocationAndContact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  const hasConfiguredWhatsapp = SITE_CONFIG.whatsappNumber.trim().length >= 10;

  const handleWhatsappClick = () => {
    if (hasConfiguredWhatsapp) {
      const encoded = encodeURIComponent(SITE_CONFIG.whatsappDefaultMessage);
      const url = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/\D/g, '')}?text=${encoded}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      setWhatsappNotice(true);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedMessage = form.message.trim();
    const trimmedContact = form.contact.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name.');
      return;
    }

    if (trimmedContact.length > 0) {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
      const digits = trimmedContact.replace(/\D/g, '');
      const isPhone = digits.length >= 8 && digits.length <= 15;
      if (!isEmail && !isPhone) {
        setError('Please enter a valid phone number or email address.');
        return;
      }
    }

    if (trimmedMessage.length < 8) {
      setError('Please share a short message (at least 8 characters).');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F3EDE3]/65 border-t border-[#E6DDD0]">
      {/* Location Section */}
      <section
        id="location"
        aria-labelledby="location-heading"
        className="py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Location Info */}
            <div className="lg:col-span-5 flex flex-col justify-center scroll-reveal">
              <p className="text-xs sm:text-sm font-medium text-[#9C4A18] mb-2">
                Location
              </p>
              <h2
                id="location-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#1E140F] tracking-tight"
              >
                Find Us Near You
              </h2>
              <p className="mt-4 text-base text-[#5C4A3F] leading-relaxed">
                Momos Center is located in the <strong>Fatehpur area near Dharamshala, Himachal Pradesh</strong>. Stop by for a freshly steamed plate while exploring Dharamshala.
              </p>

              <dl className="mt-8 space-y-5 border-t border-[#DFD5C5] pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#D9621C] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#1E140F]">Area</dt>
                    <dd className="text-[#5C4A3F] mt-0.5">
                      {SITE_CONFIG.areaLabel}, {SITE_CONFIG.countryLabel}
                    </dd>
                    <dd className="text-xs text-[#7B665A] mt-0.5">
                      General area shown — exact street landmark can be added later.
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#D9621C] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#1E140F]">Opening Hours</dt>
                    <dd className="text-[#5C4A3F] mt-0.5">{SITE_CONFIG.openingHours.days}</dd>
                    <dd className="text-xs text-[#7B665A] mt-0.5">
                      {SITE_CONFIG.openingHours.hours}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#D9621C] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#1E140F]">Phone</dt>
                    <dd className="text-[#5C4A3F] mt-0.5 tabular-nums">
                      {SITE_CONFIG.contactPhonePlaceholder}
                    </dd>
                    <dd className="text-xs text-[#7B665A] mt-0.5">
                      Replace placeholder in site configuration with your shop number.
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2B1C14] px-6 py-3 text-sm font-semibold text-[#FAF8F4] hover:bg-[#D9621C] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Google Maps Integration Placeholder (General Area Embed) */}
            <div className="lg:col-span-7 scroll-reveal">
              <div className="h-full min-h-[340px] sm:min-h-[400px] w-full overflow-hidden rounded-3xl border border-[#DFD5C5] bg-[#EAE1D3] flex flex-col">
                <div className="flex items-center justify-between gap-4 px-5 py-3 bg-[#FAF8F4] border-b border-[#E6DDD0] text-xs text-[#5C4A3F]">
                  <span className="font-medium text-[#2B1C14]">
                    Google Maps Preview · Fatehpur, Dharamshala
                  </span>
                  <span className="hidden sm:inline text-[#7B665A]">
                    Replace embed URL with exact shop pin
                  </span>
                </div>
                <div className="relative flex-1 min-h-[300px]">
                  <iframe
                    title="Map showing Fatehpur area near Dharamshala, Himachal Pradesh"
                    src={SITE_CONFIG.maps.embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 w-full h-full border-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="py-20 sm:py-24 border-t border-[#E6DDD0]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Direct Contact & WhatsApp */}
            <div className="lg:col-span-5 scroll-reveal">
              <p className="text-xs sm:text-sm font-medium text-[#9C4A18] mb-2">
                Get in Touch
              </p>
              <h2
                id="contact-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#1E140F] tracking-tight"
              >
                Say Hello to Momos Center
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5C4A3F] leading-relaxed">
                Have a question about today’s menu, directions near Fatehpur, or group snack orders? Send us a quick message or reach out on WhatsApp once the shop number is configured.
              </p>

              <div className="mt-8 space-y-4">
                <div className="rounded-2xl bg-white border border-[#E6DDD0] p-5">
                  <p className="text-xs font-medium text-[#7B665A]">WhatsApp Quick Chat</p>
                  <p className="mt-1 text-sm text-[#3E2F26]">
                    {hasConfiguredWhatsapp
                      ? `Connected to +${SITE_CONFIG.whatsappNumber}`
                      : 'Configurable WhatsApp number (not added yet)'}
                  </p>
                  <button
                    type="button"
                    onClick={handleWhatsappClick}
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#1E6E46] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#175737] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </button>

                  {whatsappNotice && !hasConfiguredWhatsapp && (
                    <p
                      role="status"
                      className="mt-3 text-xs leading-relaxed text-[#7A3F1A] bg-[#FAF1EA] border border-[#EED5C1] rounded-xl px-3.5 py-2.5"
                    >
                      Add your shop’s WhatsApp number to <code className="font-semibold">whatsappNumber</code> inside <code className="font-semibold">src/data/siteConfig.ts</code> (for example, <code className="font-semibold">9198XXXXXXXX</code>) to activate direct WhatsApp chats.
                    </p>
                  )}
                </div>

                <div className="rounded-2xl bg-white border border-[#E6DDD0] p-5 text-sm">
                  <p className="text-xs font-medium text-[#7B665A]">Business Contact &amp; Hours</p>
                  <p className="mt-2 font-medium text-[#1E140F] tabular-nums">
                    Phone: {SITE_CONFIG.contactPhonePlaceholder}
                  </p>
                  <p className="mt-1 text-[#5C4A3F]">
                    Hours: {SITE_CONFIG.openingHours.hours}
                  </p>
                  <p className="mt-1 text-xs text-[#7B665A]">
                    Location: {SITE_CONFIG.areaLabel}
                  </p>
                </div>
              </div>
            </div>

            {/* Customer Inquiry Form */}
            <div className="lg:col-span-7 scroll-reveal">
              <div className="rounded-3xl bg-white border border-[#E6DDD0] p-6 sm:p-8 shadow-[0_12px_36px_-22px_rgba(43,28,20,0.2)]">
                {submitted ? (
                  <div className="py-10 text-center flex flex-col items-center">
                    <CheckCircle2
                      className="w-12 h-12 text-[#1E6E46] mb-4"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-2xl font-semibold text-[#1E140F]">
                      Thank you, {form.name.trim()}!
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#5C4A3F] max-w-md leading-relaxed">
                      Your inquiry regarding <strong>{form.topic}</strong> has been prepared. Once Momos Center connects its preferred contact number or email handler, messages will be routed straight to the shop.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="mt-7 inline-flex items-center justify-center rounded-full border border-[#D4C7B5] px-5 py-2.5 text-sm font-medium text-[#2B1C14] hover:border-[#D9621C] hover:text-[#D9621C] transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#1E140F]">
                        Customer Inquiry Form
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#6E5C52]">
                        Ask about menu items, visiting hours, or local takeaway requests.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-xs font-semibold text-[#2B1C14] mb-1.5"
                        >
                          Your Name *
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="e.g. Aarav Sharma"
                          value={form.name}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, name: e.target.value }))
                          }
                          className="w-full rounded-xl border border-[#DDD3C4] bg-[#FAF8F4] px-4 py-2.5 text-sm text-[#1E140F] placeholder:text-[#968478] focus:border-[#D9621C] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-contact"
                          className="block text-xs font-semibold text-[#2B1C14] mb-1.5"
                        >
                          Phone or Email (Optional)
                        </label>
                        <input
                          id="inquiry-contact"
                          type="text"
                          autoComplete="tel"
                          placeholder="+91 or email address"
                          value={form.contact}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, contact: e.target.value }))
                          }
                          className="w-full rounded-xl border border-[#DDD3C4] bg-[#FAF8F4] px-4 py-2.5 text-sm text-[#1E140F] placeholder:text-[#968478] focus:border-[#D9621C] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-topic"
                        className="block text-xs font-semibold text-[#2B1C14] mb-1.5"
                      >
                        Topic
                      </label>
                      <select
                        id="inquiry-topic"
                        value={form.topic}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, topic: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[#DDD3C4] bg-[#FAF8F4] px-4 py-2.5 text-sm text-[#1E140F] focus:border-[#D9621C] focus:bg-white focus:outline-none transition-colors"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Menu & Prices">Menu &amp; Prices</option>
                        <option value="Directions & Opening Hours">
                          Directions &amp; Opening Hours
                        </option>
                        <option value="Small Group / Takeaway Order">
                          Small Group / Takeaway Order
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="block text-xs font-semibold text-[#2B1C14] mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="inquiry-message"
                        rows={4}
                        required
                        placeholder="Write your question or feedback here..."
                        value={form.message}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, message: e.target.value }))
                        }
                        className="w-full resize-none rounded-xl border border-[#DDD3C4] bg-[#FAF8F4] px-4 py-2.5 text-sm text-[#1E140F] placeholder:text-[#968478] focus:border-[#D9621C] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="text-xs font-medium text-[#A62E18] bg-[#FDF1EE] border border-[#F2CDC5] rounded-xl px-3.5 py-2.5"
                      >
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D9621C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B84D10] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Send Inquiry</span>
                      </button>
                      <p className="text-xs text-[#7B665A]">
                        We look forward to welcoming you at Fatehpur.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
