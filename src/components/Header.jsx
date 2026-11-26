import React, { useState, useEffect, useRef, useCallback } from 'react';
import './Header.css';

/**
 * NZARGAR — Yuqori Navigatsiya, Mega-Menyu, Jonli Qidiruv va VIP Konsyerj Paneli
 * Fayl: src/components/Header.jsx
 * Xususiyatlar:
 *  - Scroll progress chizig'i va dinamik glassmorphism effektlari
 *  - Kengaytirilgan zargarlik Mega-Menyusi (Kategoriyalar, Metallar, VIP Vitrina)
 *  - Klaviatura tezkor tugmalari (Ctrl+K / "/" qidiruv uchun, Esc yopish uchun)
 *  - Sevimlilar (Wishlist) va Savat indikatorlarining jonli pulse animatsiyasi
 *  - Toshkent va Samarqand butiklariga shaxsiy tashrif band qilish oynasi
 *  - To'liq responsiv mobil menyu tortmasi
 */

const ANNOUNCEMENT_SLIDES = [
  {
    id: 'ann-1',
    badge: 'EKSKLYUZIV',
    text: 'Barcha brilliant buyumlar xalqaro GIA va IGI sertifikatlari bilan taqdim etiladi'
  },
  {
    id: 'ann-2',
    badge: 'AKSIYA',
    text: 'Birinchi buyurtma uchun NZARGAR10 promo-kodi orqali 10% maxsus chegirma'
  },
  {
    id: 'ann-3',
    badge: 'VIP SERVIS',
    text: 'O‘zbekiston bo‘ylab sug‘urtalangan bepul kuryerlik yetkazib berish va gravirovka'
  },
  {
    id: 'ann-4',
    badge: 'MUDDATLI TO‘LOV',
    text: '12 oygacha boshlang‘ich to‘lovsiz va foizsiz halol bo‘lib to‘lash imkoniyati'
  }
];

const MEGA_MENU_CATEGORIES = [
  {
    name: 'Uzuklar',
    uzLabel: 'Uzuklar',
    desc: 'Unashtiruv soliterlari, nikoh va brilliant uzuklar',
    count: '42 model',
    tag: 'Top'
  },
  {
    name: 'Marjonlar',
    uzLabel: 'Marjon va Kulonlar',
    desc: 'Zumrad, sapfir va sof oltin zanjirli marjonlar',
    count: '28 model',
    tag: null
  },
  {
    name: 'Bilaguzuklar',
    uzLabel: 'Bilaguzuklar',
    desc: 'Klassik tennis bilaguzuklar va milliy naqshli karkaslar',
    count: '19 model',
    tag: 'Yangi'
  },
  {
    name: 'Sirg‘alar',
    uzLabel: 'Sirg‘alar',
    desc: 'Janubiy dengiz marvaridlari va kechki bazm sirg‘alari',
    count: '34 model',
    tag: null
  },
  {
    name: 'To‘plamlar',
    uzLabel: 'Kelinlik To‘plamlari',
    desc: 'Uzuk, sirg‘a va marjondan iborat shohona ansambllar',
    count: '15 model',
    tag: 'VIP'
  }
];

const MEGA_MENU_METALS = [
  {
    title: '750 Probali Oq Oltin',
    note: 'Rodiy qoplamali yuqori yorqinlik',
    swatch: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
  },
  {
    title: '750 Probali Sariq Oltin',
    note: 'Klassik qirollik oltin jilosi',
    swatch: 'linear-gradient(135deg, #f6e29c 0%, #d4af37 100%)'
  },
  {
    title: '585 Probali Pushti Oltin',
    note: 'Nafis va zamonaviy iliq tus',
    swatch: 'linear-gradient(135deg, #f4c4b8 0%, #d98a7c 100%)'
  },
  {
    title: '950 Probali Sof Platina',
    note: 'Eng mustahkam va gipoallergen metall',
    swatch: 'linear-gradient(135deg, #e2e4e8 0%, #8e949e 100%)'
  }
];

const TRENDING_SEARCHES = [
  'Brilliant',
  'Nikoh uzugi',
  '750 Oq Oltin',
  'Zumrad',
  'Marvarid',
  'To‘plam'
];

