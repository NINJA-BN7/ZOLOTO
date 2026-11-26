import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Footer.css';

/**
 * OzimizStroy — Luxury Jewelry House
 * Footer.jsx: VIP Club newsletter with instant promo code reveal,
 * live atelier gold/silver spot rates, interactive boutique locator,
 * trust pillars, payment badges, and scroll-to-top control.
 */

const USD_RATE = 12850;

const TRUST_PILLARS = [
  {
    id: 'assay',
    title: 'Davlat Asillik Muhri & GIA',
    desc: 'Har bir 585, 750 va 999.9 buyum rasmiy pasport va lazerli muhr bilan kafolatlanadi.',
    icon: 'shield',
  },
  {
    id: 'installment',
    title: '0% Muddatli To‘lov',
    desc: 'Pasport orqali 3, 6, 9 va 12 oygacha boshlang‘ich to‘lovsiz qulay rasmiylashtirish.',
    icon: 'card',
  },
  {
    id: 'delivery',
    title: 'Sug‘urtalangan VIP Yetkazish',
    desc: 'Toshkent bo‘ylab 3 soatda, viloyatlarga 24 soatda maxsus inkassatsiya xizmati bilan.',
    icon: 'truck',
  },
  {
    id: 'service',
    title: 'Umrbod Zargar Servisi',
    desc: 'Bepul ultratovushli tozalash, yaltiratish va uzuk o‘lchamini moslashtirish.',
    icon: 'sparkle',
  },
];

const SHOWROOMS = [
  {
    id: 'tashkent-c1',
    city: 'Toshkent • Flagman',
    district: 'Yunusobod / C1',
    address: 'Amir Temur shoh ko‘chasi, 45-uy',
    hours: 'Har kuni: 10:00 – 21:00',
    phone: '+998 71 200 88 99',
    services: ['VIP Xona', 'GIA Ekspertiza', 'Individual Eskiz'],
    status: 'Ochiq',
  },
  {
    id: 'tashkent-chorsu',
    city: 'Toshkent • Chorsu',
    district: 'Olmazor tumani',
    address: 'Zargarlik Markazi, 2-qavat, 14-butik',
    hours: 'Sesh – Yak: 09:30 – 19:30',
    phone: '+998 90 955 77 44',
    services: ['Trade-in', 'Kelin To‘plamlari', 'Tezkor Ta’mir'],
    status: 'Ochiq',
  },
  {
    id: 'samarkand',
    city: 'Samarqand • Registon',
    district: 'Markaziy Butik',
    address: 'Mirzo Ulug‘bek ko‘chasi, 18-A',
    hours: 'Har kuni: 10:00 – 20:00',
    phone: '+998 66 233 55 11',
    services: ['Kelin Sep', 'Lazer Gravirovka', 'VIP Kuryer'],
    status: 'Ochiq',
  },
  {
    id: 'bukhara',
    city: 'Buxoro • Ark Salon',
    district: 'Tarixiy Markaz',
    address: 'B. Naqshband ko‘chasi, 102-uy',
    hours: 'Har kuni: 10:00 – 19:30',
    phone: '+998 65 224 19 00',
    services: ['Milliy Zargarlik', 'Sovg‘a Qadoqlash'],
    status: 'Ochiq',
  },
];

const METAL_SPOT_RATES = [
  { metal: 'Oltin 999.9 (Quyma)', gramUZS: 1185000, change: '+1.4%', trend: 'up' },
  { metal: 'Oltin 750 Proba', gramUZS: 925000, change: '+0.9%', trend: 'up' },
  { metal: 'Oltin 585 Proba', gramUZS: 740000, change: '+0.7%', trend: 'up' },
  { metal: 'Kumush 925 Proba', gramUZS: 38000, change: '+0.3%', trend: 'up' },
];

const FOOTER_LINKS = {
  collections: [
    { label: 'Unashtirish va Nikoh Uzuklari', category: 'rings' },
    { label: 'Italiya Zanjirlari va Kulonlar', category: 'necklaces' },
    { label: 'Brilliant va Yoqut Sirg‘alar', category: 'earrings' },
    { label: 'Tennis Bilaguzuklar', category: 'bracelets' },
    { label: 'Shveytsariya Oltin Soatlari', category: 'watches' },
    { label: 'Kelin Sep To‘plamlari', category: 'sets' },
  ],
  services: [
    { label: '0% Bo‘lib To‘lash Kalkulyatori', scrollTo: 'oz-calculator' },
    { label: 'Uzuk O‘lchamini Aniqlash', scrollTo: 'oz-calculator' },
    { label: 'Eski Oltinni Almashtirish (Trade-in)', category: 'sets' },
    { label: 'Individual Eskiz Buyurtmasi', action: 'auth' },
    { label: 'Davlat Asillik Sertifikati', scrollTo: 'oz-atelier' },
    { label: 'Yetkazib Berish va Sug‘urta', scrollTo: 'oz-atelier' },
  ],
  company: [
    { label: 'OzimizStroy Tarixi', scrollTo: 'oz-atelier' },
    { label: 'Zargarlik Ustaxonasi', scrollTo: 'oz-atelier' },
    { label: 'Toshkent va Samarqand Butiklari', scrollTo: 'oz-footer-showrooms' },
    { label: 'Mijozlar Sharhlari', scrollTo: 'oz-reviews' },
    { label: 'Ommaviy Oferta va Maxfiylik', action: 'legal' },
  ],
};

