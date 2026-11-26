import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import './App.css';

/**
 * OzimizStroy — Luxury Jewelry House (Zargarlik Uyi)
 * App.jsx: Complete flagship storefront orchestrating hero showcase, bento collections,
 * live catalog filtering/sorting, interactive 0% installment & ring-size calculator,
 * atelier timeline, client reviews, shopping bag drawer, wishlist, compare table,
 * quick-view modal, and VIP custom-order authentication modal.
 */

const USD_RATE = 12850;

const JEWELRY_CATALOG = [
  {
    id: 'oz-101',
    sku: 'OZ-RG-750-01',
    name: 'Registon Solitaire Brilliant Uzuk',
    category: 'rings',
    categoryLabel: 'Unashtirish uzugi',
    purity: '750',
    weightGrams: 4.85,
    stone: '0.75 ct GIA Brilliant (VVS1 / E)',
    certificate: 'GIA #64920184 • Davlat Asillik Muhri',
    priceUZS: 18500000,
    oldPriceUZS: 21200000,
    rating: 4.9,
    reviewsCount: 64,
    stock: 2,
    badge: 'Eksklyuziv',
    isNew: true,
    isBestseller: true,
    availableMetals: ['white', 'yellow', 'rose', 'platinum'],
    defaultMetal: 'white',
    sizes: ['16', '16.5', '17', '17.5', '18'],
    boutique: 'Toshkent (Amir Temur)',
    craftNote: 'Olti panjali klassik toj qismi brilliantga maksimal yorug‘lik jilosini beradi.',
  },
  {
    id: 'oz-102',
    sku: 'OZ-NK-585-02',
    name: 'Buxoro Bismark Oltin Zanjiri',
    category: 'necklaces',
    categoryLabel: 'Qo‘lda to‘qilgan zanjir',
    purity: '585',
    weightGrams: 18.4,
    stone: 'Toshsiz sayqallangan oltin',
    certificate: 'Davlat Asillik Palatasi #UZ-585-992',
    priceUZS: 14800000,
    oldPriceUZS: 16500000,
    rating: 4.9,
    reviewsCount: 51,
    stock: 4,
    badge: 'Bestseller',
    isNew: false,
    isBestseller: true,
    availableMetals: ['yellow', 'rose'],
    defaultMetal: 'yellow',
    sizes: ['45 sm', '50 sm', '55 sm'],
    boutique: 'Toshkent (Chorsu)',
    craftNote: 'Ikki qatorli mustahkam Bismark to‘qilishi va karabin qulfi bilan ishlangan.',
  },
  {
    id: 'oz-103',
    sku: 'OZ-ER-585-03',
    name: 'Afrosiyob Brilliant Puset Sirg‘asi',
    category: 'earrings',
    categoryLabel: 'Sirg‘alar',
    purity: '585',
    weightGrams: 3.15,
    stone: '0.40 ct Juft Brilliant (VS1)',
    certificate: 'GIA & Asillik Muhri',
    priceUZS: 7200000,
    oldPriceUZS: 8200000,
    rating: 4.8,
    reviewsCount: 39,
    stock: 5,
    badge: '-12%',
    isNew: true,
    isBestseller: false,
    availableMetals: ['rose', 'white', 'yellow'],
    defaultMetal: 'rose',
    sizes: ['Standart'],
    boutique: 'Samarqand (Registon)',
    craftNote: 'Kundalik va oqshom obrazlari uchun vintli xavfsiz qulfga ega nafis pusetlar.',
  },
  {
    id: 'oz-104',
    sku: 'OZ-BR-750-04',
    name: 'Temuriy Tennis Brilliant Bilaguzugi',
    category: 'bracelets',
    categoryLabel: 'Tennis bilaguzuk',
    purity: '750',
    weightGrams: 14.2,
    stone: '3.20 ct Tabiiy Brilliantlar (48 dona)',
    certificate: 'GIA #88412055 • VIP Pasport',
    priceUZS: 24900000,
    oldPriceUZS: null,
    rating: 5.0,
    reviewsCount: 27,
    stock: 1,
    badge: 'VIP Cheklangan',
    isNew: true,
    isBestseller: true,
    availableMetals: ['white', 'yellow', 'platinum'],
    defaultMetal: 'white',
    sizes: ['16 sm', '17 sm', '18 sm'],
    boutique: 'Toshkent (Amir Temur)',
    craftNote: 'Har bir katak alohida harakatlanuvchi sharnir asosida qo‘lda terilgan.',
  },
  {
    id: 'oz-105',
    sku: 'OZ-ST-585-05',
    name: 'Malika 4 Qismli Kelin Ansambli',
    category: 'sets',
    categoryLabel: 'Kelin sep to‘plami',
    purity: '585',
    weightGrams: 34.6,
    stone: '2.10 ct Brilliant & Akoya Marvarid',
    certificate: 'OzimizStroy Oltin Kafolat Pasporti',
    priceUZS: 31500000,
    oldPriceUZS: 37000000,
    rating: 5.0,
    reviewsCount: 73,
    stock: 2,
    badge: 'To‘plam -15%',
    isNew: true,
    isBestseller: true,
    availableMetals: ['yellow', 'white', 'rose'],
    defaultMetal: 'yellow',
    sizes: ['16.5', '17', '17.5', '18'],
    boutique: 'Toshkent (Amir Temur)',
    craftNote: 'Uzuk, sirg‘a, marjon va bilaguzukdan iborat to‘liq tantanali kelin kolleksiyasi.',
  },
  {
    id: 'oz-106',
    sku: 'OZ-WT-750-06',
    name: 'Ipak Yo‘li Oltin Xronograf Soati',
    category: 'watches',
    categoryLabel: 'Zargarlik soati',
    purity: '750',
    weightGrams: 62.0,
    stone: 'Sapfir shisha • Shveytsariya mexanizmi',
    certificate: 'Swiss Made + 750 Oltin Korpus',
    priceUZS: 42800000,
    oldPriceUZS: 46500000,
    rating: 4.9,
    reviewsCount: 18,
    stock: 1,
    badge: 'Shoh Asar',
    isNew: true,
    isBestseller: false,
    availableMetals: ['yellow', 'rose', 'white'],
    defaultMetal: 'yellow',
    sizes: ['38 mm', '41 mm'],
    boutique: 'Toshkent (Amir Temur)',
    craftNote: '50 metr suvga chidamli 18 karatli oltin korpus va safir orqa qopqoq.',
  },
  {
    id: 'oz-107',
    sku: 'OZ-RG-585-07',
    name: 'Chor Minor Zumrad & Brilliant Uzuk',
    category: 'rings',
    categoryLabel: 'Qimmatbaho toshli uzuk',
    purity: '585',
    weightGrams: 5.3,
    stone: '1.15 ct Tabiiy Kolumbiya Zumradi',
    certificate: 'Gemologik Xulosa #UZ-EM-311',
    priceUZS: 12900000,
    oldPriceUZS: 14400000,
    rating: 4.9,
    reviewsCount: 34,
    stock: 3,
    badge: 'Yangi',
    isNew: true,
    isBestseller: false,
    availableMetals: ['yellow', 'white'],
    defaultMetal: 'yellow',
    sizes: ['16', '16.5', '17', '18'],
    boutique: 'Buxoro (Ark Salon)',
    craftNote: 'Yashil zumrad atrofini 16 dona mayda brilliant halqasi o‘rab turadi.',
  },
  {
    id: 'oz-108',
    sku: 'OZ-NK-585-08',
    name: 'Xiva Akoya Marvarid Marjoni',
    category: 'necklaces',
    categoryLabel: 'Marjon va kulon',
    purity: '585',
    weightGrams: 11.7,
    stone: 'Tabiiy Yapon Akoya Marvaridi',
    certificate: 'Asillik Palatasi Muhri',
    priceUZS: 9400000,
    oldPriceUZS: null,
    rating: 4.8,
    reviewsCount: 29,
    stock: 6,
    badge: 'Klassika',
    isNew: false,
    isBestseller: true,
    availableMetals: ['yellow', 'rose'],
    defaultMetal: 'yellow',
    sizes: ['42 sm', '45 sm'],
    boutique: 'Samarqand (Registon)',
    craftNote: 'Silliq tabiiy marvaridlar va oltin qisqich bilan nafis uyg‘unlik.',
  },
  {
    id: 'oz-109',
    sku: 'OZ-ER-750-09',
    name: 'Samarqand Nuri Yoqut Osma Sirg‘asi',
    category: 'earrings',
    categoryLabel: 'Oqshom sirg‘alari',
    purity: '750',
    weightGrams: 6.4,
    stone: '1.60 ct Tabiiy Birma Yoquti',
    certificate: 'GIA & Asillik Muhri',
    priceUZS: 15600000,
    oldPriceUZS: 17900000,
    rating: 4.9,
    reviewsCount: 22,
    stock: 2,
    badge: 'VIP',
    isNew: true,
    isBestseller: false,
    availableMetals: ['white', 'rose', 'yellow'],
    defaultMetal: 'rose',
    sizes: ['Standart'],
    boutique: 'Toshkent (Amir Temur)',
    craftNote: 'Ingliz qulfli osma sirg‘a harakat paytida yoqut va brilliant jilosini ochadi.',
  },
  {
    id: 'oz-110',
    sku: 'OZ-RG-950-10',
    name: 'Shahrisabz Erkaklar Muhrli Uzugi',
    category: 'rings',
    categoryLabel: 'Erkaklar uzugi',
    purity: '950',
    weightGrams: 11.8,
    stone: 'Qora Oniks & 0.15 ct Brilliant',
    certificate: 'Platina 950 Rasmiy Pasport',
    priceUZS: 16400000,
    oldPriceUZS: null,
    rating: 4.8,
    reviewsCount: 31,
    stock: 3,
    badge: 'Erkaklar',
    isNew: false,
    isBestseller: false,
    availableMetals: ['platinum', 'white', 'yellow'],
    defaultMetal: 'platinum',
    sizes: ['19', '19.5', '20', '21'],
    boutique: 'Toshkent (Chorsu)',
    craftNote: 'Ichki qismi anatomik yumaloqlangan qulay va salobatli dizayn.',
  },
  {
    id: 'oz-111',
    sku: 'OZ-BR-585-11',
    name: 'Nafis Bangle Qattiq Bilaguzuk',
    category: 'bracelets',
    categoryLabel: 'Qattiq bilaguzuk',
    purity: '585',
    weightGrams: 9.8,
    stone: 'Brilliant yo‘lakcha (0.55 ct)',
    certificate: 'Asillik Palatasi Muhri',
    priceUZS: 10900000,
    oldPriceUZS: 12100000,
    rating: 4.7,
    reviewsCount: 44,
    stock: 5,
    badge: '-10%',
    isNew: false,
    isBestseller: true,
    availableMetals: ['rose', 'yellow', 'white'],
    defaultMetal: 'yellow',
    sizes: ['16 sm', '17 sm', '18 sm'],
    boutique: 'Samarqand (Registon)',
    craftNote: 'Yashirin tugmali qulfi bilan bilakda mustahkam va nozik o‘tiradi.',
  },
  {
    id: 'oz-112',
    sku: 'OZ-ST-999-12',
    name: 'OzimizStroy 999.9 Oltin Quyma (10g)',
    category: 'sets',
    categoryLabel: 'Investitsiya oltini',
    purity: '999.9',
    weightGrams: 10.0,
    stone: 'Sof bank oltini 999.9 proba',
    certificate: 'CertiCard Himoya Kapsulasi',
    priceUZS: 12200000,
    oldPriceUZS: null,
    rating: 5.0,
    reviewsCount: 95,
    stock: 8,
    badge: 'Investitsiya',
    isNew: false,
    isBestseller: true,
    availableMetals: ['yellow'],
    defaultMetal: 'yellow',
    sizes: ['10 g'],
    boutique: 'Toshkent (Amir Temur)',
    craftNote: 'Qayta sotib olish kafolatiga ega muhrlangan kapsuladagi sof oltin quyma.',
  },
];

