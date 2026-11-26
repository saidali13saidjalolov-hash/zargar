import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import './ProductCard.css';

/**
 * NZARGAR — Hashamatli Zargarlik Buyumi Kartochkasi (Luxury Product Card)
 * Fayl: src/components/ProductCard.jsx
 * Arxitektura: Senior React Component
 * Xususiyatlar:
 *  - 3D Perspektiv Tilt va Yorug'lik Refleksiyasi (Diamond Light Glare Motion)
 *  - Ko'p rakursli rasm galereyasi (Hover/Click almashtirish + Yuklanish skeletoni)
 *  - Sevimlilar (Wishlist) yurakcha mikro-animatsiyasi va zarralar portlashi
 *  - Xalqaro GIA/IGI sertifikat va gemmologik pasport tezkor ko'rinishi
 *  - 12 oylik foizsiz bo'lib to'lash (Muddatli to'lov) avtomatik kalkulyatori
 *  - Savatga qo'shishning jonli tasdiqlash holati va tezkor ko'rish (Quick View)
 */

const GEMSTONE_ACCENTS = {
  Brilliant: {
    color: '#e8f4ff',
    glow: 'rgba(200, 232, 255, 0.45)',
    label: 'Tabiiy Brilliant (VVS1)'
  },
  Zumrad: {
    color: '#2ecc71',
    glow: 'rgba(46, 204, 113, 0.35)',
    label: 'Kolumbiya Zumradi'
  },
  Yoqut: {
    color: '#ff4d6d',
    glow: 'rgba(255, 77, 109, 0.35)',
    label: 'Birma Yoquti'
  },
  Sapfir: {
    color: '#4ea8de',
    glow: 'rgba(78, 168, 222, 0.38)',
    label: 'Seylon Ko‘k Sapfiri'
  },
  Marvarid: {
    color: '#fdf6ec',
    glow: 'rgba(253, 246, 236, 0.4)',
    label: 'Janubiy Dengiz Marvaridi'
  },
  Toshsiz: {
    color: '#d4af37',
    glow: 'rgba(212, 175, 55, 0.35)',
    label: 'Sof Quyma Oltin'
  }
};

const METAL_DOT_STYLES = {
  '750 Oq Oltin': 'linear-gradient(135deg, #ffffff 0%, #c6d0dc 100%)',
  '585 Oq Oltin': 'linear-gradient(135deg, #f3f6fa 0%, #bcc6d4 100%)',
  '750 Sariq Oltin': 'linear-gradient(135deg, #fae596 0%, #d4af37 100%)',
  '585 Sariq Oltin': 'linear-gradient(135deg, #f5dc84 0%, #c49b27 100%)',
  '750 Pushti Oltin': 'linear-gradient(135deg, #f7c7bb 0%, #d98878 100%)',
  '585 Pushti Oltin': 'linear-gradient(135deg, #f2bfb2 0%, #cf7e6e 100%)',
  'Platina 950': 'linear-gradient(135deg, #e6e8ec 0%, #8d939e 100%)'
};

const FALLBACK_JEWELRY_IMAGE =
  'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85';

