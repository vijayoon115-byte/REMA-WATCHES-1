/**
 * Central configuration for MOMOS CENTER.
 * Update placeholder prices, phone number, WhatsApp number, opening hours,
 * exact Google Maps pin, and social links here when ready.
 */

export type MenuCategory = 'All' | 'Momos' | 'Snacks' | 'Soups';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  description: string;
  /** Editable INR placeholder price (full plate / single serving). */
  priceInr: number;
  servingNote: string;
  styleMeta: string;
  image: string;
  alt: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: 'Food' | 'Preparation' | 'Shop';
  image: string;
  alt: string;
  aspectClass: string;
}

export const SITE_CONFIG = {
  businessName: 'Momos Center',
  tagline: 'Your Local Spot for Delicious Quick Bites',
  areaLabel: 'Fatehpur area, Dharamshala, Himachal Pradesh',
  countryLabel: 'India',

  // Leave placeholders clearly labelled — replace with real business details later.
  contactPhoneDisplay: 'Add phone number in siteConfig.ts',
  contactPhonePlaceholder: '+91 XXXXX XXXXX',
  whatsappNumber: '', // e.g., '9198XXXXXXXX' (country code + digits, no + or spaces)
  whatsappDefaultMessage:
    'Hello Momos Center! I would like to ask about today’s menu and opening hours.',

  openingHours: {
    days: 'Monday – Sunday',
    hours: 'Add exact opening hours (e.g. 11:00 AM – 8:30 PM)',
    note: 'Fresh batches prepared daily — exact timings coming soon.',
  },

  maps: {
    // General Fatehpur, Dharamshala area pin (no invented street address).
    embedUrl:
      'https://maps.google.com/maps?q=Fatehpur%20Dharamshala%20Himachal%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Fatehpur+Dharamshala+Himachal+Pradesh',
  },

  socialLinks: [
    { label: 'Instagram', href: '#contact', placeholder: true },
    { label: 'Facebook', href: '#contact', placeholder: true },
    { label: 'Google Maps', href: 'https://www.google.com/maps/search/?api=1&query=Fatehpur+Dharamshala+Himachal+Pradesh', placeholder: false },
  ],
} as const;

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_momos_spread_1798678985334.jpg',
  alt: 'Freshly steamed momos rising with steam in a bamboo steamer beside spicy red chutney and hot soup at the Momos Center kitchen counter in Dharamshala',
};

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'steamed-momos',
    name: 'Steamed Momos',
    category: 'Momos',
    description:
      'Soft, hand-pleated dumplings filled with finely chopped seasoned vegetables, steamed fresh and served with our fiery tomato-garlic chutney.',
    priceInr: 60,
    servingNote: 'Per plate',
    styleMeta: 'Steamed · Fresh · Vegetarian',
    image: '/src/assets/images/menu_steamed_momos_1798678985461.jpg',
    alt: 'Eight freshly steamed hand-pleated vegetable momos on a matte cream plate with bright orange-red chili chutney and cilantro',
  },
  {
    id: 'fried-momos',
    name: 'Fried Momos',
    category: 'Momos',
    description:
      'Crispy golden-brown momos fried to a delicate crunch, paired with tangy red chili-garlic sauce, cool herb dip, and fresh spring onions.',
    priceInr: 80,
    servingNote: 'Per plate',
    styleMeta: 'Crispy · Golden · Vegetarian',
    image: '/src/assets/images/menu_fried_momos_1798678984956.jpg',
    alt: 'Golden crispy fried momos on a ceramic plate with chili-garlic dipping sauce, herb dip, lime wedge, and spring onions',
  },
  {
    id: 'samosa',
    name: 'Samosa',
    category: 'Snacks',
    description:
      'Flaky, blistered triangular pastry stuffed with warm spiced potatoes and green peas, served crisp with tamarind and mint-coriander chutneys.',
    priceInr: 20,
    servingNote: 'Per piece',
    styleMeta: 'Flaky · Classic · Vegetarian',
    image: '/src/assets/images/menu_samosa_1798678988039.jpg',
    alt: 'Crispy golden Indian samosas with spiced potato and green pea filling served alongside tamarind and green mint chutneys',
  },
  {
    id: 'hot-vegetable-soup',
    name: 'Hot Vegetable Soup',
    category: 'Soups',
    description:
      'Comforting clear broth simmered with garden carrots, cabbage, sweet corn, spring onions, and freshly cracked black pepper—ideal for cool Dharamshala evenings.',
    priceInr: 50,
    servingNote: 'Per bowl',
    styleMeta: 'Warm · Light · Vegetarian',
    image: '/src/assets/images/menu_hot_veg_soup_1798678987791.jpg',
    alt: 'Steaming hot clear vegetable soup in a matte brown ceramic bowl with carrots, cabbage, sweet corn, spring onions, and wooden spoon',
  },
  {
    id: 'special-soup',
    name: 'Special Soup',
    category: 'Soups',
    description:
      'Our rich, hearty house recipe with balanced heat and tang, finished with golden crispy noodles, fresh coriander sprigs, and warm chili oil.',
    priceInr: 70,
    servingNote: 'Per bowl',
    styleMeta: 'Rich · Spiced · House Special',
    image: '/src/assets/images/menu_special_soup_1798678986504.jpg',
    alt: 'Rich house special Himalayan spiced soup topped with crispy fried noodles, fresh coriander, sliced red chili, and chili oil in a stoneware bowl',
  },
];

