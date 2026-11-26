import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import './Header.css';

/**
 * OzimizStroy — Luxury Jewelry House
 * Header.jsx: Interactive navigation bar, mega-menu, live command search (Ctrl+K),
 * VIP concierge popover, multi-currency/language switchers, and responsive mobile drawer.
 */

const ANNOUNCEMENTS = [
  {
    id: 'free-delivery',
    badge: 'VIP YETKAZIB BERISH',
    text: "O'zbekiston bo'ylab 3 000 000 so'mdan yuqori buyurtmalar uchun sug'urtalangan bepul kuryerlik xizmati",
    cta: 'Batafsil',
    target: 'delivery',
  },
  {
    id: 'assay-guarantee',
    badge: 'DAVLAT SERTIFIKATI',
    text: "Har bir 585 va 750 probali tilla buyumlar Davlat Asillik Palatasi muhri va GIA pasporti bilan taqdim etiladi",
    cta: 'Kafolat',
    target: 'certificate',
  },
  {
    id: 'installment',
    badge: '0% BO‘LIB TO‘LASH',
    text: "Nikoh uzuklari va kelin to'plamlarini 12 oygacha foizsiz muddatli to'lov asosida xarid qiling",
    cta: 'Katalogni ko‘rish',
    target: 'rings',
  },
  {
    id: 'showroom',
    badge: 'YANGI KOLLEKSIYA',
    text: '“Samarqand Nuri 2026” eksklyuziv brilyantlar to‘plami Toshkent va Samarqand butiklarida',
    cta: 'Kolleksiya',
    target: 'collections',
  },
];

