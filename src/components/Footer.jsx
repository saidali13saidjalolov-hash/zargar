import React, { useState, useEffect, useMemo } from 'react';
import './Footer.css';

/**
 * NZARGAR — Hashamatli Zargarlik Uyi Pastki Qismi (Luxury Footer & Concierge)
 * Fayl: src/components/Footer.jsx
 * Arxitektura: Senior React Component
 * Xususiyatlar:
 *  - Nzargar Privé VIP klubiga a'zo bo'lish va NZARGAR10 promo-kodini nusxalash
 *  - Toshkent va Samarqand butiklarining jonli ish vaqti holati (Ochiq / Yopiq)
 *  - Interaktiv Uzuk O'lchami Kalkulyatori (Diametr mm -> UZ/RU, US, EU o'lchamlar)
 *  - Zargarlik buyumlarini parvarishlash va GIA/Asillik Palatasi kafolat oynasi
 *  - To'lov tizimlari (Uzcard, Humo, Visa, Mastercard, 0% Nasiya) vitrinasi
 *  - Silliq "Yuqoriga qaytish" (Back to Top) motion tugmasi
 */

const FOOTER_COLLECTIONS = [
  { label: 'Barcha Kolleksiyalar', value: 'Barchasi' },
  { label: 'Unashtiruv va Nikoh Uzuklari', value: 'Uzuklar' },
  { label: 'Brilliant va Zumrad Marjonlar', value: 'Marjonlar' },
  { label: 'Qirollik Bilaguzuklari', value: 'Bilaguzuklar' },
  { label: 'Marvarid va Oltin Sirg‘alar', value: 'Sirg‘alar' },
  { label: 'Kelinlik VIP To‘plamlari', value: 'To‘plamlar' }
];

const BOUTIQUE_BRANCHES = [
  {
    id: 'tashkent',
    city: 'Toshkent Flagman Butik',
    district: 'Yunusobod tumani',
    address: 'Amir Temur shoh ko‘chasi, 108 (Tashkent City yonida)',
    phone: '+998 (71) 200-77-50',
    rawPhone: '+998712007750',
    openHour: 10,
    closeHour: 21,
    scheduleText: 'Har kuni: 10:00 – 21:00',
    services: ['VIP Qabul Zali', 'Bepul Gravirovka', 'Gemmolog Konsultatsiyasi']
  },
  {
    id: 'samarkand',
    city: 'Samarqand Premium Salon',
    district: 'Registon maydoni hududi',
    address: 'Registon ko‘chasi, 24, Grand Heritage majmuasi',
    phone: '+998 (66) 230-77-50',
    rawPhone: '+998662307750',
    openHour: 10,
    closeHour: 20,
    scheduleText: 'Har kuni: 10:00 – 20:00',
    services: ['Shaxsiy Show-Room', 'Tezkor Tozalash Servisi', '3D Buyurtma']
  }
];

const RING_SIZE_TABLE = [
  { diameterMm: 15.3, uzRu: '15.5', us: '4.5', eu: '48', circumference: '48.1 mm' },
  { diameterMm: 15.9, uzRu: '16.0', us: '5.5', eu: '50', circumference: '50.0 mm' },
  { diameterMm: 16.5, uzRu: '16.5', us: '6.0', eu: '52', circumference: '51.8 mm' },
  { diameterMm: 17.0, uzRu: '17.0', us: '6.5', eu: '53', circumference: '53.4 mm' },
  { diameterMm: 17.5, uzRu: '17.5', us: '7.5', eu: '55', circumference: '55.0 mm' },
  { diameterMm: 18.1, uzRu: '18.0', us: '8.0', eu: '57', circumference: '56.9 mm' },
  { diameterMm: 18.6, uzRu: '18.5', us: '8.5', eu: '58', circumference: '58.4 mm' },
  { diameterMm: 19.1, uzRu: '19.0', us: '9.0', eu: '60', circumference: '60.0 mm' },
  { diameterMm: 19.7, uzRu: '19.5', us: '10.0', eu: '62', circumference: '61.9 mm' },
  { diameterMm: 20.2, uzRu: '20.0', us: '10.5', eu: '63', circumference: '63.5 mm' }
];