export const WHY_VISIT_FEATURES = [
  {
    index: '01',
    title: 'Freshly Prepared Food',
    description:
      'Every batch of momos is steamed to order and samosas are fried crisp throughout the day so your plate always arrives piping hot.',
  },
  {
    index: '02',
    title: 'Delicious Quick Bites',
    description:
      'A focused menu of local favourites—steamed momos, fried momos, samosas, and comforting soups—served promptly without unnecessary waiting.',
  },
  {
    index: '03',
    title: 'Friendly Local Food Experience',
    description:
      'Warm hospitality rooted in the Fatehpur community, welcoming regulars, families, and travellers passing through Dharamshala.',
  },
  {
    index: '04',
    title: 'Convenient Location',
    description:
      'Easy to reach in the Fatehpur area near Dharamshala, making it an ideal stop for an evening snack or a quick meal while exploring.',
  },
] as const;

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-counter',
    title: 'At the Steaming Counter',
    caption: 'Multi-tier bamboo steamers running fresh with momos beside house chutney and warm soup.',
    category: 'Shop',
    image: '/src/assets/images/hero_momos_spread_1798678985334.jpg',
    alt: 'Momos Center kitchen counter with steaming bamboo basket, red chutney, and soup bowls in warm natural light',
    aspectClass: 'md:col-span-2 md:row-span-2 aspect-[16/10] md:aspect-auto md:h-full',
  },
  {
    id: 'gal-steamed',
    title: 'Hand-Pleated Steamed Momos',
    caption: 'Delicate wrappers folded carefully and served straight from the steamer.',
    category: 'Preparation',
    image: '/src/assets/images/menu_steamed_momos_1798678985461.jpg',
    alt: 'Close-up of freshly steamed hand-pleated momos served with spicy red chutney',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-fried',
    title: 'Golden Fried Momos',
    caption: 'Crisp on the outside, juicy inside, paired with two house dips.',
    category: 'Food',
    image: '/src/assets/images/menu_fried_momos_1798678984956.jpg',
    alt: 'Plate of crispy golden-brown fried momos with chili garlic sauce and herb dip',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-samosa',
    title: 'Fresh Crispy Samosas',
    caption: 'Spiced potato and green pea filling wrapped in flaky golden pastry.',
    category: 'Food',
    image: '/src/assets/images/menu_samosa_1798678988039.jpg',
    alt: 'Three flaky golden Indian samosas with tamarind and mint chutneys',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-veg-soup',
    title: 'Hot Vegetable Soup',
    caption: 'Clear mountain vegetable broth packed with crisp seasonal produce.',
    category: 'Preparation',
    image: '/src/assets/images/menu_hot_veg_soup_1798678987791.jpg',
    alt: 'Steaming clear vegetable soup bowl with diced carrots, cabbage, and sweet corn',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-special-soup',
    title: 'House Special Soup',
    caption: 'Spiced hot-and-sour comfort topped with crunchy fried noodles and chili oil.',
    category: 'Food',
    image: '/src/assets/images/menu_special_soup_1798678986504.jpg',
    alt: 'Momos Center Special Soup topped with crispy noodles and fresh coriander',
    aspectClass: 'md:col-span-2 aspect-[16/9] md:aspect-[21/9]',
  },
];