function ProductCard({
  product,
  isFavorite = false,
  onToggleFavorite,
  onAddToCart,
  onQuickView,
  formatPrice
}) {
  // Galereya va rasm yuklanishi holatlari
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // 3D Tilt va Yorug'lik refleksi koordinatalari
  const [tiltState, setTiltState] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    isHovered: false
  });

  // Sevimlilar (Wishlist) portlash animatsiyasi
  const [favBurst, setFavBurst] = useState(false);

  // Savatga qo'shildi tasdiqlash holati
  const [isAddedFeedback, setIsAddedFeedback] = useState(false);

  // Gemmologik pasport (Sertifikat va 12 oylik bo'lib to'lash) ochiq/yopiqligi
  const [isPassportOpen, setIsPassportOpen] = useState(false);

  const cardRef = useRef(null);
  const addedTimerRef = useRef(null);
  const burstTimerRef = useRef(null);

  // Mahsulot o'zgarganda rasm indeksini tiklash
  useEffect(() => {
    setActiveImgIndex(0);
    setImageLoaded(false);
    setImageError(false);
    setIsPassportOpen(false);
  }, [product?.id]);

  // Taymerlarni tozalash
  useEffect(() => {
    return () => {
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
      if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
    };
  }, []);

  // Rasmlar ro'yxati (xavfsiz fallback bilan)
  const productImages = useMemo(() => {
    if (Array.isArray(product?.images) && product.images.length > 0) {
      return product.images;
    }
    return [FALLBACK_JEWELRY_IMAGE];
  }, [product?.images]);

  // 12 oylik foizsiz bo'lib to'lash hisob-kitobi
  const monthlyInstallment = useMemo(() => {
    if (!product?.price) return 0;
    return Math.round(product.price / 12);
  }, [product?.price]);

  // Tejash summasi (agar chegirma mavjud bo'lsa)
  const savingsAmount = useMemo(() => {
    if (product?.oldPrice && product.oldPrice > product.price) {
      return product.oldPrice - product.price;
    }
    return 0;
  }, [product?.oldPrice, product?.price]);

  // Tosh va metall vizual konfiguratsiyasi
  const gemstoneMeta = useMemo(() => {
    return (
      GEMSTONE_ACCENTS[product?.gemstone] || {
        color: '#d4af37',
        glow: 'rgba(212, 175, 55, 0.35)',
        label: product?.gemstone || 'Tabiiy Tosh'
      }
    );
  }, [product?.gemstone]);

  const metalGradient = useMemo(() => {
    return (
      METAL_DOT_STYLES[product?.metal] ||
      'linear-gradient(135deg, #fae596 0%, #d4af37 100%)'
    );
  }, [product?.metal]);

  // Narxni formatlash yordamchisi
  const renderPrice = useCallback(
    (value) => {
      if (typeof formatPrice === 'function') {
        return formatPrice(value);
      }
      return `${Number(value || 0).toLocaleString('ru-RU')} so‘m`;
    },
    [formatPrice]
  );

  // 3D Tilt va Yorug'lik Glare harakati (faqat desktop kursorda)
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * 9; // -4.5deg .. +4.5deg
    const rotateX = (0.5 - relY) * 9; // -4.5deg .. +4.5deg

    setTiltState({
      rotateX: Number(rotateX.toFixed(2)),
      rotateY: Number(rotateY.toFixed(2)),
      glareX: Math.round(relX * 100),
      glareY: Math.round(relY * 100),
      isHovered: true
    });
  };

  const handleMouseEnter = () => {
    setTiltState((prev) => ({ ...prev, isHovered: true }));
    if (productImages.length > 1) {
      setActiveImgIndex(1);
    }
  };

  const handleMouseLeave = () => {
    setTiltState({
      rotateX: 0,
      rotateY: 0,
      glareX: 50,
      glareY: 50,
      isHovered: false
    });
    setActiveImgIndex(0);
  };

  // Galereya rasmini qo'lda almashtirish
  const handleSwitchImage = (e, direction) => {
    e.stopPropagation();
    if (productImages.length <= 1) return;
    setActiveImgIndex((prev) => {
      const total = productImages.length;
      return (prev + direction + total) % total;
    });
  };

  // Sevimlilar (Wishlist) tugmasini bosish
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    if (!isFavorite) {
      setFavBurst(true);
      if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
      burstTimerRef.current = setTimeout(() => {
        setFavBurst(false);
      }, 700);
    }
    onToggleFavorite?.(product.id);
  };

  // Savatga qo'shish tugmasini bosish
  const handleAddToCartClick = (e) => {
    e.stopPropagation();
    onAddToCart?.(product);
    setIsAddedFeedback(true);
    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => {
      setIsAddedFeedback(false);
    }, 1600);
  };

  // Gemmologik pasportni ochish/yopish
  const handleTogglePassport = (e) => {
    e.stopPropagation();
    setIsPassportOpen((prev) => !prev);
  };

  // Yulduzchali reytingni chizish
  const renderRatingStars = (ratingValue = 5) => {
    const fullStars = Math.round(ratingValue);
    return Array.from({ length: 5 }, (_, idx) => (
      <span
        key={idx}
        className={`nz-card-star ${idx < fullStars ? 'is-filled' : ''}`}
        aria-hidden="true"
      >
        ★
      </span>
    ));
  };

  if (!product) return null;

  const currentSrc = imageError
    ? FALLBACK_JEWELRY_IMAGE
    : productImages[activeImgIndex] || productImages[0];

  const cardDynamicStyle = {
    transform: tiltState.isHovered
      ? `perspective(1000px) rotateX(${tiltState.rotateX}deg) rotateY(${tiltState.rotateY}deg) translateY(-6px)`
      : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
    '--glare-x': `${tiltState.glareX}%`,
    '--glare-y': `${tiltState.glareY}%`,
    '--gem-glow': gemstoneMeta.glow
  };

  return (
    <article
      ref={cardRef}
      className={`nz-product-card nz-reveal nz-revealed ${
        tiltState.isHovered ? 'is-hovered' : ''
      } ${isFavorite ? 'is-favorited' : ''}`}
      style={cardDynamicStyle}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onQuickView?.(product)}
    >
      {/* Dinamik olmos yorug'lik refleksi (Specular Glare Layer) */}
      <div className="nz-card-glare" aria-hidden="true" />

      {/* 1. YUQORI MEDIA VA GALEREYA BLOKI */}
      <div className="nz-card-media">
        {/* Skeleton Shimmer yuklanish vaqtida */}
        {!imageLoaded && <div className="nz-card-skeleton" aria-hidden="true" />}

        <img
          src={currentSrc}
          alt={product.name}
          loading="lazy"
          className={`nz-card-img ${imageLoaded ? 'is-loaded' : ''}`}
          onLoad={() => setImageLoaded(true)}
          onError={() => {
            setImageError(true);
            setImageLoaded(true);
          }}
        />

        {/* Yuqori chap burchak: Eksklyuziv / Chegirma nishonlari */}
        <div className="nz-card-badges">
          {product.badge && (
            <span
              className={`nz-card-badge ${
                product.badge.includes('%')
                  ? 'nz-card-badge--discount'
                  : 'nz-card-badge--gold'
              }`}
            >
              {product.badge}
            </span>
          )}

          {product.discount > 0 && !product.badge?.includes('%') && (
            <span className="nz-card-badge nz-card-badge--discount">
              −{product.discount}%
            </span>
          )}
        </div>

        {/* Yuqori o'ng burchak: SEVIMLILAR (WISHLIST) YURAKCHA TUGMASI */}
        <button
          type="button"
          className={`nz-card-fav-btn ${isFavorite ? 'is-active' : ''} ${
            favBurst ? 'is-bursting' : ''
          }`}
          onClick={handleFavoriteClick}
          aria-label={
            isFavorite
              ? `${product.name} ni sevimlilardan olib tashlash`
              : `${product.name} ni sevimlilarga qo‘shish`
          }
          aria-pressed={isFavorite}
          title={isFavorite ? 'Sevimlilarda saqlangan' : 'Sevimlilarga qo‘shish'}
        >
          <span className="nz-fav-ring" aria-hidden="true" />
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill={isFavorite ? 'currentColor' : 'none'}
          >
            <path
              d="M12 20.5C12 20.5 3.5 15.1 3.5 8.8C3.5 6.1 5.6 4 8.2 4C9.8 4 11.2 4.8 12 6C12.8 4.8 14.2 4 15.8 4C18.4 4 20.5 6.1 20.5 8.8C20.5 15.1 12 20.5 12 20.5Z"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Ko'p rasmli galereya navigatsiyasi */}
        {productImages.length > 1 && (
          <>
            <button
              type="button"
              className="nz-card-gallery-arrow nz-card-gallery-arrow--prev"
              onClick={(e) => handleSwitchImage(e, -1)}
              aria-label="Oldingi rasm"
            >
              ‹
            </button>
            <button
              type="button"
              className="nz-card-gallery-arrow nz-card-gallery-arrow--next"
              onClick={(e) => handleSwitchImage(e, 1)}
              aria-label="Keyingi rasm"
            >
              ›
            </button>

            <div
              className="nz-card-dots"
              onClick={(e) => e.stopPropagation()}
              role="tablist"
              aria-label="Mahsulot rasmlari"
            >
              {productImages.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`nz-card-dot ${
                    activeImgIndex === idx ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveImgIndex(idx)}
                  aria-label={`${idx + 1}-rasm`}
                />
              ))}
            </div>
          </>
        )}

        {/* Pastki hover paneli: Tezkor ko'rish va Gemmologik Pasport */}
        <div className="nz-card-hover-bar" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="nz-card-quickview-btn"
            onClick={() => onQuickView?.(product)}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path
                d="M2 12C4.5 7 8 4.5 12 4.5C16 4.5 19.5 7 22 12C19.5 17 16 19.5 12 19.5C8 19.5 4.5 17 2 12Z"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle
                cx="12"
                cy="12"
                r="3"
                stroke="currentColor"
                strokeWidth="1.8"
              />
            </svg>
            <span>Tezkor ko‘rish</span>
          </button>

          <button
            type="button"
            className={`nz-card-cert-toggle ${isPassportOpen ? 'is-open' : ''}`}
            onClick={handleTogglePassport}
            title="Gemmologik pasport va sertifikat"
          >
            <span>GIA / Pasport</span>
          </button>
        </div>

        {/* Interaktiv Gemmologik Pasport Qatlami */}
        {isPassportOpen && (
          <div
            className="nz-card-passport-overlay"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="nz-passport-head">
              <span>GEMMOLOGIK PASPORT</span>
              <button
                type="button"
                onClick={handleTogglePassport}
                aria-label="Pasportni yopish"
              >
                ✕
              </button>
            </div>
            <ul className="nz-passport-list">
              <li>
                <span>Sertifikat ID:</span>
                <strong>{product.certificate}</strong>
              </li>
              <li>
                <span>Metall va Proba:</span>
                <strong>{product.metal}</strong>
              </li>
              <li>
                <span>Asosiy Tosh:</span>
                <strong>
                  {gemstoneMeta.label} ({product.carat})
                </strong>
              </li>
              <li>
                <span>Sof Oltin Vazni:</span>
                <strong>{product.weight} gramm</strong>
              </li>
              <li>
                <span>O‘lchamlar:</span>
                <strong>{product.sizes?.join(', ')}</strong>
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* 2. KARTOCHKA ASOSIY MA'LUMOTLARI */}
      <div className="nz-card-body">
        {/* Kategoriya va Reyting qatori */}
        <div className="nz-card-top-meta">
          <span className="nz-card-category">{product.category}</span>

          <div className="nz-card-rating" title={`${product.rating} / 5.0`}>
            <div className="nz-card-stars">{renderRatingStars(product.rating)}</div>
            <span className="nz-card-reviews">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Mahsulot Nomi va Tavsifi */}
        <h3 className="nz-card-title">{product.name}</h3>
        <p className="nz-card-subtitle">{product.subtitle}</p>

        {/* Metall, Tosh Karati va Vazn Indikatorlari */}
        <div className="nz-card-specs-strip">
          <div className="nz-spec-chip" title="Metall va probasi">
            <span
              className="nz-spec-metal-dot"
              style={{ background: metalGradient }}
            />
            <span>{product.metal}</span>
          </div>

          <div className="nz-spec-chip" title="Qimmatbaho tosh karati">
            <span
              className="nz-spec-gem-dot"
              style={{ backgroundColor: gemstoneMeta.color }}
            />
            <span>
              {product.gemstone}
              {product.carat !== '0.00 ct' ? ` • ${product.carat}` : ''}
            </span>
          </div>

          <div className="nz-spec-chip" title="Sof oltin vazni">
            <span>{product.weight} gr</span>
          </div>
        </div>

        {/* Narx va 12 Oylik Bo'lib To'lash Bloki */}
        <div className="nz-card-pricing-box">
          <div className="nz-card-price-main">
            <strong className="nz-card-current-price">
              {renderPrice(product.price)}
            </strong>

            {product.oldPrice && (
              <div className="nz-card-old-price-row">
                <del>{renderPrice(product.oldPrice)}</del>
                {savingsAmount > 0 && (
                  <span className="nz-card-save-tag">
                    Tejash: {renderPrice(savingsAmount)}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="nz-card-installment">
            <span className="nz-installment-badge">0% Muddatli to‘lov</span>
            <small>
              <strong>{renderPrice(monthlyInstallment)}</strong> / oyiga (12 oy)
            </small>
          </div>
        </div>

        {/* Pastki Harakat Tugmalari: Savatga Qo'shish va Batafsil */}
        <div className="nz-card-footer-actions">
          <button
            type="button"
            className={`nz-card-add-btn ${isAddedFeedback ? 'is-added' : ''}`}
            onClick={handleAddToCartClick}
            disabled={!product.inStock}
          >
            {isAddedFeedback ? (
              <>
                <span className="nz-check-icon">✓</span>
                <span>Savatga qo‘shildi</span>
              </>
            ) : (
              <>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 7H18L19 20H5L6 7Z"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 7V6C9 4.34315 10.3431 3 12 3C13.6569 3 15 4.34315 15 6V7"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                </svg>
                <span>Savatga qo‘shish</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="nz-card-detail-btn"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView?.(product);
            }}
            title="O‘lcham va bepul gravirovka tanlash"
            aria-label="O‘lcham va gravirovka"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5V19M5 12H19"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;