const CARE_AND_WARRANTY_ITEMS = [
  {
    code: '01',
    title: 'O‘zbekiston Davlat Asillik Palatasi Tamg‘asi',
    description:
      'Har bir Nzargar buyumi davlat nazoratidan o‘tgan bo‘lib, ichki qismida 585, 750 yoki 950 rasmiy proba tamg‘asi hamda zavod belgisiga ega.'
  },
  {
    code: '02',
    title: 'Xalqaro GIA va IGI Gemmologik Pasport',
    description:
      '0.30 karatdan yuqori barcha tabiiy brilliantlar lazerli mikro-raqam va xalqaro laboratoriya sertifikati bilan tasdiqlanadi.'
  },
  {
    code: '03',
    title: 'Umrbod Bepul Ultratovushli Tozalash',
    description:
      'Nzargar mijozlari istalgan vaqtda Toshkent yoki Samarqand butiklarimizga tashrif buyurib, taqinchoqlarini bepul jilolash va diagnostika qilish imkoniyatiga ega.'
  },
  {
    code: '04',
    title: 'Saqlash va Parvarish Qoidalari',
    description:
      'Brilliant va marvarid buyumlarni alohida baxmal qutilarda saqlang, parfyumeriya va kimyoviy vositalar bilan bevosita aloqadan himoya qiling.'
  }
];

const PAYMENT_BADGES = [
  { name: 'UZCARD', tag: 'Milliy tizim' },
  { name: 'HUMO', tag: 'Kontaktsiz' },
  { name: 'VISA', tag: 'Xalqaro' },
  { name: 'MASTERCARD', tag: 'Xalqaro' },
  { name: '0% NASIYA', tag: '12 oygacha' }
];