const NAV_CATEGORIES = [
  {
    id: 'rings',
    label: 'Uzuklar',
    eyebrow: 'Zargarlik san’ati',
    description: 'Nikoh, unashtirish va kundalik nafis oltin hamda brilliant uzuklar.',
    featured: {
      title: 'Registon Solitaire',
      subtitle: '750 probali oq oltin • 0.75 ct GIA Brilliant',
      priceUZS: 18500000,
      badge: 'Eksklyuziv',
      accent: 'gold',
      categoryFilter: 'rings',
    },
    columns: [
      {
        heading: 'Uslublar bo‘yicha',
        links: [
          { label: 'Unashtirish uzuklari (Solitaire)', filter: 'rings', tag: 'Top' },
          { label: 'Juftlik nikoh uzuklari', filter: 'rings', tag: null },
          { label: 'Brilliant yo‘lakchali (Eternity)', filter: 'rings', tag: 'Yangi' },
          { label: 'Erkaklar muhrli uzuklari', filter: 'rings', tag: null },
          { label: 'Minimalist kundalik uzuklar', filter: 'rings', tag: null },
        ],
      },
      {
        heading: 'Metall va Proba',
        links: [
          { label: 'Sariq oltin 585 proba', filter: 'rings', purity: '585' },
          { label: 'Oq oltin 750 proba', filter: 'rings', purity: '750' },
          { label: 'Pushti (Rose) oltin 585', filter: 'rings', purity: '585' },
          { label: 'Platina 950 proba', filter: 'rings', purity: '950' },
          { label: 'Rodiy qoplamali kumush 925', filter: 'rings', purity: '925' },
        ],
      },
    ],
  },
  {
    id: 'necklaces',
    label: 'Marjon va Zanjirlar',
    eyebrow: 'Bo‘yin bezaklari',
    description: 'Italiya uslubidagi qo‘lda to‘qilgan zanjirlar va qimmatbaho toshli kulonlar.',
    featured: {
      title: 'Buxoro Marvarid',
      subtitle: '585 probali sariq oltin • Tabiiy Akoya marvaridi',
      priceUZS: 9400000,
      badge: 'Bestseller',
      accent: 'pearl',
      categoryFilter: 'necklaces',
    },
    columns: [
      {
        heading: 'To‘qilish turlari',
        links: [
          { label: 'Bismark klassik zanjirlari', filter: 'necklaces', tag: 'Klassik' },
          { label: 'Singapur va Rolo nozik zanjirlar', filter: 'necklaces', tag: null },
          { label: 'Brilliantli kulon va podveskalar', filter: 'necklaces', tag: 'Yangi' },
          { label: 'Ismlar va harfli maxsus kulonlar', filter: 'necklaces', tag: 'Buyurtma' },
          { label: 'Tabiiy marvarid marjonlar', filter: 'necklaces', tag: null },
        ],
      },
      {
        heading: 'Uzunlik va Vazn',
        links: [
          { label: 'Choker (38 – 42 sm)', filter: 'necklaces' },
          { label: 'Klassik (45 – 50 sm)', filter: 'necklaces' },
          { label: 'Uzun oqshom marjonlari (55+ sm)', filter: 'necklaces' },
          { label: 'Og‘ir vaznli zanjirlar (15g+)', filter: 'necklaces' },
        ],
      },
    ],
  },
  {
    id: 'earrings',
    label: 'Sirg‘alar',
    eyebrow: 'Nafis jilo',
    description: 'Har bir yuz tuzilishiga mos keluvchi ingliz qulfli va puset sirg‘alar.',
    featured: {
      title: 'Afrosiyob Halqalari',
      subtitle: '585 pushti oltin • 24 dona brilliant qirra',
      priceUZS: 7200000,
      badge: '-12%',
      accent: 'rose',
      categoryFilter: 'earrings',
    },
    columns: [
      {
        heading: 'Modellar',
        links: [
          { label: 'Puset (gvozdik) sirg‘alar', filter: 'earrings', tag: 'Ommabop' },
          { label: 'Ingliz qulfli klassik sirg‘alar', filter: 'earrings', tag: null },
          { label: 'Kongo halqa sirg‘alar', filter: 'earrings', tag: null },
          { label: 'Oqshom osma (Chandelier) sirg‘alar', filter: 'earrings', tag: 'VIP' },
        ],
      },
      {
        heading: 'Qimmatbaho toshlar',
        links: [
          { label: 'Yoqut (Rubin) va Zumrad', filter: 'earrings' },
          { label: 'Ko‘k Sapfir toshli', filter: 'earrings' },
          { label: 'Toza GIA Brilliant', filter: 'earrings' },
          { label: 'Toshsiz sayqallangan oltin', filter: 'earrings' },
        ],
      },
    ],
  },
  {
    id: 'bracelets',
    label: 'Bilaguzuk & Soatlar',
    eyebrow: 'Bilak hashamati',
    description: 'Tennis bilaguzuklar, qattiq bangle shakllari va oltin korpusli soatlar.',
    featured: {
      title: 'Temuriy Tennis',
      subtitle: '750 probali oltin • 3.20 ct umumiy brilliant',
      priceUZS: 24900000,
      badge: 'Cheklangan',
      accent: 'obsidian',
      categoryFilter: 'bracelets',
    },
    columns: [
      {
        heading: 'Bilaguzuklar',
        links: [
          { label: 'Brilliant Tennis bilaguzuklar', filter: 'bracelets', tag: 'Premium' },
          { label: 'Qattiq Bangle bilaguzuklar', filter: 'bracelets', tag: null },
          { label: 'Qizil ip va oltin tumorlar', filter: 'bracelets', tag: 'Sovg‘a' },
          { label: 'Erkaklar oltin & charm bilaguzuklari', filter: 'bracelets', tag: null },
        ],
      },
      {
        heading: 'Zargarlik Soatlari',
        links: [
          { label: 'Ayollar oltin korpusli soatlari', filter: 'watches', tag: 'Yangi' },
          { label: 'Erkaklar Shveytsariya mexanizmli', filter: 'watches', tag: null },
          { label: 'Soat va bilaguzuk dueti', filter: 'watches', tag: null },
        ],
      },
    ],
  },
  {
    id: 'sets',
    label: 'To‘plamlar',
    eyebrow: 'Kelin va Tantana',
    description: 'To‘y, yubiley va unutilmas kunlar uchun uyg‘unlashtirilgan zargarlik ansambllari.',
    featured: {
      title: 'Malika Kelin Ansambli',
      subtitle: 'Uzuk + Sirg‘a + Marjon + Bilaguzuk (585 Oltin)',
      priceUZS: 31500000,
      badge: 'To‘plam -15%',
      accent: 'gold',
      categoryFilter: 'sets',
    },
    columns: [
      {
        heading: 'Maxsus To‘plamlar',
        links: [
          { label: 'Kelin sep to‘plamlari (4 qismli)', filter: 'sets', tag: 'Top' },
          { label: 'Oqshom bazm komplektlari', filter: 'sets', tag: null },
          { label: 'Onalar uchun klassik to‘plamlar', filter: 'sets', tag: null },
          { label: 'Sertifikatlangan 999.9 quyma oltin', filter: 'sets', tag: 'Investitsiya' },
        ],
      },
      {
        heading: 'Xizmatlar',
        links: [
          { label: 'Individual eskiz bo‘yicha yasash', filter: 'custom' },
          { label: 'Lazerli gravirovka (bepul)', filter: 'custom' },
          { label: 'Eski oltinni yangisiga almashtirish', filter: 'trade-in' },
        ],
      },
    ],
  },
];

const BOUTIQUE_LOCATIONS = [
  {
    city: 'Toshkent (Flagman)',
    address: 'Amir Temur shoh ko‘chasi, 45-uy (C1)',
    hours: 'Har kuni: 10:00 – 21:00',
    phone: '+998 71 200 88 99',
  },
  {
    city: 'Toshkent (Chorsu)',
    address: 'Zargarlik markazi, 2-qavat, 14-butik',
    hours: 'Sesh – Yak: 09:30 – 19:30',
    phone: '+998 90 955 77 44',
  },
  {
    city: 'Samarqand',
    address: 'Mirzo Ulug‘bek ko‘chasi, 18-A',
    hours: 'Har kuni: 10:00 – 20:00',
    phone: '+998 66 233 55 11',
  },
];

