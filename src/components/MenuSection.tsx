import { useState, useEffect } from 'react';
import { Pencil, Check, RotateCcw } from 'lucide-react';
import {
  INITIAL_MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

const STORAGE_KEY = 'momos_center_editable_prices_v1';
const CATEGORIES: MenuCategory[] = ['All', 'Momos', 'Snacks', 'Soups'];

function loadSavedPrices(): Record<string, number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [isEditingPrices, setIsEditingPrices] = useState(false);
  const [customPrices, setCustomPrices] = useState<Record<string, number>>(() =>
    loadSavedPrices()
  );
  const [draftPrices, setDraftPrices] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customPrices));
    } catch {
      // Ignore storage quota errors
    }
  }, [customPrices]);

  const itemsWithPrices: MenuItem[] = INITIAL_MENU_ITEMS.map((item) => ({
    ...item,
    priceInr:
      typeof customPrices[item.id] === 'number' &&
      !Number.isNaN(customPrices[item.id]) &&
      customPrices[item.id] >= 0
        ? customPrices[item.id]
        : item.priceInr,
  }));

  const filteredItems =
    activeCategory === 'All'
      ? itemsWithPrices
      : itemsWithPrices.filter((item) => item.category === activeCategory);

  const startEditing = () => {
    const initialDrafts: Record<string, string> = {};
    itemsWithPrices.forEach((item) => {
      initialDrafts[item.id] = String(item.priceInr);
    });
    setDraftPrices(initialDrafts);
    setIsEditingPrices(true);
  };

  const savePrices = () => {
    const updated: Record<string, number> = { ...customPrices };
    INITIAL_MENU_ITEMS.forEach((item) => {
      const num = parseInt(draftPrices[item.id] ?? '', 10);
      if (!Number.isNaN(num) && num >= 0 && num <= 9999) {
        updated[item.id] = num;
      }
    });
    setCustomPrices(updated);
    setIsEditingPrices(false);
  };

  const resetPrices = () => {
    setCustomPrices({});
    const resetDrafts: Record<string, string> = {};
    INITIAL_MENU_ITEMS.forEach((item) => {
      resetDrafts[item.id] = String(item.priceInr);
    });
    setDraftPrices(resetDrafts);
    setIsEditingPrices(false);
  };

  const hasCustomPrices = Object.keys(customPrices).length > 0;

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="py-20 sm:py-24 bg-[#F3EDE3]/65 border-y border-[#E6DDD0]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm font-medium text-[#9C4A18] mb-2">
              Simple, Fresh &amp; Delicious
            </p>
            <h2
              id="menu-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1E140F] tracking-tight"
            >
              Our Food Menu
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C4A3F] leading-relaxed">
              Placeholder prices in Indian Rupees (INR) are shown below and can be edited anytime directly here or inside the site configuration.
            </p>
          </div>

          {/* Interactive Controls: Filter & Price Editor */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter menu by category"
              className="inline-flex items-center p-1 rounded-full bg-[#E8DFD1]"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#2B1C14] text-[#FAF8F4] shadow-sm'
                        : 'text-[#4F3E34] hover:text-[#1E140F]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {!isEditingPrices ? (
              <button
                type="button"
                onClick={startEditing}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#D4C7B5] bg-white text-xs sm:text-sm font-medium text-[#2B1C14] hover:border-[#D9621C] hover:text-[#D9621C] transition-colors whitespace-nowrap shrink-0"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Edit Prices</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={savePrices}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#D9621C] text-xs sm:text-sm font-semibold text-white hover:bg-[#B84D10] transition-colors whitespace-nowrap shrink-0"
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Save Prices</span>
                </button>
                <button
                  type="button"
                  onClick={resetPrices}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#D4C7B5] bg-white text-xs font-medium text-[#5A483E] hover:text-[#2B1C14] transition-colors whitespace-nowrap shrink-0"
                  title="Reset placeholder prices to defaults"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {isEditingPrices && (
          <div className="mb-6 rounded-2xl bg-[#FAF8F4] border border-[#E6DDD0] px-4 py-3 text-xs sm:text-sm text-[#5C4A3F]">
            Edit the INR amount on each card below and click <strong>Save Prices</strong> to preview your menu pricing (saved locally in this browser).
          </div>
        )}

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              id={`dish-${item.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-[#E6DDD0] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_-16px_rgba(43,28,20,0.22)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE7DA]">
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  fallbackLabel={item.name}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs text-[#7B665A] mb-2">{item.styleMeta}</p>

                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-[#1E140F] leading-snug">
                    {item.name}
                  </h3>

                  {!isEditingPrices ? (
                    <div className="text-right shrink-0">
                      <span className="text-lg font-bold text-[#D9621C] tabular-nums">
                        ₹{item.priceInr}
                      </span>
                    </div>
                  ) : (
                    <label className="inline-flex items-center gap-1 shrink-0">
                      <span className="sr-only">{item.name} price in INR</span>
                      <span className="text-sm font-semibold text-[#2B1C14]">₹</span>
                      <input
                        type="number"
                        min={0}
                        max={9999}
                        step={5}
                        value={draftPrices[item.id] ?? String(item.priceInr)}
                        onChange={(e) =>
                          setDraftPrices((prev) => ({
                            ...prev,
                            [item.id]: e.target.value,
                          }))
                        }
                        className="w-20 rounded-lg border border-[#D4C7B5] bg-[#FAF8F4] px-2.5 py-1 text-right text-sm font-semibold text-[#1E140F] tabular-nums focus:border-[#D9621C] focus:outline-none"
                      />
                    </label>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#5C4A3F] flex-1">
                  {item.description}
                </p>

                <div className="mt-5 pt-4 border-t border-[#F0E8DC] flex items-center justify-between text-xs text-[#6E5C52]">
                  <span>{item.servingNote}</span>
                  <span>
                    {hasCustomPrices && typeof customPrices[item.id] === 'number'
                      ? 'Updated price'
                      : 'Placeholder price'}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
