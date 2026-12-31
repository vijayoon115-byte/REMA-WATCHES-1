import { ArrowRight, MapPin } from 'lucide-react';
import { HERO_IMAGE, SITE_CONFIG } from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative w-full pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="reveal-hero text-xs sm:text-sm font-medium tracking-wide text-[#9C4A18] mb-4">
              {SITE_CONFIG.tagline}
            </p>

            <h1
              id="hero-heading"
              className="reveal-hero reveal-delay-1 font-display font-semibold text-[#1E140F] tracking-tight leading-[1.08] max-w-xl"
              style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
            >
              Fresh Momos, Delicious Moments!
            </h1>

            <p className="reveal-hero reveal-delay-2 mt-5 text-base sm:text-lg leading-relaxed text-[#5C4A3F] max-w-lg">
              Enjoy delicious momos, crispy samosas and comforting hot soup.
            </p>

            <div className="reveal-hero reveal-delay-3 mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D9621C] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#B84D10] hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#location"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2B1C14]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#2B1C14] transition-all duration-200 hover:border-[#2B1C14]/50 hover:bg-[#F3EDE3] whitespace-nowrap shrink-0"
              >
                <MapPin className="w-4 h-4 text-[#D9621C]" aria-hidden="true" />
                <span>Find Our Location</span>
              </a>
            </div>

            <div className="reveal-hero reveal-delay-3 mt-10 pt-6 border-t border-[#E6DDD0] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#66554B]">
              <span>Fatehpur Area</span>
              <span aria-hidden="true">·</span>
              <span>Near Dharamshala</span>
              <span aria-hidden="true">·</span>
              <span>Himachal Pradesh</span>
            </div>
          </div>

          {/* Visual Column */}
          <div className="lg:col-span-7 reveal-hero reveal-delay-2">
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[470px] w-full overflow-hidden rounded-3xl bg-[#2B1C14] shadow-[0_20px_50px_-20px_rgba(43,28,20,0.28)]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                loading="eager"
                fallbackLabel="Freshly Steamed Momos at Momos Center"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#18120E]/75 via-[#18120E]/25 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-[#FAF8F4]">
                <p className="text-sm sm:text-base font-medium leading-snug drop-shadow-sm">
                  Steamed momos, spicy tomato chutney &amp; hot mountain soup
                </p>
                <span className="hidden sm:inline text-xs text-[#FAF8F4]/85 whitespace-nowrap shrink-0">
                  Prepared Fresh Daily
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