const TRENDING_SEARCHES = [
  'Brilliant uzuk',
  '585 zanjir',
  'Kelin to‘plami',
  'Oq oltin sirg‘a',
  'Erkaklar soati',
  '999 quyma',
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Yangi 2026 Samarqand kolleksiyasi',
    desc: '750 probali oq oltin uzuklarga oldindan buyurtma ochildi.',
    time: '15 daqiqa oldin',
    unread: true,
  },
  {
    id: 'n2',
    title: 'VIP Bonus: +500 000 so‘m keshbek',
    desc: 'Birinchi onlayn xaridingizda maxsus promo ballar taqdim etiladi.',
    time: '2 soat oldin',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Bepul o‘lcham to‘g‘irlash xizmati',
    desc: 'OzimizStroy butiklarida barcha uzuklarga umrbod servis.',
    time: 'Kecha',
    unread: false,
  },
];

const QUICK_SAMPLE_PRODUCTS = [
  {
    id: 'oz-101',
    name: 'Registon Solitaire Brilliant Uzuk',
    category: 'rings',
    purity: '750 Oq oltin',
    priceUZS: 18500000,
    badge: 'GIA',
  },
  {
    id: 'oz-102',
    name: 'Buxoro Bismark Oltin Zanjiri',
    category: 'necklaces',
    purity: '585 Sariq oltin',
    priceUZS: 11200000,
    badge: 'Hit',
  },
  {
    id: 'oz-103',
    name: 'Afrosiyob Brilliant Puset Sirg‘asi',
    category: 'earrings',
    purity: '585 Pushti oltin',
    priceUZS: 7200000,
    badge: '-12%',
  },
  {
    id: 'oz-104',
    name: 'Temuriy Tennis Bilaguzugi',
    category: 'bracelets',
    purity: '750 Oltin',
    priceUZS: 24900000,
    badge: 'VIP',
  },
  {
    id: 'oz-105',
    name: 'Malika 4 Qismli Kelin To‘plami',
    category: 'sets',
    purity: '585 Sariq oltin',
    priceUZS: 31500000,
    badge: 'To‘plam',
  },
];

const USD_RATE = 12850;