function Footer({
  onSelectCategory,
  onOpenFavorites,
  onScrollToBespoke
}) {
  // VIP Obuna formasi holatlari
  const [subscriberContact, setSubscriberContact] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState('');
  const [promoCopied, setPromoCopied] = useState(false);

  // Butik tanlash va jonli ish vaqti
  const [activeBranchId, setActiveBranchId] = useState('tashkent');
  const [currentHour, setCurrentHour] = useState(() => new Date().getHours());

  // Interaktiv yordamchi modallar (Uzuk o'lchami kalkulyatori va Kafolat/Parvarish)
  const [activeGuideModal, setActiveGuideModal] = useState(null); // 'size' | 'warranty' | null
  const [selectedDiameter, setSelectedDiameter] = useState(17.0);

  // Back-to-top ko'rinishi
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const updateClock = () => setCurrentHour(new Date().getHours());
    const clockInterval = setInterval(updateClock, 60000);

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 520);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      clearInterval(clockInterval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Tanlangan butik ma'lumotlari va jonli ochiq/yopiq statusi
  const activeBranch = useMemo(() => {
    return (
      BOUTIQUE_BRANCHES.find((b) => b.id === activeBranchId) ||
      BOUTIQUE_BRANCHES[0]
    );
  }, [activeBranchId]);

  const isBranchOpenNow = useMemo(() => {
    return (
      currentHour >= activeBranch.openHour &&
      currentHour < activeBranch.closeHour
    );
  }, [currentHour, activeBranch]);

  // Tanlangan diametr bo'yicha eng yaqin uzuk o'lchamini hisoblash
  const matchedRingSize = useMemo(() => {
    return RING_SIZE_TABLE.reduce((closest, item) => {
      const currentDiff = Math.abs(item.diameterMm - selectedDiameter);
      const closestDiff = Math.abs(closest.diameterMm - selectedDiameter);
      return currentDiff < closestDiff ? item : closest;
    }, RING_SIZE_TABLE[3]);
  }, [selectedDiameter]);

  // VIP klubga obuna bo'lish
  const handleSubscribeSubmit = (e) => {
    e.preventDefault();
    const cleaned = subscriberContact.trim();
    if (!cleaned || cleaned.length < 5) {
      setSubscribeError('Iltimos, to‘g‘ri email yoki telefon raqamingizni kiriting');
      return;
    }
    setSubscribeError('');
    setIsSubscribed(true);
    setSubscriberContact('');
  };

  // NZARGAR10 promo-kodini nusxalash
  const handleCopyPromoCode = async () => {
    try {
      await navigator.clipboard.writeText('NZARGAR10');
      setPromoCopied(true);
      setTimeout(() => setPromoCopied(false), 2400);
    } catch {
      setPromoCopied(true);
      setTimeout(() => setPromoCopied(false), 2400);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="nz-footer">
        {/* Yuqori oltin nur chizig'i */}
        <div className="nz-footer-top-glow" aria-hidden="true" />

        {/* 1. NZARGAR PRIVÉ — VIP OBUNA VA EKSKLYUZIV IMTIYOZLAR PANELI */}
        <section className="nz-footer-prive">
          <div className="nz-container nz-prive-grid">
            <div className="nz-prive-content">
              <span className="nz-footer-kicker">NZARGAR PRIVÉ KLUBI</span>
              <h2 className="nz-prive-title">
                Yopiq Kolleksiyalar va{' '}
                <span className="nz-gold-gradient-text">10% Maxsus Imtiyoz</span>
              </h2>
              <p className="nz-prive-desc">
                Cheklangan miqdorda yaratiladigan yangi brilliant kolleksiyalari,
                yopiq taqdimotlar va shaxsiy bonuslardan birinchi bo‘lib xabardor
                bo‘ling.
              </p>
            </div>

            <div className="nz-prive-form-box">
              {isSubscribed ? (
                <div className="nz-prive-success">
                  <div className="nz-prive-success-head">
                    <span className="nz-prive-check">✓</span>
                    <div>
                      <strong>Nzargar Privé klubiga xush kelibsiz!</strong>
                      <p>Birinchi buyurtmangiz uchun shaxsiy promo-kodingiz:</p>
                    </div>
                  </div>

                  <div className="nz-promo-copy-pill">
                    <code>NZARGAR10</code>
                    <button type="button" onClick={handleCopyPromoCode}>
                      {promoCopied ? 'Nusxalandi ✓' : 'Nusxa olish'}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribeSubmit}
                  className="nz-prive-form"
                  noValidate
                >
                  <div className="nz-prive-input-group">
                    <input
                      type="text"
                      placeholder="Email yoki +998 (90) 123-45-67"
                      value={subscriberContact}
                      onChange={(e) => {
                        setSubscriberContact(e.target.value);
                        if (subscribeError) setSubscribeError('');
                      }}
                      aria-label="Email yoki telefon raqamingiz"
                    />
                    <button type="submit" className="nz-btn nz-btn-primary">
                      A’zo Bo‘lish
                    </button>
                  </div>
                  {subscribeError ? (
                    <span className="nz-prive-error">{subscribeError}</span>
                  ) : (
                    <small className="nz-prive-privacy">
                      Ma’lumotlaringiz maxfiyligi 100% kafolatlanadi. Spam
                      yuborilmaydi.
                    </small>
                  )}
                </form>
              )}
            </div>
          </div>
        </section>

        {/* 2. ASOSIY 4 USTUNLI ARXITEKTURA VA BUTIK NAVIGATSIYASI */}
        <div className="nz-footer-main">
          <div className="nz-container nz-footer-columns">
            {/* 1-ustun: Brend Falsafasi va Ijtimoiy Tarmoqlar */}
            <div className="nz-footer-col nz-footer-brand-col">
              <a
                href="#top"
                className="nz-footer-logo"
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollToTop();
                }}
              >
                <div className="nz-footer-emblem" aria-hidden="true">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M20 3L35 14.5L20 37L5 14.5L20 3Z"
                      stroke="url(#nzFooterGrad)"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M5 14.5H35M12.5 14.5L20 3L27.5 14.5M12.5 14.5L20 37L27.5 14.5"
                      stroke="url(#nzFooterGrad)"
                      strokeWidth="1.3"
                    />
                    <defs>
                      <linearGradient
                        id="nzFooterGrad"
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
                <div>
                  <span className="nz-footer-brand-name">NZARGAR</span>
                  <span className="nz-footer-brand-sub">HAUTE JOAILLERIE</span>
                </div>
              </a>

              <p className="nz-footer-about">
                O‘zbekistonning zamonaviy zargarlik san’ati uyi. Har bir uzuk,
                marjon va bilaguzuk eng sof oltin, platina hamda xalqaro GIA
                sertifikatiga ega tabiiy qimmatbaho toshlardan qo‘l mehnati bilan
                yaratiladi.
              </p>

              {/* Sifat va Proba Nishonlari */}
              <div className="nz-footer-hallmarks">
                <div className="nz-hallmark-badge">
                  <strong>750° / 585°</strong>
                  <span>Davlat Probasi</span>
                </div>
                <div className="nz-hallmark-badge">
                  <strong>GIA & IGI</strong>
                  <span>Sertifikatlangan</span>
                </div>
              </div>

              {/* Ijtimoiy Tarmoqlar */}
              <div className="nz-footer-socials">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Nzargar Instagram"
                  className="nz-social-btn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                  </svg>
                  <span>Instagram</span>
                </a>

                <a
                  href="https://t.me"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Nzargar Telegram"
                  className="nz-social-btn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M21 4L3 11.2L9.6 13.6L17.4 7.8L11.6 14.8L17.8 19.4L21 4Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Telegram</span>
                </a>

                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Nzargar YouTube"
                  className="nz-social-btn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <rect
                      x="2.5"
                      y="5.5"
                      width="19"
                      height="13"
                      rx="3.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M10 9.5L15 12L10 14.5V9.5Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span>YouTube</span>
                </a>
              </div>
            </div>

            {/* 2-ustun: Kolleksiyalar */}
            <div className="nz-footer-col">
              <h3 className="nz-footer-heading">Kolleksiyalar</h3>
              <ul className="nz-footer-links">
                {FOOTER_COLLECTIONS.map((item) => (
                  <li key={item.value}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory?.(item.value)}
                    >
                      <span className="nz-link-diamond">◆</span>
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3-ustun: Mijozlar va Zargarlik Xizmatlari */}
            <div className="nz-footer-col">
              <h3 className="nz-footer-heading">Mijozlar va Servis</h3>
              <ul className="nz-footer-links">
                <li>
                  <button type="button" onClick={() => onScrollToBespoke?.()}>
                    <span className="nz-link-diamond">◆</span>
                    <span>3D Individual Buyurtma</span>
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenFavorites?.()}>
                    <span className="nz-link-diamond">◆</span>
                    <span>Sevimlilar Ro‘yxatim</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveGuideModal('size')}
                  >
                    <span className="nz-link-diamond">◆</span>
                    <span>Uzuk O‘lchami Kalkulyatori</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveGuideModal('warranty')}
                  >
                    <span className="nz-link-diamond">◆</span>
                    <span>Kafolat va Parvarish Qoidalari</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveGuideModal('warranty')}
                  >
                    <span className="nz-link-diamond">◆</span>
                    <span>GIA / IGI Sertifikat Tekshiruvi</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* 4-ustun: Interaktiv Butiklar va Konsyerj Aloqa */}
            <div className="nz-footer-col nz-footer-boutique-col">
              <h3 className="nz-footer-heading">Rasmiy Butiklarimiz</h3>

              <div className="nz-branch-switcher">
                {BOUTIQUE_BRANCHES.map((branch) => (
                  <button
                    key={branch.id}
                    type="button"
                    className={`nz-branch-tab ${
                      activeBranchId === branch.id ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveBranchId(branch.id)}
                  >
                    {branch.id === 'tashkent' ? 'Toshkent' : 'Samarqand'}
                  </button>
                ))}
              </div>

              <div className="nz-branch-card">
                <div className="nz-branch-status-row">
                  <strong>{activeBranch.city}</strong>
                  <span
                    className={`nz-branch-status ${
                      isBranchOpenNow ? 'is-open' : 'is-closed'
                    }`}
                  >
                    <i />
                    {isBranchOpenNow ? 'Hozir ochiq' : 'Yopiq'}
                  </span>
                </div>

                <p className="nz-branch-address">{activeBranch.address}</p>
                <span className="nz-branch-hours">
                  {activeBranch.scheduleText}
                </span>

                <div className="nz-branch-tags">
                  {activeBranch.services.map((srv) => (
                    <span key={srv}>{srv}</span>
                  ))}
                </div>

                <div className="nz-branch-contact-row">
                  <a
                    href={`tel:${activeBranch.rawPhone}`}
                    className="nz-branch-phone"
                  >
                    {activeBranch.phone}
                  </a>
                  <button
                    type="button"
                    className="nz-branch-order-link"
                    onClick={() => onScrollToBespoke?.()}
                  >
                    Uchrashuv belgilash →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. TO'LOV TIZIMLARI VA XAVFSIZLIK PANELI */}
        <div className="nz-footer-trust-bar">
          <div className="nz-container nz-trust-inner">
            <div className="nz-trust-payments">
              <span className="nz-trust-label">Qabul qilinadigan to‘lovlar:</span>
              <div className="nz-payment-pills">
                {PAYMENT_BADGES.map((pay) => (
                  <div key={pay.name} className="nz-payment-pill">
                    <strong>{pay.name}</strong>
                    <span>{pay.tag}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="nz-trust-security">
              <span>🛡 100% Sug‘urtalangan VIP Yetkazish</span>
              <span>✦ 30 Kun Ichida O‘lchamni Bepul Moslashtirish</span>
            </div>
          </div>
        </div>

        {/* 4. ENG PASTKI COPYRIGHT VA HUQUQIY QISM */}
        <div className="nz-footer-bottom">
          <div className="nz-container nz-bottom-inner">
            <p className="nz-copyright">
              © 2026 <strong>NZARGAR Haute Joaillerie</strong>. Barcha huquqlar
              himoyalangan. O‘zbekiston Respublikasi qonunchiligiga muvofiq
              sertifikatlangan.
            </p>

            <div className="nz-bottom-links">
              <button
                type="button"
                onClick={() => setActiveGuideModal('warranty')}
              >
                Maxfiylik siyosati
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => setActiveGuideModal('warranty')}
              >
                Ommaviy oferta
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => setActiveGuideModal('size')}
              >
                O‘lchamlar jadvali
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* SUZIB YURUVCHI "YUQORIGA QAYTISH" TUGMASI */}
      <button
        type="button"
        className={`nz-scroll-top-btn ${showScrollTop ? 'is-visible' : ''}`}
        onClick={handleScrollToTop}
        aria-label="Sahifa yuqorisiga qaytish"
        title="Yuqoriga qaytish"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 19V5M12 5L6 11M12 5L18 11"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* INTERAKTIV MODAL 1: UZUK O'LCHAMI KALKULYATORI */}
      {activeGuideModal === 'size' && (
        <div
          className="nz-modal-backdrop"
          onClick={() => setActiveGuideModal(null)}
        >
          <div
            className="nz-footer-guide-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              className="nz-modal-close"
              onClick={() => setActiveGuideModal(null)}
              aria-label="Yopish"
            >
              ✕
            </button>

            <span className="nz-section-tag">NZARGAR GEMMOLOGIYA YORDAMCHISI</span>
            <h3>Interaktiv Uzuk O‘lchami Kalkulyatori</h3>
            <p className="nz-guide-sub">
              Mavjud uzugingizning ichki diametrini millimetrda (mm) tanlang —
              tizim O‘zbekiston (RU/UZ), AQSh (US) va Yevropa (EU) o‘lchamlarini
              avtomatik hisoblaydi.
            </p>

            <div className="nz-ring-calc-box">
              <div className="nz-ring-visual-preview">
                <div
                  className="nz-ring-circle-graphic"
                  style={{
                    width: `${Math.round(selectedDiameter * 5.2)}px`,
                    height: `${Math.round(selectedDiameter * 5.2)}px`
                  }}
                >
                  <span>{selectedDiameter.toFixed(1)} mm</span>
                </div>
              </div>

              <div className="nz-ring-controls">
                <label htmlFor="ring-diameter-slider">
                  Ichki diametr: <strong>{selectedDiameter.toFixed(1)} mm</strong>
                </label>
                <input
                  id="ring-diameter-slider"
                  type="range"
                  min={15.3}
                  max={20.2}
                  step={0.1}
                  value={selectedDiameter}
                  onChange={(e) => setSelectedDiameter(Number(e.target.value))}
                />

                <div className="nz-ring-results-grid">
                  <div className="nz-ring-res-card">
                    <span>O‘zbekiston / RU</span>
                    <strong>{matchedRingSize.uzRu}</strong>
                  </div>
                  <div className="nz-ring-res-card">
                    <span>AQSh (US)</span>
                    <strong>{matchedRingSize.us}</strong>
                  </div>
                  <div className="nz-ring-res-card">
                    <span>Yevropa (EU)</span>
                    <strong>{matchedRingSize.eu}</strong>
                  </div>
                  <div className="nz-ring-res-card">
                    <span>Aylana uzunligi</span>
                    <strong>{matchedRingSize.circumference}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="nz-guide-modal-footer">
              <button
                type="button"
                className="nz-btn nz-btn-primary"
                onClick={() => {
                  setActiveGuideModal(null);
                  onSelectCategory?.('Uzuklar');
                }}
              >
                Uzuklar Kolleksiyasiga O‘tish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* INTERAKTIV MODAL 2: KAFOLAT VA PARVARISH QOIDALARI */}
      {activeGuideModal === 'warranty' && (
        <div
          className="nz-modal-backdrop"
          onClick={() => setActiveGuideModal(null)}
        >
          <div
            className="nz-footer-guide-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              className="nz-modal-close"
              onClick={() => setActiveGuideModal(null)}
              aria-label="Yopish"
            >
              ✕
            </button>

            <span className="nz-section-tag">NZARGAR SIFAT KAFOLATI</span>
            <h3>Asillik Probasi, GIA Sertifikati va Umrbod Servis</h3>
            <p className="nz-guide-sub">
              Nzargar zargarlik uyi har bir mijozga xalqaro standartlardagi
              haqiqiylik kafolati va bepul texnik xizmat ko‘rsatish majburiyatini
              taqdim etadi.
            </p>

            <div className="nz-warranty-grid">
              {CARE_AND_WARRANTY_ITEMS.map((item) => (
                <div key={item.code} className="nz-warranty-card">
                  <span className="nz-warranty-num">{item.code}</span>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Footer;