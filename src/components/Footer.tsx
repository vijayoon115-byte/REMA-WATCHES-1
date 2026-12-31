import { INITIAL_MENU_ITEMS, SITE_CONFIG } from '../data/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#18120E] text-[#EDE5DB] border-t border-[#2E221A]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Branding */}
          <div className="space-y-3">
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight text-[#FAF8F4] inline-block"
            >
              MOMOS CENTER
            </a>
            <p className="text-sm leading-relaxed text-[#C7B8AC] max-w-xs">
              {SITE_CONFIG.tagline}. Serving fresh momos, crispy samosas, and hot soup in the Fatehpur area near Dharamshala.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-[#FAF8F4] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C7B8AC]">
              <li>
                <a href="#top" className="hover:text-[#F2A679] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#F2A679] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#F2A679] transition-colors">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#F2A679] transition-colors">
                  Location
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F2A679] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Menu Links */}
          <div>
            <h3 className="text-sm font-semibold text-[#FAF8F4] mb-4">
              Menu
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C7B8AC]">
              {INITIAL_MENU_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#dish-${item.id}`}
                    className="hover:text-[#F2A679] transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Social */}
          <div>
            <h3 className="text-sm font-semibold text-[#FAF8F4] mb-4">
              Visit &amp; Connect
            </h3>
            <p className="text-sm text-[#C7B8AC] leading-relaxed">
              {SITE_CONFIG.areaLabel}
              <br />
              {SITE_CONFIG.countryLabel}
            </p>
            <p className="mt-2 text-xs text-[#C7B8AC] tabular-nums">
              Phone:{' '}
              <a
                href={SITE_CONFIG.contactPhoneHref}
                className="hover:text-[#F2A679] transition-colors underline underline-offset-4 decoration-[#FAF8F4]/25 hover:decoration-[#F2A679]"
              >
                {SITE_CONFIG.contactPhoneDisplay}
              </a>
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#C7B8AC]">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="hover:text-[#F2A679] transition-colors underline underline-offset-4 decoration-[#FAF8F4]/20 hover:decoration-[#F2A679]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#FAF8F4]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9D8D80]">
          <p>© {year} Momos Center. All rights reserved.</p>
          <p>Fatehpur area · Dharamshala · Himachal Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