function formatPrice(amountUZS, currency = 'UZS') {
  if (currency === 'USD') {
    const usd = amountUZS / USD_RATE;
    return `$${usd.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  }
  return `${Number(amountUZS || 0).toLocaleString('uz-UZ').replace(/,/g, ' ')} so‘m`;
}

/**
 * Custom animated SVG emblem for OzimizStroy Jewelry House
 */
function BrandEmblem() {
  return (
    <motion.svg
      className="oz-brand-svg"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      whileHover={{ rotate: 180 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ozGoldGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f7e39c" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#9c7316" />
        </linearGradient>
      </defs>
      <polygon
        points="24,3 42,16 36,42 12,42 6,16"
        stroke="url(#ozGoldGrad)"
        strokeWidth="1.8"
        fill="rgba(212, 175, 55, 0.08)"
      />
      <polygon
        points="24,9 35,18 24,39 13,18"
        stroke="url(#ozGoldGrad)"
        strokeWidth="1.4"
        fill="rgba(212, 175, 55, 0.14)"
      />
      <line x1="6" y1="16" x2="42" y2="16" stroke="url(#ozGoldGrad)" strokeWidth="1.2" />
      <line x1="24" y1="3" x2="24" y2="39" stroke="url(#ozGoldGrad)" strokeWidth="1" opacity="0.7" />
      <circle cx="24" cy="16" r="2.4" fill="#f7e39c" />
    </motion.svg>
  );
}

/**
 * Shared SVG wrapper to keep icon markup DRY
 */
function SvgIcon({ children, fill = 'none', strokeWidth = 1.85 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const Icons = {
  Search: () => <SvgIcon><circle cx="11" cy="11" r="7.5" /><path d="m20 20-3.8-3.8" /></SvgIcon>,
  Heart: ({ filled }) => (
    <SvgIcon fill={filled ? 'currentColor' : 'none'}>
      <path d="M19.5 12.6 12 20l-7.5-7.4A4.9 4.9 0 0 1 11.4 5.7l.6.7.6-.7a4.9 4.9 0 0 1 6.9 6.9Z" />
    </SvgIcon>
  ),
  Bag: () => <SvgIcon><path d="M6 8h12l1 12H5L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></SvgIcon>,
  User: () => <SvgIcon><circle cx="12" cy="8" r="4" /><path d="M4.5 20a7.5 7.5 0 0 1 15 0" /></SvgIcon>,
  Bell: () => <SvgIcon><path d="M6 10a6 6 0 1 1 12 0c0 4.5 2 6 2 6H4s2-1.5 2-6Z" /><path d="M10 19a2 2 0 0 0 4 0" /></SvgIcon>,
  MapPin: () => <SvgIcon><path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 1 1 13 0c0 5.2-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.2" /></SvgIcon>,
  Phone: () => <SvgIcon><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></SvgIcon>,
  ChevronDown: () => <SvgIcon strokeWidth={1.9}><path d="m6 9 6 6 6-6" /></SvgIcon>,
  ChevronRight: () => <SvgIcon strokeWidth={1.9}><path d="m9 6 6 6-6 6" /></SvgIcon>,
  Close: () => <SvgIcon strokeWidth={1.9}><path d="M18 6 6 18M6 6l12 12" /></SvgIcon>,
  Sun: () => (
    <SvgIcon>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4" />
    </SvgIcon>
  ),
  Moon: () => <SvgIcon><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" /></SvgIcon>,
  Sparkle: () => <SvgIcon><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /></SvgIcon>,
  Menu: () => <SvgIcon strokeWidth={1.9}><path d="M3 7h18M3 12h14M3 17h18" /></SvgIcon>,
};

export default function Header({
  cartItems = [],
  wishlistIds = [],
  activeCategory = 'all',
  onSelectCategory = () => {},
  onOpenCart = () => {},
  onOpenWishlist = () => {},
  onOpenAuth = () => {},
  onNavigate = () => {},
  searchQuery = '',
  onSearchChange = () => {},
  currency = 'UZS',
  onCurrencyChange = () => {},
  language = 'uz',
  onLanguageChange = () => {},
  theme = 'dark',
  onToggleTheme = () => {},
  products = QUICK_SAMPLE_PRODUCTS,
  onQuickViewProduct = () => {},
  user = null,
}) {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [recentSearches, setRecentSearches] = useState(['Brilliant uzuk', '585 zanjir']);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState('rings');
  const [activePopover, setActivePopover] = useState(null); // 'boutiques' | 'notifications' | 'account'
  const [notifications, setNotifications] = useState(DEFAULT_NOTIFICATIONS);
  const [phoneCopied, setPhoneCopied] = useState(false);

  const headerRef = useRef(null);
  const searchInputRef = useRef(null);
  const megaMenuTimerRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // Sync external searchQuery
  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  // Sticky glassmorphism on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-rotate luxury announcement ticker
  useEffect(() => {
    if (tickerPaused || !showAnnouncement) return undefined;
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5200);
    return () => clearInterval(interval);
  }, [tickerPaused, showAnnouncement]);

  // Keyboard shortcuts: Ctrl+K / Cmd+K opens search, Escape closes overlays
  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
        setActiveMegaMenu(null);
        setActivePopover(null);
      } else if (event.key === 'Escape') {
        setSearchOpen(false);
        setActiveMegaMenu(null);
        setActivePopover(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Focus search input when overlay opens
  useEffect(() => {
    if (searchOpen) {
      const id = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 90);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [searchOpen]);

  // Lock body scroll when mobile drawer or search modal is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Click outside closes popovers & mega-menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveMegaMenu(null);
        setActivePopover(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0),
    [cartItems]
  );

  const cartSubtotalUZS = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + (item.priceUZS || item.price || 0) * (item.quantity || 1),
        0
      ),
    [cartItems]
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const searchResults = useMemo(() => {
    const q = localSearch.trim().toLowerCase();
    const list = products && products.length > 0 ? products : QUICK_SAMPLE_PRODUCTS;
    if (!q) return list.slice(0, 4);
    return list
      .filter((item) => {
        const hay = `${item.name || ''} ${item.category || ''} ${item.purity || ''} ${
          item.stone || ''
        }`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 6);
  }, [localSearch, products]);

  const handleMegaEnter = useCallback((catId) => {
    if (megaMenuTimerRef.current) clearTimeout(megaMenuTimerRef.current);
    setActiveMegaMenu(catId);
    setActivePopover(null);
  }, []);

  const handleMegaLeave = useCallback(() => {
    megaMenuTimerRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 160);
  }, []);

  const handleCategoryPick = useCallback(
    (categoryId, extra = {}) => {
      onSelectCategory(categoryId, extra);
      onNavigate('catalog');
      setActiveMegaMenu(null);
      setMobileMenuOpen(false);
    },
    [onSelectCategory, onNavigate]
  );

  const handleSearchInput = (e) => {
    const val = e.target.value;
    setLocalSearch(val);
    onSearchChange(val);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const cleaned = localSearch.trim();
    if (cleaned) {
      setRecentSearches((prev) => [cleaned, ...prev.filter((x) => x !== cleaned)].slice(0, 5));
    }
    onSearchChange(cleaned);
    onNavigate('catalog');
    setSearchOpen(false);
  };

  const handleCopyConcierge = async () => {
    const phone = '+998 71 200 88 99';
    try {
      await navigator.clipboard.writeText(phone);
      setPhoneCopied(true);
      setTimeout(() => setPhoneCopied(false), 2200);
    } catch {
      setPhoneCopied(true);
      setTimeout(() => setPhoneCopied(false), 2200);
    }
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const currentMegaData = useMemo(
    () => NAV_CATEGORIES.find((cat) => cat.id === activeMegaMenu) || null,
    [activeMegaMenu]
  );

  const currentAnnouncement = ANNOUNCEMENTS[tickerIndex];

  return (
    <header
      ref={headerRef}
      className={`oz-header ${isScrolled ? 'oz-header--scrolled' : ''} ${
        theme === 'light' ? 'oz-header--light' : ''
      }`}
      data-theme={theme}
    >
      {/* 1. Top Luxury Announcement Bar */}
      <AnimatePresence initial={false}>
        {showAnnouncement && (
          <motion.div
            className="oz-announcement-bar"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onMouseEnter={() => setTickerPaused(true)}
            onMouseLeave={() => setTickerPaused(false)}
          >
            <div className="oz-container oz-announcement-inner">
              <button
                type="button"
                className="oz-ticker-nav"
                onClick={() =>
                  setTickerIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
                }
                aria-label="Oldingi e'lon"
              >
                ‹
              </button>

              <div className="oz-ticker-stage" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentAnnouncement.id}
                    className="oz-ticker-slide"
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="oz-ticker-badge">{currentAnnouncement.badge}</span>
                    <span className="oz-ticker-text">{currentAnnouncement.text}</span>
                    <button
                      type="button"
                      className="oz-ticker-cta"
                      onClick={() => handleCategoryPick(currentAnnouncement.target)}
                    >
                      {currentAnnouncement.cta} →
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="oz-ticker-controls">
                <button
                  type="button"
                  className="oz-ticker-nav"
                  onClick={() => setTickerIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
                  aria-label="Keyingi e'lon"
                >
                  ›
                </button>
                <button
                  type="button"
                  className="oz-ticker-close"
                  onClick={() => setShowAnnouncement(false)}
                  aria-label="E'lonlar panelini yopish"
                >
                  <Icons.Close />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Utility Bar: Boutiques, Concierge, Currency, Language & Theme */}
      <div className="oz-utility-bar">
        <div className="oz-container oz-utility-inner">
          <div className="oz-utility-left">
            <div className="oz-popover-anchor">
              <button
                type="button"
                className={`oz-utility-btn ${activePopover === 'boutiques' ? 'is-active' : ''}`}
                onClick={() =>
                  setActivePopover((prev) => (prev === 'boutiques' ? null : 'boutiques'))
                }
                aria-expanded={activePopover === 'boutiques'}
              >
                <span className="oz-icon-sm">
                  <Icons.MapPin />
                </span>
                <span>Butiklarimiz: Toshkent • Samarqand</span>
                <span className="oz-chevron-xs">
                  <Icons.ChevronDown />
                </span>
              </button>

              <AnimatePresence>
                {activePopover === 'boutiques' && (
                  <motion.div
                    className="oz-popover-panel oz-boutiques-popover"
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="oz-popover-header">
                      <h4>OzimizStroy Rasmiy Butiklari</h4>
                      <span className="oz-status-pill">Ochiq</span>
                    </div>
                    <div className="oz-boutique-list">
                      {BOUTIQUE_LOCATIONS.map((loc) => (
                        <div key={loc.city} className="oz-boutique-item">
                          <div className="oz-boutique-city">{loc.city}</div>
                          <div className="oz-boutique-addr">{loc.address}</div>
                          <div className="oz-boutique-meta">
                            <span>{loc.hours}</span>
                            <span>{loc.phone}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              className="oz-utility-btn oz-concierge-btn"
              onClick={handleCopyConcierge}
              title="VIP Konsyerj raqamini nusxalash"
            >
              <span className="oz-icon-sm">
                <Icons.Phone />
              </span>
              <span>VIP Konsyerj: +998 71 200 88 99</span>
              {phoneCopied && (
                <motion.span
                  className="oz-copied-tag"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  Nusxalandi ✓
                </motion.span>
              )}
            </button>
          </div>

          <div className="oz-utility-right">
            <div className="oz-segmented" role="group" aria-label="Valyuta tanlash">
              {['UZS', 'USD'].map((cur) => (
                <button
                  key={cur}
                  type="button"
                  className={`oz-seg-btn ${currency === cur ? 'is-active' : ''}`}
                  onClick={() => onCurrencyChange(cur)}
                >
                  {cur}
                </button>
              ))}
            </div>

            <div className="oz-segmented" role="group" aria-label="Til tanlash">
              {[
                { code: 'uz', label: 'O‘Z' },
                { code: 'ru', label: 'RU' },
                { code: 'en', label: 'EN' },
              ].map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  className={`oz-seg-btn ${language === lang.code ? 'is-active' : ''}`}
                  onClick={() => onLanguageChange(lang.code)}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="oz-theme-toggle"
              onClick={onToggleTheme}
              aria-label="Mavzuni o‘zgartirish"
              title={theme === 'dark' ? 'Yorug‘ rejim' : 'Tungi hashamatli rejim'}
            >
              <span className="oz-icon-sm">
                {theme === 'dark' ? <Icons.Sun /> : <Icons.Moon />}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Main Sticky Navigation Bar */}
      <div className="oz-main-nav-wrap" onMouseLeave={handleMegaLeave}>
        <div className="oz-container oz-main-nav">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            className="oz-mobile-toggle"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Menyuni ochish"
          >
            <Icons.Menu />
          </button>

          {/* Brand Logo */}
          <a
            href="#top"
            className="oz-brand"
            onClick={(e) => {
              e.preventDefault();
              handleCategoryPick('all');
              onNavigate('home');
            }}
          >
            <BrandEmblem />
            <div className="oz-brand-text">
              <span className="oz-brand-name">
                Ozimiz<span>Stroy</span>
              </span>
              <span className="oz-brand-sub">ZARGARLIK UYI • EST. 2016</span>
            </div>
          </a>

          {/* Primary Desktop Categories */}
          <nav className="oz-desktop-nav" aria-label="Asosiy katalog">
            <button
              type="button"
              className={`oz-nav-link ${activeCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => handleCategoryPick('all')}
              onMouseEnter={() => setActiveMegaMenu(null)}
            >
              <span>Barchasi</span>
              {activeCategory === 'all' && (
                <motion.span layoutId="ozNavUnderline" className="oz-nav-underline" />
              )}
            </button>

            {NAV_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id || activeMegaMenu === cat.id;
              return (
                <div
                  key={cat.id}
                  className="oz-nav-item"
                  onMouseEnter={() => handleMegaEnter(cat.id)}
                >
                  <button
                    type="button"
                    className={`oz-nav-link ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleCategoryPick(cat.id)}
                    aria-expanded={activeMegaMenu === cat.id}
                  >
                    <span>{cat.label}</span>
                    <span className={`oz-nav-caret ${activeMegaMenu === cat.id ? 'is-rotated' : ''}`}>
                      <Icons.ChevronDown />
                    </span>
                    {activeCategory === cat.id && (
                      <motion.span layoutId="ozNavUnderline" className="oz-nav-underline" />
                    )}
                  </button>
                </div>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="oz-actions">
            {/* Search Pill Trigger */}
            <button
              type="button"
              className="oz-search-trigger"
              onClick={() => {
                setSearchOpen(true);
                setActiveMegaMenu(null);
                setActivePopover(null);
              }}
              aria-label="Qidiruvni ochish"
            >
              <span className="oz-icon-md">
                <Icons.Search />
              </span>
              <span className="oz-search-placeholder">Uzuk, 585 zanjir...</span>
              <kbd className="oz-kbd">Ctrl K</kbd>
            </button>

            {/* Notifications Bell */}
            <div className="oz-popover-anchor oz-hide-xs">
              <button
                type="button"
                className={`oz-icon-btn ${activePopover === 'notifications' ? 'is-active' : ''}`}
                onClick={() =>
                  setActivePopover((prev) => (prev === 'notifications' ? null : 'notifications'))
                }
                aria-label="Bildirishnomalar"
              >
                <Icons.Bell />
                {unreadCount > 0 && <span className="oz-dot-ping" />}
              </button>

              <AnimatePresence>
                {activePopover === 'notifications' && (
                  <motion.div
                    className="oz-popover-panel oz-notif-popover"
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="oz-popover-header">
                      <h4>Bildirishnomalar ({unreadCount})</h4>
                      <button
                        type="button"
                        className="oz-text-action"
                        onClick={markAllNotificationsRead}
                      >
                        Barchasini o‘qish
                      </button>
                    </div>
                    <div className="oz-notif-list">
                      {notifications.map((item) => (
                        <div
                          key={item.id}
                          className={`oz-notif-item ${item.unread ? 'is-unread' : ''}`}
                        >
                          <div className="oz-notif-title">
                            <span>{item.title}</span>
                            {item.unread && <span className="oz-unread-dot" />}
                          </div>
                          <p>{item.desc}</p>
                          <span className="oz-notif-time">{item.time}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* VIP Account Popover */}
            <div className="oz-popover-anchor oz-hide-xs">
              <button
                type="button"
                className={`oz-icon-btn ${activePopover === 'account' ? 'is-active' : ''}`}
                onClick={() =>
                  setActivePopover((prev) => (prev === 'account' ? null : 'account'))
                }
                aria-label="Shaxsiy kabinet"
              >
                <Icons.User />
              </button>

              <AnimatePresence>
                {activePopover === 'account' && (
                  <motion.div
                    className="oz-popover-panel oz-account-popover"
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="oz-account-card">
                      <div className="oz-account-avatar">
                        {user?.name ? user.name.charAt(0).toUpperCase() : 'O'}
                      </div>
                      <div>
                        <div className="oz-account-name">
                          {user?.name || 'OzimizStroy Club'}
                        </div>
                        <div className="oz-account-tier">
                          {user?.tier || 'Gold A’zolik • 5% Keshbek'}
                        </div>
                      </div>
                    </div>
                    <div className="oz-account-links">
                      <button type="button" onClick={() => { onOpenAuth(); setActivePopover(null); }}>
                        {user ? 'Profil va Buyurtmalar' : 'Kirish / Ro‘yxatdan o‘tish'}
                      </button>
                      <button type="button" onClick={() => { onOpenWishlist(); setActivePopover(null); }}>
                        Saqlangan buyumlar ({wishlistIds.length})
                      </button>
                      <button type="button" onClick={() => { handleCategoryPick('custom'); setActivePopover(null); }}>
                        Individual zargar buyurtmasi
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist Button */}
            <motion.button
              type="button"
              className="oz-icon-btn"
              onClick={onOpenWishlist}
              whileTap={{ scale: 0.92 }}
              aria-label={`Tanlanganlar (${wishlistIds.length})`}
            >
              <Icons.Heart filled={wishlistIds.length > 0} />
              <AnimatePresence>
                {wishlistIds.length > 0 && (
                  <motion.span
                    key={wishlistIds.length}
                    className="oz-badge"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                  >
                    {wishlistIds.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Cart Button with Subtotal */}
            <motion.button
              type="button"
              className="oz-cart-btn"
              onClick={onOpenCart}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              aria-label={`Savat (${cartCount})`}
            >
              <span className="oz-cart-icon">
                <Icons.Bag />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      className="oz-badge oz-badge--gold"
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 480, damping: 22 }}
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
              <span className="oz-cart-meta">
                <span className="oz-cart-label">Savat</span>
                <span className="oz-cart-total">
                  {cartCount > 0 ? formatPrice(cartSubtotalUZS, currency) : 'Bo‘sh'}
                </span>
              </span>
            </motion.button>
          </div>
        </div>

        {/* 4. Interactive Desktop Mega-Menu */}
        <AnimatePresence>
          {currentMegaData && (
            <motion.div
              className="oz-mega-menu"
              onMouseEnter={() => {
                if (megaMenuTimerRef.current) clearTimeout(megaMenuTimerRef.current);
              }}
              onMouseLeave={handleMegaLeave}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="oz-container oz-mega-grid">
                <div className="oz-mega-intro">
                  <span className="oz-mega-eyebrow">
                    <Icons.Sparkle />
                    {currentMegaData.eyebrow}
                  </span>
                  <h3>{currentMegaData.label}</h3>
                  <p>{currentMegaData.description}</p>
                  <button
                    type="button"
                    className="oz-mega-all-btn"
                    onClick={() => handleCategoryPick(currentMegaData.id)}
                  >
                    Barcha {currentMegaData.label.toLowerCase()}ni ko‘rish
                    <Icons.ChevronRight />
                  </button>
                </div>

                <div className="oz-mega-columns">
                  {currentMegaData.columns.map((col) => (
                    <div key={col.heading} className="oz-mega-col">
                      <h5>{col.heading}</h5>
                      <ul>
                        {col.links.map((lnk) => (
                          <li key={lnk.label}>
                            <button
                              type="button"
                              onClick={() =>
                                handleCategoryPick(lnk.filter, { purity: lnk.purity || null })
                              }
                            >
                              <span>{lnk.label}</span>
                              {lnk.tag && <span className="oz-mega-tag">{lnk.tag}</span>}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div
                  className={`oz-mega-feature oz-mega-feature--${currentMegaData.featured.accent}`}
                >
                  <span className="oz-feature-badge">{currentMegaData.featured.badge}</span>
                  <div className="oz-feature-visual" aria-hidden="true">
                    <div className="oz-gem-ring" />
                    <div className="oz-gem-core" />
                  </div>
                  <div className="oz-feature-body">
                    <h4>{currentMegaData.featured.title}</h4>
                    <p>{currentMegaData.featured.subtitle}</p>
                    <div className="oz-feature-footer">
                      <span className="oz-feature-price">
                        {formatPrice(currentMegaData.featured.priceUZS, currency)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCategoryPick(currentMegaData.featured.categoryFilter)}
                      >
                        Tanlash →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress Luxury Line */}
        <motion.div className="oz-scroll-progress" style={{ scaleX: smoothProgress }} />
      </div>

      {/* 5. Live Command Search Overlay (Ctrl+K) */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="oz-search-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSearchOpen(false);
            }}
          >
            <motion.div
              className="oz-search-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Zargarlik buyumlarini qidirish"
              initial={{ opacity: 0, y: -24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <form className="oz-search-form" onSubmit={handleSearchSubmit}>
                <span className="oz-search-icon-lg">
                  <Icons.Search />
                </span>
                <input
                  ref={searchInputRef}
                  type="text"
                  value={localSearch}
                  onChange={handleSearchInput}
                  placeholder="Uzuk, 750 oq oltin, brilliant, bilaguzuk qidiring..."
                />
                {localSearch && (
                  <button
                    type="button"
                    className="oz-search-clear"
                    onClick={() => {
                      setLocalSearch('');
                      onSearchChange('');
                      searchInputRef.current?.focus();
                    }}
                  >
                    Tozalash
                  </button>
                )}
                <button
                  type="button"
                  className="oz-search-esc"
                  onClick={() => setSearchOpen(false)}
                >
                  ESC
                </button>
              </form>

              <div className="oz-search-body">
                <div className="oz-search-chips-row">
                  {recentSearches.length > 0 && (
                    <div className="oz-chip-group">
                      <span className="oz-chip-label">So‘nggi qidiruvlar:</span>
                      {recentSearches.map((term) => (
                        <button
                          key={term}
                          type="button"
                          className="oz-chip"
                          onClick={() => {
                            setLocalSearch(term);
                            onSearchChange(term);
                          }}
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="oz-chip-group">
                    <span className="oz-chip-label">Ommabop so‘rovlar:</span>
                    {TRENDING_SEARCHES.map((term) => (
                      <button
                        key={term}
                        type="button"
                        className="oz-chip oz-chip--gold"
                        onClick={() => {
                          setLocalSearch(term);
                          onSearchChange(term);
                        }}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="oz-search-results">
                  <div className="oz-results-head">
                    <span>
                      {localSearch.trim()
                        ? `Topilgan natijalar (${searchResults.length})`
                        : 'Tavsiya etilgan shoh asarlar'}
                    </span>
                    <button
                      type="button"
                      className="oz-text-action"
                      onClick={handleSearchSubmit}
                    >
                      Katalogda ko‘rish →
                    </button>
                  </div>

                  {searchResults.length === 0 ? (
                    <div className="oz-search-empty">
                      <p>“{localSearch}” bo‘yicha buyum topilmadi. Boshqa so‘z bilan urinib ko‘ring.</p>
                    </div>
                  ) : (
                    <div className="oz-results-grid">
                      {searchResults.map((prod) => (
                        <motion.button
                          key={prod.id}
                          type="button"
                          className="oz-result-card"
                          whileHover={{ y: -2 }}
                          onClick={() => {
                            onQuickViewProduct(prod);
                            setSearchOpen(false);
                          }}
                        >
                          <div className="oz-result-thumb">
                            <Icons.Sparkle />
                          </div>
                          <div className="oz-result-info">
                            <div className="oz-result-title">{prod.name}</div>
                            <div className="oz-result-meta">
                              <span>{prod.purity || '585 Oltin'}</span>
                              <span>•</span>
                              <strong>{formatPrice(prod.priceUZS || prod.price, currency)}</strong>
                            </div>
                          </div>
                          {prod.badge && <span className="oz-result-badge">{prod.badge}</span>}
                        </motion.button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="oz-mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileMenuOpen(false);
            }}
          >
            <motion.aside
              className="oz-mobile-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            >
              <div className="oz-mobile-head">
                <div className="oz-brand">
                  <BrandEmblem />
                  <div className="oz-brand-text">
                    <span className="oz-brand-name">
                      Ozimiz<span>Stroy</span>
                    </span>
                    <span className="oz-brand-sub">ZARGARLIK UYI</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="oz-icon-btn"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Menyuni yopish"
                >
                  <Icons.Close />
                </button>
              </div>

              <div className="oz-mobile-scroll">
                <button
                  type="button"
                  className="oz-mobile-all-btn"
                  onClick={() => handleCategoryPick('all')}
                >
                  Barcha Zargarlik Buyumlari
                </button>

                {NAV_CATEGORIES.map((cat) => {
                  const open = expandedMobileCat === cat.id;
                  return (
                    <div key={cat.id} className="oz-mobile-acc">
                      <button
                        type="button"
                        className="oz-mobile-acc-btn"
                        onClick={() => setExpandedMobileCat(open ? null : cat.id)}
                      >
                        <span>{cat.label}</span>
                        <span className={`oz-nav-caret ${open ? 'is-rotated' : ''}`}>
                          <Icons.ChevronDown />
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            className="oz-mobile-acc-body"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24 }}
                          >
                            {cat.columns.flatMap((col) => col.links).map((lnk) => (
                              <button
                                key={lnk.label}
                                type="button"
                                className="oz-mobile-sublink"
                                onClick={() =>
                                  handleCategoryPick(lnk.filter, { purity: lnk.purity || null })
                                }
                              >
                                {lnk.label}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}

                <div className="oz-mobile-prefs">
                  <div className="oz-mobile-pref-row">
                    <span>Valyuta</span>
                    <div className="oz-segmented">
                      {['UZS', 'USD'].map((cur) => (
                        <button
                          key={cur}
                          type="button"
                          className={`oz-seg-btn ${currency === cur ? 'is-active' : ''}`}
                          onClick={() => onCurrencyChange(cur)}
                        >
                          {cur}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="oz-mobile-pref-row">
                    <span>Til</span>
                    <div className="oz-segmented">
                      {['uz', 'ru', 'en'].map((lang) => (
                        <button
                          key={lang}
                          type="button"
                          className={`oz-seg-btn ${language === lang ? 'is-active' : ''}`}
                          onClick={() => onLanguageChange(lang)}
                        >
                          {lang.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="oz-mobile-footer">
                  <button
                    type="button"
                    className="oz-mobile-cta"
                    onClick={() => {
                      onOpenAuth();
                      setMobileMenuOpen(false);
                    }}
                  >
                    <Icons.User />
                    <span>{user ? user.name : 'VIP Kabinetga kirish'}</span>
                  </button>
                  <p className="oz-mobile-phone">VIP Konsyerj: +998 71 200 88 99</p>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