const BENTO_COLLECTIONS = [
  {
    id: 'rings',
    title: 'Nikoh & Unashtirish',
    subtitle: 'GIA sertifikatli soliter va juftlik uzuklari',
    count: '140+ model',
    accent: 'gold',
  },
  {
    id: 'sets',
    title: 'Kelin Sep Ansambllari',
    subtitle: '4 qismli hashamatli to‘y va tantana to‘plamlari',
    count: '45+ to‘plam',
    accent: 'rose',
  },
  {
    id: 'necklaces',
    title: 'Zanjir & Kulonlar',
    subtitle: 'Italiya Bismark to‘qilishi va Akoya marvaridlari',
    count: '90+ buyum',
    accent: 'pearl',
  },
  {
    id: 'bracelets',
    title: 'Tennis Bilaguzuk & Soat',
    subtitle: '750 probali oltin va Shveytsariya mexanizmlari',
    count: '65+ model',
    accent: 'obsidian',
  },
];

const ATELIER_STEPS = [
  { step: '01', title: 'Individual Eskiz & Konsultatsiya', desc: 'Bosh zargarimiz mijoz didi va byudjetiga mos noyob dizayn eskizini chizadi.' },
  { step: '02', title: '3D CAD Modellashtirish', desc: 'Har bir millimetr, tosh balandligi va vazn raqamli modelda aniqlik bilan tekshiriladi.' },
  { step: '03', title: 'Gemologik Tosh Saralash', desc: 'Faqat GIA sertifikatiga ega VVS/VS toifali tabiiy brilliant va qimmatbaho toshlar tanlanadi.' },
  { step: '04', title: 'Qo‘l Sayqali & Asillik Muhri', desc: 'Buyum ustaxonada sayqallanib, Davlat Asillik Palatasi muhri va pasporti bilan topshiriladi.' },
];

