import React, { useState, useMemo, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import './ProductCard.css';

/**
 * OzimizStroy — Luxury Jewelry House
 * ProductCard.jsx: Interactive 3D-tilt jewelry card with alloy swatch switching,
 * size selection, GIA/assay badge inspection, wishlist sparkle animation,
 * installment breakdown, and cart quantity stepper.
 */

const USD_RATE = 12850;

const METAL_FINISHES = {
  yellow: {
    id: 'yellow',
    label: 'Sariq oltin',
    short: '585 Yellow',
    swatch: 'linear-gradient(135deg, #fbe89d 0%, #d4af37 55%, #9d7417 100%)',
    glow: 'rgba(212, 175, 55, 0.36)',
    deltaUZS: 0,
  },
  white: {
    id: 'white',
    label: 'Oq oltin',
    short: '750 White',
    swatch: 'linear-gradient(135deg, #ffffff 0%, #dce3ea 55%, #99a6b5 100%)',
    glow: 'rgba(215, 226, 238, 0.34)',
    deltaUZS: 1450000,
  },
  rose: {
    id: 'rose',
    label: 'Pushti oltin',
    short: '585 Rose',
    swatch: 'linear-gradient(135deg, #f8d2c6 0%, #d4927d 55%, #9a5d4b 100%)',
    glow: 'rgba(212, 146, 125, 0.34)',
    deltaUZS: 450000,
  },
  platinum: {
    id: 'platinum',
    label: 'Platina 950',
    short: '950 Pt',
    swatch: 'linear-gradient(135deg, #f3f6fa 0%, #c7d0da 50%, #7f8b99 100%)',
    glow: 'rgba(195, 210, 228, 0.32)',
    deltaUZS: 3200000,
  },
};

const ANGLE_LABELS = ['Old ko‘rinish', 'Yon profil', 'Makro jilo'];

const DEFAULT_PRODUCT = {
  id: 'oz-demo-01',
  sku: 'OZ-RG-750-19',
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
  reviewsCount: 48,
  stock: 2,
  badge: 'Eksklyuziv',
  isNew: true,
  isBestseller: true,
  availableMetals: ['yellow', 'white', 'rose'],
  defaultMetal: 'white',
  sizes: ['16', '16.5', '17', '17.5', '18'],
  boutique: 'Toshkent (Amir Temur)',
  craftNote: 'Qo‘lda sayqallangan toj qismi toshga maksimal yorug‘lik kirishini ta’minlaydi.',
};

function formatPrice(amountUZS, currency = 'UZS') {
  if (currency === 'USD') {
    const usd = amountUZS / USD_RATE;
    return `$${usd.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  }
  return `${Math.round(amountUZS || 0)
    .toLocaleString('uz-UZ')
    .replace(/,/g, ' ')} so‘m`;
}

function CardIcon({ children, fill = 'none', strokeWidth = 1.8 }) {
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
  Heart: ({ filled }) => (
    <CardIcon fill={filled ? 'currentColor' : 'none'}>
      <path d="M19.5 12.6 12 20l-7.5-7.4A4.9 4.9 0 0 1 11.4 5.7l.6.7.6-.7a4.9 4.9 0 0 1 6.9 6.9Z" />
    </CardIcon>
  ),
  Eye: () => (
    <CardIcon>
      <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </CardIcon>
  ),
  Compare: () => (
    <CardIcon>
      <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
    </CardIcon>
  ),
  Bag: () => (
    <CardIcon>
      <path d="M6 8h12l1 12H5L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </CardIcon>
  ),
  Shield: () => (
    <CardIcon>
      <path d="M12 3 5 6v5.5c0 4.5 3 8.1 7 9.5 4-1.4 7-5 7-9.5V6l-7-3Z" />
      <path d="m9.5 12 1.8 1.8 3.6-3.8" />
    </CardIcon>
  ),
  Star: () => (
    <CardIcon fill="currentColor" strokeWidth={1.2}>
      <path d="m12 2.8 2.8 5.7 6.3.9-4.5 4.4 1.1 6.2L12 17l-5.7 3 1.1-6.2L2.9 9.4l6.3-.9L12 2.8Z" />
    </CardIcon>
  ),
  Sparkle: () => (
    <CardIcon>
      <path d="m12 3 1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3Z" />
    </CardIcon>
  ),
  Check: () => (
    <CardIcon strokeWidth={2.2}>
      <path d="m5 12 4.5 4.5L19 7" />
    </CardIcon>
  ),
  Info: () => (
    <CardIcon>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4M12 8h.01" />
    </CardIcon>
  ),
};

/**
 * Bespoke luxury vector illustration for each jewelry category & metal finish
 * Ensures museum-quality presentation even without external raster photos.
 */
function JewelryArtwork({ category = 'rings', metal = 'yellow', angle = 0 }) {
  const palettes = {
    yellow: { light: '#fff2ba', mid: '#d4af37', dark: '#8c6511' },
    white: { light: '#ffffff', mid: '#d6dfe8', dark: '#7c8b99' },
    rose: { light: '#ffe1d6', mid: '#d6907b', dark: '#8a4c3b' },
    platinum: { light: '#f4f8fc', mid: '#b8c3cf', dark: '#5e6a77' },
  };
  const p = palettes[metal] || palettes.yellow;
  const gradId = `ozMetal-${category}-${metal}-${angle}`;
  const gemId = `ozGem-${category}-${metal}-${angle}`;
  const rotateDeg = angle === 1 ? -14 : angle === 2 ? 12 : 0;
  const scaleVal = angle === 2 ? 1.12 : 1;

  return (
    <motion.svg
      className="oz-card-svg"
      viewBox="0 0 220 190"
      fill="none"
      animate={{ rotate: rotateDeg, scale: scaleVal }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="25" y1="20" x2="195" y2="175" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="50%" stopColor={p.mid} />
          <stop offset="100%" stopColor={p.dark} />
        </linearGradient>
        <radialGradient id={gemId} cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#dff5ff" />
          <stop offset="100%" stopColor="#8bbbe0" />
        </radialGradient>
      </defs>

      {category === 'necklaces' && (
        <g>
          <path
            d="M44 38 C52 108, 86 138, 110 138 C134 138, 168 108, 176 38"
            stroke={`url(#${gradId})`}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="3 3"
          />
          <circle cx="110" cy="144" r="14" stroke={`url(#${gradId})`} strokeWidth="4" />
          <polygon
            points="110,126 122,144 110,164 98,144"
            fill={`url(#${gemId})`}
            stroke={p.light}
            strokeWidth="1.5"
          />
        </g>
      )}

      {category === 'earrings' && (
        <g>
          <g transform="translate(76, 46)">
            <ellipse cx="0" cy="36" rx="22" ry="34" stroke={`url(#${gradId})`} strokeWidth="5.5" />
            <polygon points="0,-6 10,8 0,22 -10,8" fill={`url(#${gemId})`} stroke={p.light} strokeWidth="1.3" />
          </g>
          <g transform="translate(144, 54)">
            <ellipse cx="0" cy="36" rx="22" ry="34" stroke={`url(#${gradId})`} strokeWidth="5.5" />
            <polygon points="0,-6 10,8 0,22 -10,8" fill={`url(#${gemId})`} stroke={p.light} strokeWidth="1.3" />
          </g>
        </g>
      )}

      {category === 'bracelets' && (
        <g>
          <ellipse
            cx="110"
            cy="102"
            rx="66"
            ry="44"
            stroke={`url(#${gradId})`}
            strokeWidth="9"
          />
          <ellipse
            cx="110"
            cy="102"
            rx="66"
            ry="44"
            stroke={p.light}
            strokeWidth="1.6"
            strokeDasharray="10 8"
          />
          {[60, 84, 110, 136, 160].map((cx, i) => (
            <circle
              key={cx}
              cx={cx}
              cy={142 - Math.abs(2 - i) * 6}
              r="5.5"
              fill={`url(#${gemId})`}
              stroke={p.light}
              strokeWidth="1.2"
            />
          ))}
        </g>
      )}

      {category === 'watches' && (
        <g>
          <rect x="88" y="22" width="44" height="36" rx="6" fill={`url(#${gradId})`} opacity="0.88" />
          <rect x="88" y="132" width="44" height="36" rx="6" fill={`url(#${gradId})`} opacity="0.88" />
          <circle cx="110" cy="95" r="46" fill="#15120e" stroke={`url(#${gradId})`} strokeWidth="7" />
          <circle cx="110" cy="95" r="37" stroke={p.light} strokeWidth="1" opacity="0.55" />
          <line x1="110" y1="95" x2="110" y2="70" stroke={p.light} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="110" y1="95" x2="128" y2="103" stroke={p.mid} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="110" cy="95" r="3.5" fill={p.light} />
        </g>
      )}

      {category === 'sets' && (
        <g>
          <path
            d="M48 34 C58 92, 86 112, 110 112 C134 112, 162 92, 172 34"
            stroke={`url(#${gradId})`}
            strokeWidth="4.2"
          />
          <polygon points="110,104 123,124 110,145 97,124" fill={`url(#${gemId})`} stroke={p.light} strokeWidth="1.4" />
          <circle cx="62" cy="136" r="16" stroke={`url(#${gradId})`} strokeWidth="4.5" />
          <circle cx="158" cy="136" r="16" stroke={`url(#${gradId})`} strokeWidth="4.5" />
          <circle cx="62" cy="120" r="5" fill={`url(#${gemId})`} />
          <circle cx="158" cy="120" r="5" fill={`url(#${gemId})`} />
        </g>
      )}

      {(category === 'rings' || !['necklaces', 'earrings', 'bracelets', 'watches', 'sets'].includes(category)) && (
        <g>
          <ellipse
            cx="110"
            cy="115"
            rx="50"
            ry="42"
            stroke={`url(#${gradId})`}
            strokeWidth="10.5"
          />
          <ellipse
            cx="110"
            cy="115"
            rx="44"
            ry="36"
            stroke={p.light}
            strokeWidth="1.4"
            opacity="0.65"
          />
          <path d="M90 73 L110 54 L130 73" stroke={`url(#${gradId})`} strokeWidth="4" strokeLinejoin="round" />
          <polygon
            points="110,34 132,54 121,76 99,76 88,54"
            fill={`url(#${gemId})`}
            stroke={p.light}
            strokeWidth="1.6"
          />
          <line x1="88" y1="54" x2="132" y2="54" stroke="#ffffff" strokeWidth="1.2" opacity="0.8" />
          <line x1="110" y1="34" x2="110" y2="76" stroke="#ffffff" strokeWidth="1" opacity="0.6" />
        </g>
      )}
    </motion.svg>
  );
}

