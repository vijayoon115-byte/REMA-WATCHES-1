import { WHY_VISIT_FEATURES } from '../data/siteConfig';

export function AboutSection() {
  return (
    <>
      {/* About Us */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="py-20 sm:py-24 bg-[#FAF8F4]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 scroll-reveal">
              <p className="text-xs sm:text-sm font-medium text-[#9C4A18] mb-2">
                About Our Shop
              </p>
              <h2
                id="about-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#1E140F] tracking-tight leading-tight"
              >
                Welcome to Momos Center
              </h2>
            </div>

            <div className="lg:col-span-7 scroll-reveal space-y-4 text-base sm:text-lg leading-relaxed text-[#524137] max-w-2xl">
              <p>
                Nestled in the Fatehpur area near Dharamshala, Momos Center is a small, welcoming local food shop built around simple food made with care. Whether you live nearby or are visiting the hills for a few days, we are happy to serve you something warm and satisfying.
              </p>
              <p>
                Our menu focuses on everyday favourites prepared fresh throughout the day—soft steamed momos with spicy chutney, golden fried momos, flaky masala samosas, and comforting bowls of hot vegetable soup and house special soup.
              </p>
              <div className="pt-4 border-t border-[#E6DDD0] flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#66554B]">
                <span>Dine-in &amp; quick takeaway</span>
                <span aria-hidden="true">·</span>
                <span>Fresh vegetarian bites</span>
                <span aria-hidden="true">·</span>
                <span>Fatehpur, Dharamshala</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Visit Us */}
      <section
        id="why-visit"
        aria-labelledby="why-visit-heading"
        className="py-20 sm:py-24 bg-[#2B1C14] text-[#FAF8F4]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 scroll-reveal">
            <div className="max-w-xl">
              <p className="text-xs sm:text-sm font-medium text-[#F2A679] mb-2">
                Why Visit Us
              </p>
              <h2
                id="why-visit-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#FAF8F4]"
              >
                Warm Food, Friendly Service
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#D7C8BC] max-w-sm leading-relaxed">
              Four simple reasons locals and travellers stop by whenever cravings hit near Dharamshala.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_VISIT_FEATURES.map((feature) => (
              <div
                key={feature.index}
                className="scroll-reveal pt-6 border-t border-[#FAF8F4]/20 flex flex-col"
              >
                <span className="font-display text-2xl font-medium text-[#F2A679] tabular-nums mb-4">
                  {feature.index}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#FAF8F4] leading-snug mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#D7C8BC]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