const CLIENT_REVIEWS = [
  {
    id: 'r1', author: 'Madina Karimova', city: 'Toshkent',
    item: 'Registon Solitaire Uzuk (750 Oq oltin)',
    text: 'Unashtirish uchun buyurtma berdik. O‘lchamini bepul moslab berishdi, GIA pasporti va chiroyli qutisi bilan 2 soatda yetkazib kelishdi!',
  },
  {
    id: 'r2', author: 'Sardorbek Alimov', city: 'Samarqand',
    item: 'Malika 4 Qismli Kelin Ansambli',
    text: 'To‘yimiz uchun to‘liq kelin to‘plamini 0% bo‘lib to‘lashga oldik. Sifati va yaltirashi Samarqand butikida kutganimizdan ham a’lo.',
  },
  {
    id: 'r3', author: 'Nilufar Raximova', city: 'Buxoro',
    item: 'Buxoro Bismark Zanjiri (585)',
    text: 'Eski tilla taqinchoqlarimni Trade-in orqali yangi Bismark zanjiriga almashtirdim. Juda halol baholash va samimiy xizmat.',
  },
];

const RING_SIZE_TABLE = [
  { mm: 50, size: '16.0' }, { mm: 52, size: '16.5' }, { mm: 53.5, size: '17.0' },
  { mm: 55, size: '17.5' }, { mm: 56.5, size: '18.0' }, { mm: 58, size: '18.5' },
  { mm: 60, size: '19.0' }, { mm: 61.5, size: '19.5' }, { mm: 63, size: '20.0' },
  { mm: 66, size: '21.0' },
];

const CATEGORY_TABS = [
  { id: 'all', label: 'Barchasi' }, { id: 'rings', label: 'Uzuklar' },
  { id: 'necklaces', label: 'Marjonlar' }, { id: 'earrings', label: 'Sirg‘alar' },
  { id: 'bracelets', label: 'Bilaguzuklar' }, { id: 'watches', label: 'Soatlar' },
  { id: 'sets', label: 'To‘plamlar' },
];