const PAYMENT_METHODS = ['UZCARD', 'HUMO', 'VISA', 'MASTERCARD', 'PAYME', 'CLICK', 'UZUM NASIYA'];

function formatSpotPrice(uzs, currency = 'UZS') {
  if (currency === 'USD') {
    return `$${(uzs / USD_RATE).toFixed(2)} / g`;
  }
  return `${uzs.toLocaleString('uz-UZ').replace(/,/g, ' ')} so‘m / g`;
}

function FooterIcon({ name }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (name) {
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3 5 6v5.5c0 4.5 3 8.1 7 9.5 4-1.4 7-5 7-9.5V6l-7-3Z" />
          <path d="m9.5 12 1.8 1.8 3.6-3.8" />
        </svg>
      );
    case 'card':
      return (
        <svg {...common}>
          <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
          <path d="M2.5 10h19M6.5 15h4" />
        </svg>
      );
    case 'truck':
      return (
        <svg {...common}>
          <path d="M3 6h11v10H3zM14 9h4l3 3.5V16h-7V9Z" />
          <circle cx="7.5" cy="17.5" r="2" />
          <circle cx="17.5" cy="17.5" r="2" />
        </svg>
      );
    case 'sparkle':
      return (
        <svg {...common}>
          <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        </svg>
      );
    case 'arrowUp':
      return (
        <svg {...common}>
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      );
    case 'map':
      return (
        <svg {...common}>
          <path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 1 1 13 0c0 5.2-6.5 11-6.5 11Z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...common}>
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Footer({
  currency = 'UZS',
  onCurrencyChange = () => {},
  language = 'uz',
  onLanguageChange = () => {},
  theme = 'dark',
  onSelectCategory = () => {},
  onOpenAuth = () => {},
  onShowToast = () => {},
}) {
  const [selectedShowroomId, setSelectedShowroomId] = useState(SHOWROOMS[0].id);
  const [contactInput, setContactInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [formError, setFormError] = useState('');
  const [promoCopied, setPromoCopied] = useState(false);
  const [legalModalOpen, setLegalModalOpen] = useState(false);

  const activeShowroom = useMemo(
    () => SHOWROOMS.find((s) => s.id === selectedShowroomId) || SHOWROOMS[0],
    [selectedShowroomId]
  );

  const handleSubscribe = (e) => {
    e.preventDefault();
    const cleaned = contactInput.trim();
    if (cleaned.length < 5) {
      setFormError('Iltimos, to‘g‘ri telefon raqami yoki email kiriting.');
      return;
    }
    setFormError('');
    setSubscribed(true);
    onShowToast('VIP Club a’zoligingiz tasdiqlandi! Promokod: OZIMIZ5');
  };

  const handleCopyPromo = async () => {
    try {
      await navigator.clipboard.writeText('OZIMIZ5');
    } catch {
      // Fallback handled cleanly
    }
    setPromoCopied(true);
    onShowToast('OZIMIZ5 promokodi nusxalandi');
    setTimeout(() => setPromoCopied(false), 2200);
  };

  const handleLinkClick = (item) => {
    if (item.category) {
      onSelectCategory(item.category);
      const catalogEl = document.getElementById('oz-catalog');
      if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (item.scrollTo) {
      const target = document.getElementById(item.scrollTo);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (item.action === 'auth') {
      onOpenAuth();
      return;
    }
    if (item.action === 'legal') {
      setLegalModalOpen(true);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`oz-footer ${theme === 'light' ? 'oz-footer--light' : ''}`}>
      {/* 1. Trust Pillars Band */}
      <section className="oz-footer-trust">
        <div className="oz-footer-container oz-trust-grid">
          {TRUST_PILLARS.map((item, idx) => (
            <motion.div
              key={item.id}
              className="oz-trust-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <div className="oz-trust-icon">
                <FooterIcon name={item.icon} />
              </div>
              <div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 2. VIP Club Subscription & Live Atelier Metal Spot Bar */}
      <section className="oz-footer-vip">
        <div className="oz-footer-container oz-vip-grid">
          <motion.div
            className="oz-vip-card"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48 }}
          >
            <span className="oz-vip-eyebrow">OZIMIZSTROY PRIVÉ CLUB</span>
            <h3>Yopiq kolleksiyalar va birinchi xaridga 5% imtiyoz</h3>
            <p>
              Yangi brilyant kelishlari, kelin to‘plamlariga maxsus takliflar va VIP taqdimotlarga
              taklifnomalarni birinchilardan bo‘lib oling.
            </p>

            {!subscribed ? (
              <form className="oz-vip-form" onSubmit={handleSubscribe}>
                <div className="oz-vip-input-wrap">
                  <input
                    type="text"
                    value={contactInput}
                    onChange={(e) => setContactInput(e.target.value)}
                    placeholder="+998 (90) 123-45-67 yoki email@domain.uz"
                    aria-label="Telefon yoki email"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    A’zo bo‘lish
                  </motion.button>
                </div>
                {formError && <span className="oz-vip-error">{formError}</span>}
              </form>
            ) : (
              <motion.div
                className="oz-vip-success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div>
                  <strong>Tabriklaymiz! VIP klubga qo‘shildingiz.</strong>
                  <span>Savatda ushbu kodni kiriting:</span>
                </div>
                <button type="button" className="oz-promo-pill" onClick={handleCopyPromo}>
                  <code>OZIMIZ5</code>
                  <span>{promoCopied ? 'Nusxalandi ✓' : 'Nusxalash'}</span>
                </button>
              </motion.div>
            )}
          </motion.div>

          {/* Live Atelier Spot Rates */}
          <motion.div
            className="oz-spot-card"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48 }}
          >
            <div className="oz-spot-header">
              <div>
                <span className="oz-vip-eyebrow">BUGUNGI BIRJA KURSIVA PROBA</span>
                <h4>OzimizStroy Zargarlik Indikatori</h4>
              </div>
              <span className="oz-live-badge">
                <span className="oz-live-dot" />
                Jonli
              </span>
            </div>

            <div className="oz-spot-list">
              {METAL_SPOT_RATES.map((rate) => (
                <div key={rate.metal} className="oz-spot-row">
                  <span className="oz-spot-metal">{rate.metal}</span>
                  <div className="oz-spot-val">
                    <strong>{formatSpotPrice(rate.gramUZS, currency)}</strong>
                    <span className="oz-spot-change">{rate.change}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="oz-spot-footnote">
              * Trade-in (eski oltinni yangisiga almashtirish) bahosi ustaxonamizda bepul aniqlanadi.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. Main Footer Links & Interactive Showroom Map Card */}
      <section className="oz-footer-main" id="oz-footer-showrooms">
        <div className="oz-footer-container oz-main-grid">
          {/* Brand Bio Column */}
          <div className="oz-footer-brand-col">
            <div className="oz-footer-logo">
              <div className="oz-footer-emblem" aria-hidden="true">
                <svg viewBox="0 0 40 40" fill="none">
                  <polygon
                    points="20,3 35,14 29,36 11,36 5,14"
                    stroke="#d4af37"
                    strokeWidth="1.8"
                    fill="rgba(212,175,55,0.1)"
                  />
                  <polygon
                    points="20,9 29,16 20,33 11,16"
                    stroke="#f3dc8a"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>
              <div>
                <div className="oz-footer-wordmark">
                  Ozimiz<span>Stroy</span>
                </div>
                <div className="oz-footer-sub">ZARGARLIK UYI • 2016-YILDAN</div>
              </div>
            </div>

            <p className="oz-footer-desc">
              Milliy zargarlik an’analarini zamonaviy italyan va shveytsar texnologiyalari bilan
              uyg‘unlashtiruvchi premium zargarlik uyi. Har bir qirra — abadiy meros.
            </p>

            <div className="oz-footer-socials">
              {[
                { name: 'Instagram', handle: '@ozimizstroy.gold' },
                { name: 'Telegram', handle: 't.me/ozimizstroy_vip' },
                { name: 'YouTube', handle: 'OzimizStroy Atelier' },
              ].map((soc) => (
                <button
                  key={soc.name}
                  type="button"
                  className="oz-social-btn"
                  onClick={() => onShowToast(`${soc.name}: ${soc.handle}`)}
                >
                  <span>{soc.name}</span>
                  <small>{soc.handle}</small>
                </button>
              ))}
            </div>
          </div>

          {/* Columns */}
          <div className="oz-footer-links-col">
            <h5>Kolleksiyalar</h5>
            <ul>
              {FOOTER_LINKS.collections.map((lnk) => (
                <li key={lnk.label}>
                  <button type="button" onClick={() => handleLinkClick(lnk)}>
                    {lnk.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="oz-footer-links-col">
            <h5>Xizmatlar & Mijozlarga</h5>
            <ul>
              {FOOTER_LINKS.services.map((lnk) => (
                <li key={lnk.label}>
                  <button type="button" onClick={() => handleLinkClick(lnk)}>
                    {lnk.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Showroom Locator */}
          <div className="oz-footer-showroom-col">
            <div className="oz-showroom-tabs">
              {SHOWROOMS.map((sr) => (
                <button
                  key={sr.id}
                  type="button"
                  className={`oz-sr-tab ${selectedShowroomId === sr.id ? 'is-active' : ''}`}
                  onClick={() => setSelectedShowroomId(sr.id)}
                >
                  {sr.city.split('•')[0].trim()}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeShowroom.id}
                className="oz-sr-card"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="oz-sr-top">
                  <div>
                    <span className="oz-sr-district">{activeShowroom.district}</span>
                    <h4>{activeShowroom.city}</h4>
                  </div>
                  <span className="oz-sr-status">{activeShowroom.status}</span>
                </div>

                <div className="oz-sr-info">
                  <div>
                    <FooterIcon name="map" />
                    <span>{activeShowroom.address}</span>
                  </div>
                  <div>
                    <FooterIcon name="phone" />
                    <span>{activeShowroom.phone}</span>
                  </div>
                </div>

                <div className="oz-sr-hours">{activeShowroom.hours}</div>

                <div className="oz-sr-tags">
                  {activeShowroom.services.map((srv) => (
                    <span key={srv}>{srv}</span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="oz-footer-links-inline">
              {FOOTER_LINKS.company.map((lnk) => (
                <button key={lnk.label} type="button" onClick={() => handleLinkClick(lnk)}>
                  {lnk.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Payment & Bottom Bar */}
      <section className="oz-footer-bottom">
        <div className="oz-footer-container oz-bottom-inner">
          <div className="oz-bottom-left">
            <p>© 2026 OzimizStroy Zargarlik Uyi. Barcha huquqlar himoyalangan.</p>
            <div className="oz-payments">
              {PAYMENT_METHODS.map((pm) => (
                <span key={pm} className="oz-pay-pill">
                  {pm}
                </span>
              ))}
            </div>
          </div>

          <div className="oz-bottom-right">
            <div className="oz-bottom-switchers">
              <button
                type="button"
                className="oz-mini-switch"
                onClick={() => onCurrencyChange(currency === 'UZS' ? 'USD' : 'UZS')}
              >
                Valyuta: <strong>{currency}</strong>
              </button>
              <button
                type="button"
                className="oz-mini-switch"
                onClick={() =>
                  onLanguageChange(language === 'uz' ? 'ru' : language === 'ru' ? 'en' : 'uz')
                }
              >
                Til: <strong>{language.toUpperCase()}</strong>
              </button>
            </div>

            <motion.button
              type="button"
              className="oz-top-btn"
              onClick={scrollToTop}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.94 }}
              aria-label="Sahifa boshiga qaytish"
            >
              <span>Yuqoriga</span>
              <FooterIcon name="arrowUp" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Legal / Warranty Modal */}
      <AnimatePresence>
        {legalModalOpen && (
          <motion.div
            className="oz-legal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLegalModalOpen(false);
            }}
          >
            <motion.div
              className="oz-legal-modal"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
            >
              <div className="oz-legal-head">
                <h3>Ommaviy Oferta va Kafolat Shartlari</h3>
                <button type="button" onClick={() => setLegalModalOpen(false)}>
                  ✕
                </button>
              </div>
              <div className="oz-legal-body">
                <p>
                  OzimizStroy Zargarlik Uyi tomonidan sotiladigan barcha tilla va platina buyumlari
                  O‘zbekiston Respublikasi Davlat Asillik Palatasi tomonidan probalangan.
                </p>
                <p>
                  Xarid qilingan kundan boshlab 14 kun ichida plombasi va birkasi buzilmagan holda
                  o‘lcham almashtirish yoki qayta baholash xizmati taqdim etiladi.
                </p>
                <p>
                  Onlayn to‘lovlar PCI-DSS xavfsizlik protokoli orqali himoyalangan hamda barcha
                  jo‘natmalar to‘liq qiymatda sug‘urtalanadi.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}