const BOUTIQUE_LOCATIONS = [
  {
    id: 'tashkent-flagship',
    city: 'Toshkent Flagman Butik',
    address: 'Amir Temur shoh ko‘chasi, 108 (Tashkent City yonida)',
    hours: 'Har kuni: 10:00 – 21:00',
    phone: '+998 71 200 77 50'
  },
  {
    id: 'samarkand-boutique',
    city: 'Samarqand Premium Salon',
    address: 'Registon ko‘chasi, 24, Grand Heritage majmuasi',
    hours: 'Har kuni: 10:00 – 20:00',
    phone: '+998 66 230 77 50'
  }
];

function Header({
  categories = [],
  activeCategory = 'Barchasi',
  onSelectCategory,
  searchQuery = '',
  onSearchChange,
  favoritesCount = 0,
  cartCount = 0,
  onOpenFavorites,
  onOpenCart,
  onScrollToBespoke
}) {
  // Scroll va vizual holatlar
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Announcement ticker holati
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [isTickerPaused, setIsTickerPaused] = useState(false);

  // Mega-menyu va Qidiruv paneli holatlari
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileAccordionOpen, setMobileAccordionOpen] = useState(true);

  // VIP Showroom / Konsultatsiya band qilish oynasi
  const [isShowroomModalOpen, setIsShowroomModalOpen] = useState(false);
  const [selectedBoutique, setSelectedBoutique] = useState(
    BOUTIQUE_LOCATIONS[0].id
  );
  const [visitForm, setVisitForm] = useState({
    clientName: '',
    clientPhone: '',
    visitDate: '',
    visitTime: '15:00'
  });
  const [visitBooked, setVisitBooked] = useState(false);

  // Badge pulse animatsiyasi uchun oldingi qiymatlarni kuzatish
  const [favPulse, setFavPulse] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const prevFavRef = useRef(favoritesCount);
  const prevCartRef = useRef(cartCount);

  const searchInputRef = useRef(null);
  const megaMenuTimerRef = useRef(null);

  // Scroll progress va sticky header holatini kuzatish
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 28);

      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      if (docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (currentY / docHeight) * 100));
        setScrollProgress(pct);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Yuqori e'lonlar karuseli (har 4.5 soniyada almashadi)
  useEffect(() => {
    if (isTickerPaused) return;
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENT_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isTickerPaused]);

  // Sevimlilar soni o'zgarganda animatsiya ishga tushirish
  useEffect(() => {
    if (favoritesCount !== prevFavRef.current) {
      setFavPulse(true);
      const t = setTimeout(() => setFavPulse(false), 650);
      prevFavRef.current = favoritesCount;
      return () => clearTimeout(t);
    }
  }, [favoritesCount]);

  // Savat soni o'zgarganda animatsiya ishga tushirish
  useEffect(() => {
    if (cartCount !== prevCartRef.current) {
      setCartPulse(true);
      const t = setTimeout(() => setCartPulse(false), 650);
      prevCartRef.current = cartCount;
      return () => clearTimeout(t);
    }
  }, [cartCount]);

  // Klaviatura tezkor tugmalari (Ctrl+K yoki "/" -> Qidiruv, Esc -> Yopish)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        setIsSearchFocused(true);
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
        setIsSearchFocused(true);
      } else if (e.key === 'Escape') {
        setIsMegaMenuOpen(false);
        setIsSearchFocused(false);
        setIsMobileMenuOpen(false);
        setIsShowroomModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Mobil menyu ochilganda sahifa scrollini bloklash
  useEffect(() => {
    if (isMobileMenuOpen || isShowroomModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen, isShowroomModalOpen]);

  // Mega-menyu kechiktirilgan ochish/yopish (silliq hover UX uchun)
  const handleMegaEnter = () => {
    if (megaMenuTimerRef.current) clearTimeout(megaMenuTimerRef.current);
    setIsMegaMenuOpen(true);
  };

  const handleMegaLeave = () => {
    megaMenuTimerRef.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 180);
  };

  const handleCategoryPick = useCallback(
    (categoryName) => {
      onSelectCategory?.(categoryName);
      setIsMegaMenuOpen(false);
      setIsMobileMenuOpen(false);
    },
    [onSelectCategory]
  );

  const handleTrendingSearchClick = (term) => {
    onSearchChange?.(term);
    setIsSearchFocused(false);
    onSelectCategory?.('Barchasi');
  };

  const handleVisitBookingSubmit = (e) => {
    e.preventDefault();
    if (!visitForm.clientName.trim() || !visitForm.clientPhone.trim()) return;
    setVisitBooked(true);
    setTimeout(() => {
      setVisitBooked(false);
      setIsShowroomModalOpen(false);
      setVisitForm({
        clientName: '',
        clientPhone: '',
        visitDate: '',
        visitTime: '15:00'
      });
    }, 2600);
  };

  const currentAnnouncement = ANNOUNCEMENT_SLIDES[announcementIdx];

  return (
    <>
      <header className={`nz-header ${isScrolled ? 'is-scrolled' : ''}`}>
        {/* 1. YUQORI E'LONLAR VA BUTIK MA'LUMOTLARI PANELI */}
        <div
          className="nz-topbar"
          onMouseEnter={() => setIsTickerPaused(true)}
          onMouseLeave={() => setIsTickerPaused(false)}
        >
          <div className="nz-container nz-topbar-inner">
            <div className="nz-topbar-left">
              <span className="nz-live-dot" />
              <span className="nz-topbar-city">Toshkent • Samarqand</span>
              <span className="nz-topbar-sep">|</span>
              <a href="tel:+998712007750" className="nz-topbar-phone">
                +998 (71) 200-77-50
              </a>
            </div>

            <div className="nz-ticker">
              <button
                type="button"
                className="nz-ticker-arrow"
                aria-label="Oldingi e'lon"
                onClick={() =>
                  setAnnouncementIdx(
                    (prev) =>
                      (prev - 1 + ANNOUNCEMENT_SLIDES.length) %
                      ANNOUNCEMENT_SLIDES.length
                  )
                }
              >
                ‹
              </button>

              <div className="nz-ticker-content" key={currentAnnouncement.id}>
                <span className="nz-ticker-badge">
                  {currentAnnouncement.badge}
                </span>
                <p>{currentAnnouncement.text}</p>
              </div>

              <button
                type="button"
                className="nz-ticker-arrow"
                aria-label="Keyingi e'lon"
                onClick={() =>
                  setAnnouncementIdx(
                    (prev) => (prev + 1) % ANNOUNCEMENT_SLIDES.length
                  )
                }
              >
                ›
              </button>
            </div>

            <div className="nz-topbar-right">
              <button
                type="button"
                className="nz-showroom-trigger"
                onClick={() => setIsShowroomModalOpen(true)}
              >
                <span className="nz-diamond-mini">❖</span>
                <span>Butikga yozilish</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2. ASOSIY NAVIGATSIYA VA BREND PANELI */}
        <div className="nz-navbar">
          <div className="nz-container nz-navbar-inner">
            {/* Mobil menyu tugmasi */}
            <button
              type="button"
              className={`nz-burger-btn ${isMobileMenuOpen ? 'is-open' : ''}`}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Menyuni ochish"
              aria-expanded={isMobileMenuOpen}
            >
              <span />
              <span />
              <span />
            </button>

            {/* NZARGAR Brend Logotipi */}
            <a
              href="#top"
              className="nz-brand"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                handleCategoryPick('Barchasi');
              }}
            >
              <div className="nz-brand-emblem" aria-hidden="true">
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20 3L35 14.5L20 37L5 14.5L20 3Z"
                    stroke="url(#nzLogoGrad)"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M5 14.5H35M12.5 14.5L20 3L27.5 14.5M12.5 14.5L20 37L27.5 14.5"
                    stroke="url(#nzLogoGrad)"
                    strokeWidth="1.3"
                  />
                  <defs>
                    <linearGradient
                      id="nzLogoGrad"
                      x1="5"
                      y1="3"
                      x2="35"
                      y2="37"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#FBF3D5" />
                      <stop offset="0.5" stopColor="#D4AF37" />
                      <stop offset="1" stopColor="#9E791C" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="nz-brand-text">
                <span className="nz-brand-name">NZARGAR</span>
                <span className="nz-brand-sub">HAUTE JOAILLERIE</span>
              </div>
            </a>

            {/* Markaziy Navigatsiya Linklari */}
            <nav className="nz-nav-links" aria-label="Asosiy navigatsiya">
              <div
                className="nz-nav-item-mega"
                onMouseEnter={handleMegaEnter}
                onMouseLeave={handleMegaLeave}
              >
                <button
                  type="button"
                  className={`nz-nav-link nz-nav-link-dropdown ${
                    isMegaMenuOpen ? 'is-open' : ''
                  }`}
                  onClick={() => setIsMegaMenuOpen((prev) => !prev)}
                  aria-expanded={isMegaMenuOpen}
                >
                  <span>Kolleksiyalar</span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="nz-chevron"
                  >
                    <path
                      d="M6 9L12 15L18 9"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              {categories.slice(1).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`nz-nav-link ${
                    activeCategory === cat ? 'is-active' : ''
                  }`}
                  onClick={() => handleCategoryPick(cat)}
                >
                  {cat}
                </button>
              ))}

              <button
                type="button"
                className="nz-nav-link nz-nav-link-accent"
                onClick={() => {
                  setIsMegaMenuOpen(false);
                  onScrollToBespoke?.();
                }}
              >
                3D Individual Buyurtma
              </button>
            </nav>

            {/* O'ng Tomon: Qidiruv, Sevimlilar (Wishlist) va Savat */}
            <div className="nz-header-actions">
              {/* Jonli Qidiruv Qutisi */}
              <div
                className={`nz-search-wrapper ${
                  isSearchFocused ? 'is-focused' : ''
                }`}
              >
                <svg
                  className="nz-search-icon"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    cx="11"
                    cy="11"
                    r="7.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M20 20L16.5 16.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>

                <input
                  ref={searchInputRef}
                  type="text"
                  className="nz-search-input"
                  placeholder="Qidirish: uzuk, brilliant..."
                  value={searchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setTimeout(() => setIsSearchFocused(false), 180)}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  aria-label="Zargarlik buyumlarini qidirish"
                />

                {searchQuery ? (
                  <button
                    type="button"
                    className="nz-search-clear"
                    onClick={() => onSearchChange?.('')}
                    aria-label="Qidiruvni tozalash"
                  >
                    ✕
                  </button>
                ) : (
                  <kbd className="nz-search-kbd">/</kbd>
                )}

                {/* Qidiruv Tavsiyalari Popover */}
                {isSearchFocused && (
                  <div className="nz-search-popover">
                    <span className="nz-popover-title">Ommabop so‘rovlar</span>
                    <div className="nz-trending-chips">
                      {TRENDING_SEARCHES.map((term) => (
                        <button
                          key={term}
                          type="button"
                          className="nz-trending-chip"
                          onMouseDown={() => handleTrendingSearchClick(term)}
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* SEVIMLILAR (WISHLIST) TUGMASI */}
              <button
                type="button"
                className={`nz-icon-action ${favPulse ? 'is-pulsing' : ''}`}
                onClick={onOpenFavorites}
                aria-label={`Sevimlilar (${favoritesCount})`}
                title="Sevimli buyumlar"
              >
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill={favoritesCount > 0 ? 'currentColor' : 'none'}
                >
                  <path
                    d="M12 20.5C12 20.5 3.5 15.1 3.5 8.8C3.5 6.1 5.6 4 8.2 4C9.8 4 11.2 4.8 12 6C12.8 4.8 14.2 4 15.8 4C18.4 4 20.5 6.1 20.5 8.8C20.5 15.1 12 20.5 12 20.5Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="nz-action-label">Sevimlilar</span>
                <span
                  className={`nz-count-badge ${
                    favoritesCount > 0 ? 'has-items' : ''
                  }`}
                >
                  {favoritesCount}
                </span>
              </button>

              {/* XARID SAVATI TUGMASI */}
              <button
                type="button"
                className={`nz-icon-action nz-cart-action ${
                  cartPulse ? 'is-pulsing' : ''
                }`}
                onClick={onOpenCart}
                aria-label={`Xarid savati (${cartCount})`}
                title="Xarid savati"
              >
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 7H18L19 20H5L6 7Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 7V6C9 4.34315 10.3431 3 12 3C13.6569 3 15 4.34315 15 6V7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="nz-action-label">Savat</span>
                <span
                  className={`nz-count-badge nz-count-badge--gold ${
                    cartCount > 0 ? 'has-items' : ''
                  }`}
                >
                  {cartCount}
                </span>
              </button>
            </div>
          </div>

          {/* Sahifa Scroll Progress Chizig'i */}
          <div className="nz-scroll-progress-track" aria-hidden="true">
            <div
              className="nz-scroll-progress-bar"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </div>

        {/* 3. KENGAYTIRILGAN ZARGARLIK MEGA-MENYUSI */}
        {isMegaMenuOpen && (
          <div
            className="nz-mega-menu"
            onMouseEnter={handleMegaEnter}
            onMouseLeave={handleMegaLeave}
          >
            <div className="nz-container nz-mega-grid">
              {/* 1-ustun: Kategoriyalar */}
              <div className="nz-mega-col">
                <span className="nz-mega-heading">ZARGARLIK BO‘LIMLARI</span>
                <div className="nz-mega-cat-list">
                  {MEGA_MENU_CATEGORIES.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      className="nz-mega-cat-item"
                      onClick={() => handleCategoryPick(item.name)}
                    >
                      <div>
                        <div className="nz-mega-cat-title">
                          <strong>{item.uzLabel}</strong>
                          {item.tag && (
                            <span className="nz-mega-pill">{item.tag}</span>
                          )}
                        </div>
                        <p>{item.desc}</p>
                      </div>
                      <span className="nz-mega-count">{item.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2-ustun: Qimmatbaho Metallar */}
              <div className="nz-mega-col">
                <span className="nz-mega-heading">QIMMATBAHO METALLAR</span>
                <div className="nz-mega-metals">
                  {MEGA_MENU_METALS.map((metal) => (
                    <div
                      key={metal.title}
                      className="nz-mega-metal-card"
                      onClick={() => handleCategoryPick('Barchasi')}
                    >
                      <span
                        className="nz-metal-swatch"
                        style={{ background: metal.swatch }}
                      />
                      <div>
                        <strong>{metal.title}</strong>
                        <small>{metal.note}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3-ustun: VIP Kolleksiya Reklama Kartasi */}
              <div className="nz-mega-spotlight">
                <img
                  src="https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=700&q=80"
                  alt="Sultonahmad 2026 Kolleksiyasi"
                />
                <div className="nz-mega-spotlight-overlay">
                  <span>YANGI MAVSUM</span>
                  <h4>Sultonahmad Brilliant Kolleksiyasi</h4>
                  <p>
                    Qo‘lda ishlangan 750 probali oq oltin va GIA sertifikatli
                    soliterlar.
                  </p>
                  <button
                    type="button"
                    className="nz-mega-cta"
                    onClick={() => handleCategoryPick('Uzuklar')}
                  >
                    Kolleksiyani ochish →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 4. MOBIL NAVIGATSIYA DRAWER */}
      {isMobileMenuOpen && (
        <div
          className="nz-mobile-backdrop"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <aside
            className="nz-mobile-drawer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Mobil menyu"
          >
            <div className="nz-mobile-drawer-head">
              <span className="nz-brand-name">NZARGAR</span>
              <button
                type="button"
                className="nz-close-btn"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Menyuni yopish"
              >
                ✕
              </button>
            </div>

            <div className="nz-mobile-search">
              <input
                type="text"
                placeholder="Buyum nomi yoki toshni qidiring..."
                value={searchQuery}
                onChange={(e) => onSearchChange?.(e.target.value)}
              />
            </div>

            <div className="nz-mobile-nav-group">
              <button
                type="button"
                className="nz-mobile-accordion-btn"
                onClick={() => setMobileAccordionOpen((prev) => !prev)}
              >
                <span>Zargarlik Kolleksiyalari</span>
                <span>{mobileAccordionOpen ? '−' : '+'}</span>
              </button>

              {mobileAccordionOpen && (
                <div className="nz-mobile-cat-links">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={activeCategory === cat ? 'is-active' : ''}
                      onClick={() => handleCategoryPick(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="nz-mobile-quick-actions">
              <button
                type="button"
                className="nz-mobile-action-row"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenFavorites?.();
                }}
              >
                <span>♥ Sevimlilar ro‘yxati</span>
                <strong>{favoritesCount} ta</strong>
              </button>

              <button
                type="button"
                className="nz-mobile-action-row"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenCart?.();
                }}
              >
                <span>◈ Xarid savati</span>
                <strong>{cartCount} ta</strong>
              </button>

              <button
                type="button"
                className="nz-btn nz-btn-primary nz-btn-full"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onScrollToBespoke?.();
                }}
              >
                3D Individual Buyurtma
              </button>

              <button
                type="button"
                className="nz-btn nz-btn-outline nz-btn-full"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsShowroomModalOpen(true);
                }}
              >
                Butikga Shaxsiy Tashrif
              </button>
            </div>

            <div className="nz-mobile-footer-info">
              <p>Toshkent: Amir Temur shoh ko‘chasi, 108</p>
              <a href="tel:+998712007750">+998 (71) 200-77-50</a>
            </div>
          </aside>
        </div>
      )}

      {/* 5. VIP SHOWROOM / BUTIKGA TASHRIF BAND QILISH MODALI */}
      {isShowroomModalOpen && (
        <div
          className="nz-modal-backdrop"
          onClick={() => setIsShowroomModalOpen(false)}
        >
          <div
            className="nz-showroom-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              className="nz-modal-close"
              onClick={() => setIsShowroomModalOpen(false)}
              aria-label="Yopish"
            >
              ✕
            </button>

            <span className="nz-section-tag">NZARGAR VIP CONCIERGE</span>
            <h3>Butikga Shaxsiy Tashrifni Band Qilish</h3>
            <p className="nz-showroom-sub">
              Shaxsiy gemmolog va stilistimiz siz tanlagan vaqtda barcha
              eksklyuziv modellarni alohida VIP zalda namoyish etadi.
            </p>

            <div className="nz-boutique-cards">
              {BOUTIQUE_LOCATIONS.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  className={`nz-boutique-card ${
                    selectedBoutique === loc.id ? 'is-selected' : ''
                  }`}
                  onClick={() => setSelectedBoutique(loc.id)}
                >
                  <strong>{loc.city}</strong>
                  <span>{loc.address}</span>
                  <small>{loc.hours}</small>
                </button>
              ))}
            </div>

            {visitBooked ? (
              <div className="nz-form-success">
                <div className="nz-success-check">✓</div>
                <h4>Tashrifingiz muvaffaqiyatli band qilindi!</h4>
                <p>
                  VIP menejerimiz SMS tasdiqnoma va manzil lokatsiyasini
                  telefoningizga yubordi.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleVisitBookingSubmit}
                className="nz-showroom-form"
              >
                <div className="nz-form-row">
                  <div className="nz-field">
                    <label>Ismingiz *</label>
                    <input
                      type="text"
                      placeholder="Ismingizni kiriting"
                      value={visitForm.clientName}
                      onChange={(e) =>
                        setVisitForm({
                          ...visitForm,
                          clientName: e.target.value
                        })
                      }
                      required
                    />
                  </div>
                  <div className="nz-field">
                    <label>Telefon raqam *</label>
                    <input
                      type="tel"
                      placeholder="+998 90 123 45 67"
                      value={visitForm.clientPhone}
                      onChange={(e) =>
                        setVisitForm({
                          ...visitForm,
                          clientPhone: e.target.value
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="nz-form-row">
                  <div className="nz-field">
                    <label>Tashrif sanasi</label>
                    <input
                      type="date"
                      value={visitForm.visitDate}
                      onChange={(e) =>
                        setVisitForm({
                          ...visitForm,
                          visitDate: e.target.value
                        })
                      }
                    />
                  </div>
                  <div className="nz-field">
                    <label>Qulay vaqt</label>
                    <select
                      value={visitForm.visitTime}
                      onChange={(e) =>
                        setVisitForm({
                          ...visitForm,
                          visitTime: e.target.value
                        })
                      }
                    >
                      <option value="11:00">11:00 — Ertalabki qabul</option>
                      <option value="15:00">15:00 — Kunduzgi qabul</option>
                      <option value="18:30">18:30 — Kechki VIP qabul</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="nz-btn nz-btn-primary nz-btn-full"
                >
                  VIP Qabulga Yozilish
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Header;