function DrawerShell({ open, onClose, title, children }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="oz-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.aside
            className="oz-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          >
            <div className="oz-drawer-head">
              <h3>{title}</h3>
              <button type="button" onClick={onClose}>✕</button>
            </div>
            {children}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ModalShell({ open, onClose, wide = false, children }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="oz-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className={`oz-modal ${wide ? 'oz-modal--wide' : ''}`}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function formatMoney(amountUZS, currency = 'UZS') {
  if (currency === 'USD') {
    return `$${Math.round(amountUZS / USD_RATE).toLocaleString('en-US')}`;
  }
  return `${Math.round(amountUZS || 0)
    .toLocaleString('uz-UZ')
    .replace(/,/g, ' ')} so‘m`;
}

export default function App() {
  // Global UI state
  const [theme, setTheme] = useState('dark');
  const [currency, setCurrency] = useState('UZS');
  const [language, setLanguage] = useState('uz');
  const [activeCategory, setActiveCategory] = useState('all');
  const [purityFilter, setPurityFilter] = useState('all');
  const [maxPriceUZS, setMaxPriceUZS] = useState(45000000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');

  // Hero showcase rotation
  const [heroSlide, setHeroSlide] = useState(0);

  // Commerce state
  const [cartItems, setCartItems] = useState([
    {
      ...JEWELRY_CATALOG[0],
      selectedMetal: 'white',
      selectedMetalLabel: 'Oq oltin',
      selectedSize: '17',
      quantity: 1,
    },
  ]);
  const [wishlistIds, setWishlistIds] = useState(['oz-101', 'oz-104']);
  const [compareIds, setCompareIds] = useState([]);
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [giftWrap, setGiftWrap] = useState(true);

  // Drawers & Modals
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Calculator state
  const [calcPrice, setCalcPrice] = useState(18500000);
  const [calcMonths, setCalcMonths] = useState(12);
  const [calcDownPercent, setCalcDownPercent] = useState(0);
  const [fingerMm, setFingerMm] = useState(55);

  // Checkout / Toast state
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  // Auto-cycle hero spotlight
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % 3);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const heroProducts = useMemo(
    () => [JEWELRY_CATALOG[0], JEWELRY_CATALOG[3], JEWELRY_CATALOG[4]],
    []
  );

  // Filtered & sorted catalog
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = JEWELRY_CATALOG.filter((item) => {
      if (activeCategory !== 'all' && activeCategory !== 'custom' && activeCategory !== 'trade-in') {
        if (item.category !== activeCategory) return false;
      }
      if (purityFilter !== 'all' && !item.purity.includes(purityFilter)) return false;
      if (item.priceUZS > maxPriceUZS) return false;
      if (inStockOnly && item.stock <= 0) return false;
      if (q) {
        const hay = `${item.name} ${item.categoryLabel} ${item.purity} ${item.stone}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.priceUZS - b.priceUZS);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.priceUZS - a.priceUZS);
    else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    else sorted.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller));
    return sorted;
  }, [activeCategory, purityFilter, maxPriceUZS, inStockOnly, sortBy, searchQuery]);

  // Cart handlers
  const handleAddToCart = useCallback(
    (productPayload) => {
      setCartItems((prev) => {
        const idx = prev.findIndex(
          (i) =>
            i.id === productPayload.id &&
            i.selectedMetal === productPayload.selectedMetal &&
            i.selectedSize === productPayload.selectedSize
        );
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
          return updated;
        }
        return [...prev, { ...productPayload, quantity: 1 }];
      });
      showToast(`"${productPayload.name}" savatga qo‘shildi`);
    },
    [showToast]
  );

  const handleUpdateQuantity = useCallback((productId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleToggleWishlist = useCallback(
    (productId) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        showToast(exists ? 'Sevimlilardan olib tashlandi' : 'Sevimlilarga saqlandi ♥');
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const handleToggleCompare = useCallback(
    (productId) => {
      setCompareIds((prev) => {
        if (prev.includes(productId)) {
          return prev.filter((id) => id !== productId);
        }
        if (prev.length >= 3) {
          showToast('Taqqoslash uchun ko‘pi bilan 3 ta buyum tanlash mumkin');
          return prev;
        }
        showToast('Taqqoslash ro‘yxatiga qo‘shildi');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const handleCategorySelect = useCallback((catId, extra = {}) => {
    if (catId === 'custom') {
      setAuthModalOpen(true);
      return;
    }
    setActiveCategory(catId === 'collections' || catId === 'delivery' || catId === 'certificate' ? 'all' : catId);
    if (extra.purity) setPurityFilter(extra.purity);
    const target = document.getElementById('oz-catalog');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.priceUZS * item.quantity, 0),
    [cartItems]
  );

  const discountAmount = useMemo(() => {
    if (appliedPromo === 'OZIMIZ5') return Math.round(cartSubtotal * 0.05);
    return 0;
  }, [appliedPromo, cartSubtotal]);

  const cartTotal = Math.max(0, cartSubtotal - discountAmount);

  const wishlistProducts = useMemo(
    () => JEWELRY_CATALOG.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const compareProducts = useMemo(
    () => JEWELRY_CATALOG.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  // Calculator derived values
  const monthlyPayment = useMemo(() => {
    const remaining = calcPrice * (1 - calcDownPercent / 100);
    return Math.round(remaining / calcMonths);
  }, [calcPrice, calcDownPercent, calcMonths]);

  const recommendedRingSize = useMemo(
    () =>
      RING_SIZE_TABLE.reduce((best, row) =>
        Math.abs(row.mm - fingerMm) < Math.abs(best.mm - fingerMm) ? row : best
      ).size,
    [fingerMm]
  );

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoCodeInput.trim().toUpperCase();
    if (code === 'OZIMIZ5') {
      setAppliedPromo('OZIMIZ5');
      showToast('OZIMIZ5 promokodi qo‘llandi (-5%)');
    } else {
      showToast('Promokod topilmadi. Masalan: OZIMIZ5');
    }
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      showToast('Iltimos, ism va telefon raqamingizni kiriting');
      return;
    }
    setCheckoutDone(true);
    setTimeout(() => {
      setCartItems([]);
      setCheckoutDone(false);
      setCartOpen(false);
      setCustomerName('');
      setCustomerPhone('');
      showToast('Buyurtmangiz qabul qilindi! Konsyerj tez orada bog‘lanadi.');
    }, 2200);
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const fullName = String(formData.get('fullName') || 'Aziz Mehmon').trim();
    setUser({ name: fullName, tier: 'VIP Gold A’zo • 5% Keshbek' });
    setAuthModalOpen(false);
    showToast(`Xush kelibsiz, ${fullName}!`);
  };

  return (
    <div className={`oz-app ${theme === 'light' ? 'oz-app--light' : ''}`} id="top">
      {/* Sticky Header */}
      <Header
        cartItems={cartItems}
        wishlistIds={wishlistIds}
        activeCategory={activeCategory}
        onSelectCategory={handleCategorySelect}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAuth={() => setAuthModalOpen(true)}
        onNavigate={(section) => {
          if (section === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currency={currency}
        onCurrencyChange={setCurrency}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        products={JEWELRY_CATALOG}
        onQuickViewProduct={(prod) => setQuickViewProduct(prod)}
        user={user}
      />

      <main className="oz-main">
        {/* 1. Luxury Hero Section */}
        <section className="oz-hero">
          <div className="oz-hero-glow" aria-hidden="true" />
          <div className="oz-page-container oz-hero-grid">
            <motion.div
              className="oz-hero-copy"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="oz-hero-eyebrow">
                SAMARQAND NURI • 2026 EKSKLYUZIV KOLLEKSIYA
              </span>
              <h1>
                Abadiy qadriyatlarning <span>oltin jilosi</span>
              </h1>
              <p className="oz-hero-lead">
                OzimizStroy Zargarlik Uyi — GIA sertifikatli tabiiy brilyantlar, 585 va 750
                probali qo‘l mehnati hamda milliy an’analarning zamonaviy talqini.
              </p>

              <div className="oz-hero-actions">
                <motion.button
                  type="button"
                  className="oz-btn-primary"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleCategorySelect('all')}
                >
                  Kolleksiyani ko‘rish →
                </motion.button>
                <motion.button
                  type="button"
                  className="oz-btn-ghost"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setAuthModalOpen(true)}
                >
                  Individual eskiz buyurtma
                </motion.button>
              </div>

              <div className="oz-hero-stats">
                <div>
                  <strong>10+ yil</strong>
                  <span>Zargarlik tajribasi</span>
                </div>
                <div>
                  <strong>14 500+</strong>
                  <span>Mamnun mijozlar</span>
                </div>
                <div>
                  <strong>100% GIA</strong>
                  <span>Asillik kafolati</span>
                </div>
              </div>
            </motion.div>

            {/* Animated Hero Spotlight Card */}
            <motion.div
              className="oz-hero-showcase"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="oz-showcase-orbit" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={heroProducts[heroSlide].id}
                  className="oz-showcase-card"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.38 }}
                >
                  <div className="oz-showcase-top">
                    <span className="oz-showcase-badge">{heroProducts[heroSlide].badge}</span>
                    <span className="oz-showcase-purity">
                      {heroProducts[heroSlide].purity} Proba
                    </span>
                  </div>

                  <div className="oz-showcase-gem" aria-hidden="true">
                    <motion.div
                      className="oz-gem-diamond"
                      animate={{ y: [-5, 5, -5], rotate: [0, 4, 0] }}
                      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </div>

                  <div className="oz-showcase-info">
                    <span className="oz-showcase-cat">
                      {heroProducts[heroSlide].categoryLabel}
                    </span>
                    <h3>{heroProducts[heroSlide].name}</h3>
                    <p>{heroProducts[heroSlide].stone}</p>
                    <div className="oz-showcase-foot">
                      <strong>{formatMoney(heroProducts[heroSlide].priceUZS, currency)}</strong>
                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(heroProducts[heroSlide])}
                      >
                        Batafsil →
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="oz-showcase-dots">
                {heroProducts.map((hp, i) => (
                  <button
                    key={hp.id}
                    type="button"
                    className={heroSlide === i ? 'is-active' : ''}
                    onClick={() => setHeroSlide(i)}
                    aria-label={hp.name}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. Bento Collection Categories */}
        <section className="oz-bento-section">
          <div className="oz-page-container">
            <div className="oz-section-head">
              <div>
                <span className="oz-eyebrow">YO‘NALISHLAR</span>
                <h2>Saralangan Zargarlik Bo‘limlari</h2>
              </div>
              <button
                type="button"
                className="oz-link-btn"
                onClick={() => handleCategorySelect('all')}
              >
                Barcha modellarni ochish →
              </button>
            </div>

            <div className="oz-bento-grid">
              {BENTO_COLLECTIONS.map((col, idx) => (
                <motion.button
                  key={col.id}
                  type="button"
                  className={`oz-bento-card oz-bento-card--${col.accent}`}
                  onClick={() => handleCategorySelect(col.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                >
                  <span className="oz-bento-count">{col.count}</span>
                  <h3>{col.title}</h3>
                  <p>{col.subtitle}</p>
                  <span className="oz-bento-cta">Ko‘rish →</span>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Main Interactive Jewelry Catalog */}
        <section className="oz-catalog-section" id="oz-catalog">
          <div className="oz-page-container">
            <div className="oz-section-head">
              <div>
                <span className="oz-eyebrow">ONLAYN VITRINA</span>
                <h2>OzimizStroy Katalogi ({filteredProducts.length})</h2>
              </div>

              <div className="oz-view-controls">
                <button
                  type="button"
                  className={viewMode === 'grid' ? 'is-active' : ''}
                  onClick={() => setViewMode('grid')}
                >
                  Katak
                </button>
                <button
                  type="button"
                  className={viewMode === 'list' ? 'is-active' : ''}
                  onClick={() => setViewMode('list')}
                >
                  Ro‘yxat
                </button>
              </div>
            </div>

            {/* Category Tabs + Filter Toolbar */}
            <div className="oz-filter-bar">
              <div className="oz-cat-tabs" role="tablist">
                {CATEGORY_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === tab.id}
                    className={`oz-cat-tab ${activeCategory === tab.id ? 'is-active' : ''}`}
                    onClick={() => setActiveCategory(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="oz-filter-controls">
                <select
                  value={purityFilter}
                  onChange={(e) => setPurityFilter(e.target.value)}
                  aria-label="Proba bo‘yicha"
                >
                  <option value="all">Barcha probalar</option>
                  <option value="585">585 Proba Oltin</option>
                  <option value="750">750 Proba Oltin</option>
                  <option value="950">950 Platina</option>
                  <option value="999">999.9 Quyma</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Saralash"
                >
                  <option value="featured">Tavsiya etilgan</option>
                  <option value="price-asc">Arzonidan qimmatiga</option>
                  <option value="price-desc">Qimmatidan arzoniga</option>
                  <option value="rating">Reytingi yuqori</option>
                </select>

                <label className="oz-price-slider">
                  <span>Gacha: {formatMoney(maxPriceUZS, currency)}</span>
                  <input
                    type="range"
                    min={5000000}
                    max={45000000}
                    step={500000}
                    value={maxPriceUZS}
                    onChange={(e) => setMaxPriceUZS(Number(e.target.value))}
                  />
                </label>

                <label className="oz-checkbox-pill">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                  />
                  <span>Faqat mavjud</span>
                </label>
              </div>
            </div>

            {/* Active Search Filter Pill */}
            {searchQuery.trim() && (
              <div className="oz-active-search-bar">
                <span>
                  Qidiruv so‘rovi: <strong>“{searchQuery}”</strong>
                </span>
                <button type="button" onClick={() => setSearchQuery('')}>
                  Tozalash ✕
                </button>
              </div>
            )}

            {/* Products Grid / List */}
            {filteredProducts.length === 0 ? (
              <div className="oz-empty-catalog">
                <h3>Tanlangan filtrlarga mos buyum topilmadi</h3>
                <p>Filtrlarni qayta tiklab, barcha zargarlik buyumlarini ko‘rishingiz mumkin.</p>
                <button
                  type="button"
                  className="oz-btn-primary"
                  onClick={() => {
                    setActiveCategory('all');
                    setPurityFilter('all');
                    setMaxPriceUZS(45000000);
                    setInStockOnly(false);
                    setSearchQuery('');
                  }}
                >
                  Filtrlarni tozalash
                </button>
              </div>
            ) : (
              <div
                className={`oz-products-grid ${
                  viewMode === 'list' ? 'oz-products-grid--list' : ''
                }`}
              >
                {filteredProducts.map((product, idx) => {
                  const qty = cartItems
                    .filter((i) => i.id === product.id)
                    .reduce((s, i) => s + i.quantity, 0);
                  return (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={idx}
                      viewMode={viewMode}
                      currency={currency}
                      theme={theme}
                      isWishlisted={wishlistIds.includes(product.id)}
                      isCompared={compareIds.includes(product.id)}
                      cartQuantity={qty}
                      onToggleWishlist={handleToggleWishlist}
                      onToggleCompare={handleToggleCompare}
                      onAddToCart={handleAddToCart}
                      onUpdateQuantity={handleUpdateQuantity}
                      onQuickView={(prod) => setQuickViewProduct(prod)}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 4. Interactive 0% Installment & Ring Size Calculator */}
        <section className="oz-calc-section" id="oz-calculator">
          <div className="oz-page-container oz-calc-grid">
            <motion.div
              className="oz-calc-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <span className="oz-eyebrow">QULAY XARID</span>
              <h3>0% Bo‘lib To‘lash Kalkulyatori</h3>
              <p>Xarid summasi va muddatni tanlab, oylik to‘lov miqdorini oldindan hisoblang.</p>

              <div className="oz-calc-field">
                <div className="oz-calc-label-row">
                  <span>Buyum qiymati</span>
                  <strong>{formatMoney(calcPrice, currency)}</strong>
                </div>
                <input
                  type="range"
                  min={5000000}
                  max={50000000}
                  step={500000}
                  value={calcPrice}
                  onChange={(e) => setCalcPrice(Number(e.target.value))}
                />
              </div>

              <div className="oz-calc-field">
                <div className="oz-calc-label-row">
                  <span>Boshlang‘ich to‘lov ({calcDownPercent}%)</span>
                  <strong>{formatMoney((calcPrice * calcDownPercent) / 100, currency)}</strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={50}
                  step={10}
                  value={calcDownPercent}
                  onChange={(e) => setCalcDownPercent(Number(e.target.value))}
                />
              </div>

              <div className="oz-month-pills">
                {[3, 6, 9, 12].map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={calcMonths === m ? 'is-active' : ''}
                    onClick={() => setCalcMonths(m)}
                  >
                    {m} oy
                  </button>
                ))}
              </div>

              <div className="oz-calc-result">
                <span>Oylik to‘lov (0% ustama):</span>
                <strong>{formatMoney(monthlyPayment, currency)} / oy</strong>
              </div>
            </motion.div>

            <motion.div
              className="oz-calc-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.1 }}
            >
              <span className="oz-eyebrow">ANIQ TANLOV</span>
              <h3>Uzuk O‘lchamini Aniqlash</h3>
              <p>
                Barmog‘ingiz aylanasini lenta bilan millimetrda o‘lchang — biz mos o‘lchamni
                chiqarib beramiz.
              </p>

              <div className="oz-calc-field">
                <div className="oz-calc-label-row">
                  <span>Barmoq aylanasi (mm)</span>
                  <strong>{fingerMm} mm</strong>
                </div>
                <input
                  type="range"
                  min={50}
                  max={66}
                  step={0.5}
                  value={fingerMm}
                  onChange={(e) => setFingerMm(Number(e.target.value))}
                />
              </div>

              <div className="oz-ring-result-box">
                <div className="oz-ring-circle">
                  <span>{recommendedRingSize}</span>
                </div>
                <div>
                  <h4>Sizning uzuk o‘lchamingiz: {recommendedRingSize}</h4>
                  <p>
                    Agar ikki o‘lcham o‘rtasida bo‘lsangiz, qulaylik uchun kattaroq o‘lchamni
                    tanlash tavsiya etiladi.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 5. Atelier Craftsmanship Timeline */}
        <section className="oz-atelier-section" id="oz-atelier">
          <div className="oz-page-container">
            <div className="oz-section-head">
              <div>
                <span className="oz-eyebrow">OZIMIZSTROY USTAXONASI</span>
                <h2>Shoh Asar Yaratilish Jarayoni</h2>
              </div>
            </div>

            <div className="oz-atelier-grid">
              {ATELIER_STEPS.map((st, idx) => (
                <motion.div
                  key={st.step}
                  className="oz-atelier-card"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: idx * 0.08 }}
                >
                  <span className="oz-step-num">{st.step}</span>
                  <h4>{st.title}</h4>
                  <p>{st.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Verified Client Reviews */}
        <section className="oz-reviews-section" id="oz-reviews">
          <div className="oz-page-container">
            <div className="oz-section-head">
              <div>
                <span className="oz-eyebrow">MIJOZLAR ISHONCHI</span>
                <h2>Xaridorlarimiz Fikrlari</h2>
              </div>
            </div>

            <div className="oz-reviews-grid">
              {CLIENT_REVIEWS.map((rev, idx) => (
                <motion.div
                  key={rev.id}
                  className="oz-review-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                >
                  <div className="oz-review-stars">★★★★★</div>
                  <p className="oz-review-text">“{rev.text}”</p>
                  <div className="oz-review-author">
                    <strong>{rev.author}</strong>
                    <span>
                      {rev.city} • {rev.item}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer
        currency={currency}
        onCurrencyChange={setCurrency}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onSelectCategory={handleCategorySelect}
        onOpenAuth={() => setAuthModalOpen(true)}
        onShowToast={showToast}
      />

      {/* Floating Compare Tray */}
      <AnimatePresence>
        {compareIds.length > 0 && (
          <motion.div
            className="oz-compare-tray"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
          >
            <span>Taqqoslashda: {compareIds.length} / 3 ta buyum</span>
            <div className="oz-compare-tray-actions">
              <button type="button" onClick={() => setCompareOpen(true)}>
                Jadvalni ochish
              </button>
              <button type="button" className="is-muted" onClick={() => setCompareIds([])}>
                Tozalash
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shopping Bag Drawer */}
      <DrawerShell
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        title={`Savat (${cartItems.reduce((s, i) => s + i.quantity, 0)})`}
      >
        {cartItems.length === 0 ? (
          <div className="oz-drawer-empty">
            <p>Hozircha savatingiz bo‘sh.</p>
            <button type="button" className="oz-btn-primary" onClick={() => setCartOpen(false)}>
              Katalogga qaytish
            </button>
          </div>
        ) : (
          <div className="oz-drawer-body">
            <div className="oz-cart-list">
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.selectedMetal}-${item.selectedSize}`} className="oz-cart-item">
                  <div className="oz-cart-item-info">
                    <h4>{item.name}</h4>
                    <span>{item.selectedMetalLabel || 'Oltin'} • O‘lcham: {item.selectedSize}</span>
                    <strong>{formatMoney(item.priceUZS * item.quantity, currency)}</strong>
                  </div>
                  <div className="oz-cart-item-qty">
                    <button type="button" onClick={() => handleUpdateQuantity(item.id, -1)}>−</button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => handleUpdateQuantity(item.id, 1)}>+</button>
                  </div>
                </div>
              ))}
            </div>

            <form className="oz-promo-form" onSubmit={handleApplyPromo}>
              <input
                type="text"
                placeholder="Promokod (masalan: OZIMIZ5)"
                value={promoCodeInput}
                onChange={(e) => setPromoCodeInput(e.target.value)}
              />
              <button type="submit">Qo‘llash</button>
            </form>

            <label className="oz-gift-toggle">
              <input type="checkbox" checked={giftWrap} onChange={(e) => setGiftWrap(e.target.checked)} />
              <span>Bepul baxmal VIP sovg‘a qutisi va tabriknoma</span>
            </label>

            <div className="oz-cart-summary">
              <div><span>Jami summa</span><span>{formatMoney(cartSubtotal, currency)}</span></div>
              {discountAmount > 0 && (
                <div className="is-discount">
                  <span>Chegirma (OZIMIZ5)</span>
                  <span>−{formatMoney(discountAmount, currency)}</span>
                </div>
              )}
              <div className="is-total">
                <strong>To‘lovga</strong>
                <strong>{formatMoney(cartTotal, currency)}</strong>
              </div>
            </div>

            {checkoutDone ? (
              <div className="oz-checkout-ok">✓ Buyurtma muvaffaqiyatli rasmiylashtirildi!</div>
            ) : (
              <form className="oz-checkout-form" onSubmit={handleCheckoutSubmit}>
                <input
                  type="text"
                  placeholder="Ismingiz"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Telefon (+998 90 ...)"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                />
                <button type="submit" className="oz-btn-primary">Buyurtmani tasdiqlash</button>
              </form>
            )}
          </div>
        )}
      </DrawerShell>

      {/* Wishlist Drawer */}
      <DrawerShell
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        title={`Saqlangan buyumlar (${wishlistProducts.length})`}
      >
        <div className="oz-drawer-body">
          {wishlistProducts.length === 0 ? (
            <p className="oz-drawer-empty">Sevimlilar ro‘yxati bo‘sh.</p>
          ) : (
            <div className="oz-cart-list">
              {wishlistProducts.map((wp) => (
                <div key={wp.id} className="oz-cart-item">
                  <div className="oz-cart-item-info">
                    <h4>{wp.name}</h4>
                    <span>{wp.purity} Proba • {wp.stone}</span>
                    <strong>{formatMoney(wp.priceUZS, currency)}</strong>
                  </div>
                  <div className="oz-wish-actions">
                    <button
                      type="button"
                      className="oz-mini-gold-btn"
                      onClick={() => handleAddToCart({ ...wp, selectedMetal: wp.defaultMetal, selectedSize: wp.sizes[0] })}
                    >
                      Savatga
                    </button>
                    <button type="button" className="oz-mini-del-btn" onClick={() => handleToggleWishlist(wp.id)}>
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </DrawerShell>

      {/* Quick View Modal */}
      <ModalShell open={Boolean(quickViewProduct)} onClose={() => setQuickViewProduct(null)}>
        {quickViewProduct && (
          <>
            <div className="oz-modal-head">
              <span className="oz-eyebrow">{quickViewProduct.categoryLabel}</span>
              <button type="button" onClick={() => setQuickViewProduct(null)}>✕</button>
            </div>
            <h3>{quickViewProduct.name}</h3>
            <p className="oz-modal-note">{quickViewProduct.craftNote}</p>
            <div className="oz-modal-specs">
              <div><span>Proba:</span><strong>{quickViewProduct.purity}</strong></div>
              <div><span>Vazn:</span><strong>{quickViewProduct.weightGrams} g</strong></div>
              <div><span>Tosh:</span><strong>{quickViewProduct.stone}</strong></div>
              <div><span>Sertifikat:</span><strong>{quickViewProduct.certificate}</strong></div>
              <div><span>Butik:</span><strong>{quickViewProduct.boutique}</strong></div>
            </div>
            <div className="oz-modal-footer">
              <div className="oz-modal-price">
                <strong>{formatMoney(quickViewProduct.priceUZS, currency)}</strong>
                <span>12 oy × {formatMoney(quickViewProduct.priceUZS / 12, currency)}</span>
              </div>
              <button
                type="button"
                className="oz-btn-primary"
                onClick={() => {
                  handleAddToCart({
                    ...quickViewProduct,
                    selectedMetal: quickViewProduct.selectedMetal || quickViewProduct.defaultMetal,
                    selectedSize: quickViewProduct.selectedSize || quickViewProduct.sizes?.[0] || '17',
                  });
                  setQuickViewProduct(null);
                }}
              >
                Savatga qo‘shish
              </button>
            </div>
          </>
        )}
      </ModalShell>

      {/* Compare Modal */}
      <ModalShell open={compareOpen} onClose={() => setCompareOpen(false)} wide>
        <div className="oz-modal-head">
          <h3>Zargarlik Buyumlarini Taqqoslash</h3>
          <button type="button" onClick={() => setCompareOpen(false)}>✕</button>
        </div>
        <div className="oz-compare-table-wrap">
          <table className="oz-compare-table">
            <thead>
              <tr>
                <th>Xususiyat</th>
                {compareProducts.map((cp) => <th key={cp.id}>{cp.name}</th>)}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Proba</td>
                {compareProducts.map((cp) => <td key={cp.id}>{cp.purity}</td>)}
              </tr>
              <tr>
                <td>Vazni</td>
                {compareProducts.map((cp) => <td key={cp.id}>{cp.weightGrams} g</td>)}
              </tr>
              <tr>
                <td>Tosh</td>
                {compareProducts.map((cp) => <td key={cp.id}>{cp.stone}</td>)}
              </tr>
              <tr>
                <td>Narxi</td>
                {compareProducts.map((cp) => (
                  <td key={cp.id}><strong>{formatMoney(cp.priceUZS, currency)}</strong></td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </ModalShell>

      {/* VIP Auth & Custom Sketch Modal */}
      <ModalShell open={authModalOpen} onClose={() => setAuthModalOpen(false)}>
        <div className="oz-modal-head">
          <span className="oz-eyebrow">OZIMIZSTROY VIP KABINET</span>
          <button type="button" onClick={() => setAuthModalOpen(false)}>✕</button>
        </div>
        <h3>VIP Kirish yoki Individual Buyurtma</h3>
        <p className="oz-modal-note">
          Shaxsiy zargar konsyerj xizmati va 5% keshbek dasturiga ulaning.
        </p>
        <form className="oz-auth-form" onSubmit={handleAuthSubmit}>
          <input name="fullName" type="text" placeholder="To‘liq ismingiz" required />
          <input name="phone" type="text" placeholder="Telefon (+998 90 ...)" required />
          <textarea
            name="note"
            rows="3"
            placeholder="Individual eskiz yoki buyum haqida izoh (ixtiyoriy)"
          />
          <button type="submit" className="oz-btn-primary">Tasdiqlash va Kirish</button>
        </form>
      </ModalShell>

      {/* Toast Notifications */}
      <div className="oz-toast-stack" aria-live="polite">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              className="oz-toast"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
            >
              <span>✦</span>
              <p>{t.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