export default function ProductCard({
  product = DEFAULT_PRODUCT,
  viewMode = 'grid', // 'grid' | 'list'
  currency = 'UZS',
  theme = 'dark',
  isWishlisted = false,
  isCompared = false,
  cartQuantity = 0,
  onToggleWishlist = () => {},
  onToggleCompare = () => {},
  onAddToCart = () => {},
  onUpdateQuantity = () => {},
  onQuickView = () => {},
  index = 0,
}) {
  const availableMetals = product.availableMetals?.length
    ? product.availableMetals
    : ['yellow', 'white', 'rose'];

  const [selectedMetal, setSelectedMetal] = useState(
    product.defaultMetal || availableMetals[0]
  );
  const [selectedSize, setSelectedSize] = useState(
    product.sizes?.[1] || product.sizes?.[0] || '17'
  );
  const [activeAngle, setActiveAngle] = useState(0);
  const [showCertPanel, setShowCertPanel] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [heartBurst, setHeartBurst] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

  const cardRef = useRef(null);

  // Smooth 3D tilt physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 240,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 240,
    damping: 26,
  });

  const activeMetalObj = METAL_FINISHES[selectedMetal] || METAL_FINISHES.yellow;

  const finalPriceUZS = useMemo(() => {
    const base = product.priceUZS || product.price || 0;
    const defaultDelta = METAL_FINISHES[product.defaultMetal]?.deltaUZS || 0;
    return Math.max(0, base + (activeMetalObj.deltaUZS - defaultDelta));
  }, [product.priceUZS, product.price, product.defaultMetal, activeMetalObj]);

  const oldPriceAdjusted = useMemo(() => {
    if (!product.oldPriceUZS) return null;
    const defaultDelta = METAL_FINISHES[product.defaultMetal]?.deltaUZS || 0;
    return product.oldPriceUZS + (activeMetalObj.deltaUZS - defaultDelta);
  }, [product.oldPriceUZS, product.defaultMetal, activeMetalObj]);

  const discountPercent = useMemo(() => {
    if (!oldPriceAdjusted || oldPriceAdjusted <= finalPriceUZS) return null;
    return Math.round(((oldPriceAdjusted - finalPriceUZS) / oldPriceAdjusted) * 100);
  }, [oldPriceAdjusted, finalPriceUZS]);

  const monthlyInstallment = useMemo(
    () => Math.round(finalPriceUZS / 12),
    [finalPriceUZS]
  );

  const handleMouseMove = (event) => {
    if (!cardRef.current || viewMode === 'list') return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    setSpotlight({ x: Math.round(px * 100), y: Math.round(py * 100) });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleWishlistClick = () => {
    if (!isWishlisted) {
      setHeartBurst(true);
      setTimeout(() => setHeartBurst(false), 650);
    }
    onToggleWishlist(product.id);
  };

  const handleAddClick = () => {
    const payload = {
      ...product,
      selectedMetal,
      selectedMetalLabel: activeMetalObj.label,
      selectedSize,
      priceUZS: finalPriceUZS,
    };
    onAddToCart(payload);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const stockLabel = useMemo(() => {
    if (product.stock === 0) return { text: 'Buyurtma asosida (5 kun)', tone: 'order' };
    if (product.stock <= 2) return { text: `Oxirgi ${product.stock} dona qoldi`, tone: 'low' };
    return { text: 'Butikda mavjud', tone: 'ok' };
  }, [product.stock]);

  return (
    <motion.article
      ref={cardRef}
      className={`oz-card ${viewMode === 'list' ? 'oz-card--list' : ''} ${
        theme === 'light' ? 'oz-card--light' : ''
      }`}
      style={
        viewMode === 'grid'
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              '--oz-spot-x': `${spotlight.x}%`,
              '--oz-spot-y': `${spotlight.y}%`,
              '--oz-metal-glow': activeMetalObj.glow,
            }
          : undefined
      }
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dynamic Gold Specular Spotlight */}
      <div className="oz-card-spotlight" aria-hidden="true" />

      {/* 1. Media / Showcase Stage */}
      <div className="oz-card-media">
        {/* Top Badges */}
        <div className="oz-card-badges">
          {product.badge && (
            <span className="oz-card-pill oz-card-pill--gold">
              <Icons.Sparkle />
              {product.badge}
            </span>
          )}
          {discountPercent && (
            <span className="oz-card-pill oz-card-pill--sale">-{discountPercent}%</span>
          )}
          {product.isNew && !discountPercent && (
            <span className="oz-card-pill oz-card-pill--new">2026</span>
          )}
        </div>

        {/* Floating Quick-Actions Dock */}
        <div className="oz-card-dock">
          <motion.button
            type="button"
            className={`oz-dock-btn ${isWishlisted ? 'is-wishlisted' : ''}`}
            onClick={handleWishlistClick}
            whileTap={{ scale: 0.85 }}
            aria-label="Sevimlilarga qo‘shish"
            title="Sevimlilar"
          >
            <Icons.Heart filled={isWishlisted} />
            <AnimatePresence>
              {heartBurst && (
                <motion.span
                  className="oz-heart-burst"
                  initial={{ scale: 0.4, opacity: 1 }}
                  animate={{ scale: 2.1, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55 }}
                />
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            className="oz-dock-btn"
            onClick={() =>
              onQuickView({
                ...product,
                selectedMetal,
                selectedSize,
                priceUZS: finalPriceUZS,
              })
            }
            whileTap={{ scale: 0.88 }}
            aria-label="Tezkor ko‘rish"
            title="Tezkor ko‘rish"
          >
            <Icons.Eye />
          </motion.button>

          <motion.button
            type="button"
            className={`oz-dock-btn ${isCompared ? 'is-compared' : ''}`}
            onClick={() => onToggleCompare(product.id)}
            whileTap={{ scale: 0.88 }}
            aria-label="Taqqoslash"
            title="Taqqoslash"
          >
            <Icons.Compare />
          </motion.button>
        </div>

        {/* Jewelry Stage (Raster image if supplied, otherwise crisp custom SVG) */}
        <div
          className="oz-card-stage"
          onClick={() =>
            onQuickView({
              ...product,
              selectedMetal,
              selectedSize,
              priceUZS: finalPriceUZS,
            })
          }
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              onQuickView({
                ...product,
                selectedMetal,
                selectedSize,
                priceUZS: finalPriceUZS,
              });
            }
          }}
        >
          <div className="oz-stage-aura" />
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="oz-card-img"
              loading="lazy"
            />
          ) : (
            <JewelryArtwork
              category={product.category}
              metal={selectedMetal}
              angle={activeAngle}
            />
          )}
        </div>

        {/* Angle Switcher & Purity Pill */}
        <div className="oz-stage-footer">
          <div className="oz-angle-tabs" role="tablist" aria-label="Ko‘rinish burchagi">
            {ANGLE_LABELS.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                role="tab"
                aria-selected={activeAngle === idx}
                className={`oz-angle-dot ${activeAngle === idx ? 'is-active' : ''}`}
                onClick={() => setActiveAngle(idx)}
                title={lbl}
              >
                <span />
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`oz-cert-trigger ${showCertPanel ? 'is-open' : ''}`}
            onClick={() => setShowCertPanel((prev) => !prev)}
          >
            <Icons.Shield />
            <span>{product.purity || '585'} Proba</span>
          </button>
        </div>

        {/* Expandable Assay & GIA Certificate Overlay */}
        <AnimatePresence>
          {showCertPanel && (
            <motion.div
              className="oz-cert-overlay"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.22 }}
            >
              <div className="oz-cert-head">
                <span>Sertifikat va Asillik</span>
                <button type="button" onClick={() => setShowCertPanel(false)}>
                  Yopish
                </button>
              </div>
              <p className="oz-cert-code">{product.certificate || 'Davlat Asillik Palatasi Muhri'}</p>
              <p className="oz-cert-note">{product.craftNote}</p>
              <div className="oz-cert-meta">
                <span>SKU: {product.sku || product.id}</span>
                <span>{product.boutique || 'Toshkent Flagman'}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2. Content & Specifications */}
      <div className="oz-card-body">
        <div className="oz-card-top-meta">
          <span className="oz-card-cat">{product.categoryLabel || 'Zargarlik buyumi'}</span>
          <span className="oz-card-rating">
            <Icons.Star />
            <strong>{product.rating || '4.9'}</strong>
            <span>({product.reviewsCount || 24})</span>
          </span>
        </div>

        <h3 className="oz-card-title">
          <button
            type="button"
            onClick={() =>
              onQuickView({
                ...product,
                selectedMetal,
                selectedSize,
                priceUZS: finalPriceUZS,
              })
            }
          >
            {product.name}
          </button>
        </h3>

        {/* Technical Jewelry Specs Strip */}
        <div className="oz-specs-strip">
          <div className="oz-spec-chip">
            <span>Vazn:</span>
            <strong>{product.weightGrams ? `${product.weightGrams} g` : '4.2 g'}</strong>
          </div>
          <div className="oz-spec-chip">
            <span>Tosh:</span>
            <strong>{product.stone || 'Tabiiy brilliant'}</strong>
          </div>
        </div>

        {/* Alloy / Metal Swatch Picker */}
        <div className="oz-variants-row">
          <div className="oz-swatches">
            <span className="oz-var-label">Metall: {activeMetalObj.label}</span>
            <div className="oz-swatch-list">
              {availableMetals.map((mKey) => {
                const m = METAL_FINISHES[mKey];
                if (!m) return null;
                const active = selectedMetal === mKey;
                return (
                  <button
                    key={mKey}
                    type="button"
                    className={`oz-swatch-btn ${active ? 'is-active' : ''}`}
                    onClick={() => setSelectedMetal(mKey)}
                    aria-label={m.label}
                    title={m.label}
                  >
                    <span className="oz-swatch-fill" style={{ background: m.swatch }} />
                  </button>
                );
              })}
            </div>
          </div>

          {product.sizes && product.sizes.length > 0 && (
            <div className="oz-sizes">
              <span className="oz-var-label">O‘lcham:</span>
              <div className="oz-size-pills">
                {product.sizes.slice(0, 4).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`oz-size-pill ${selectedSize === sz ? 'is-active' : ''}`}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Price, Installment & Stock */}
        <div className="oz-card-footer">
          <div className="oz-price-block">
            <div className="oz-price-row">
              <motion.span
                key={`${finalPriceUZS}-${currency}`}
                className="oz-price-current"
                initial={{ opacity: 0.4, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
              >
                {formatPrice(finalPriceUZS, currency)}
              </motion.span>
              {oldPriceAdjusted && (
                <span className="oz-price-old">
                  {formatPrice(oldPriceAdjusted, currency)}
                </span>
              )}
            </div>

            <div className="oz-installment-line">
              <span>0% Bo‘lib to‘lash:</span>
              <strong>{formatPrice(monthlyInstallment, currency)} / oy</strong>
            </div>

            <div className={`oz-stock-line oz-stock-line--${stockLabel.tone}`}>
              <span className="oz-stock-dot" />
              <span>{stockLabel.text}</span>
            </div>
          </div>

          {/* Action CTA / Quantity Stepper */}
          <div className="oz-card-cta-wrap">
            {cartQuantity > 0 ? (
              <div className="oz-qty-stepper">
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(product.id, -1)}
                  aria-label="Kamaytirish"
                >
                  −
                </button>
                <span>{cartQuantity} dona</span>
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(product.id, 1)}
                  aria-label="Ko‘paytirish"
                >
                  +
                </button>
              </div>
            ) : (
              <motion.button
                type="button"
                className={`oz-add-btn ${justAdded ? 'is-added' : ''}`}
                onClick={handleAddClick}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                <span className="oz-add-icon">
                  {justAdded ? <Icons.Check /> : <Icons.Bag />}
                </span>
                <span>{justAdded ? 'Savatga qo‘shildi' : 'Savatga qo‘shish'}</span>
              </motion.button>
            )}

            <button
              type="button"
              className="oz-detail-btn"
              onClick={() =>
                onQuickView({
                  ...product,
                  selectedMetal,
                  selectedSize,
                  priceUZS: finalPriceUZS,
                })
              }
              title="Batafsil ma’lumot"
            >
              <Icons.Info />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

