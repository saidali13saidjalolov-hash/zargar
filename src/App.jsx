import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import './App.css';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';

/**
 * NZARGAR — Hashamatli Zargarlik Do'koni Asosiy Ilovasi
 * Arxitektura: Senior React E-Commerce Engine
 * Funksiyalar: Sevimlilar (Wishlist), Savat, 3D Individual Buyurtma,
 * Dinamik Filtrlar, Gravirovka Konfiguratori, Scroll Motion & Parallax
 */

const JEWELRY_CATALOG = [
  {
    id: 'nz-001',
    name: 'Sultonahmad Brilliants Uzugi',
    subtitle: '750 probali oq oltin va 1.2 karatli sof brilliant',
    category: 'Uzuklar',
    metal: '750 Oq Oltin',
    gemstone: 'Brilliant',
    carat: '1.20 ct',
    weight: 4.8,
    price: 28500000,
    oldPrice: 32000000,
    discount: 11,
    badge: 'Eksklyuziv',
    rating: 5.0,
    reviewsCount: 48,
    inStock: true,
    certificate: 'GIA-8849201',
    sizes: ['15.5', '16.0', '16.5', '17.0', '17.5', '18.0'],
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=85'
    ],
    description:
      'Qo‘l mehnati bilan yaratilgan ushbu soliter uzuk markazida VVS1 tozalikdagi tabiiy brilliant o‘rnatilgan. Unashtiruv va unutilmas lahzalar uchun mukammal tanlov.'
  },
  {
    id: 'nz-002',
    name: 'Registon Zumrad Marjoni',
    subtitle: '585 probali sariq oltin va Kolumbiya zumradi',
    category: 'Marjonlar',
    metal: '585 Sariq Oltin',
    gemstone: 'Zumrad',
    carat: '2.45 ct',
    weight: 9.2,
    price: 19400000,
    oldPrice: 22500000,
    discount: 14,
    badge: 'Bestseller',
    rating: 4.9,
    reviewsCount: 64,
    inStock: true,
    certificate: 'IGI-5520194',
    sizes: ['40 sm', '45 sm', '50 sm'],
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=85'
    ],
    description:
      'Sharqona naqshlar va zamonaviy minimalizm uyg‘unligidagi nafis marjon. Atrofi mayda brilliantlar bilan bezatilgan tabiiy yashil zumrad.'
  },
  {
    id: 'nz-003',
    name: 'Amiriy Qirollik Bilaguzugi',
    subtitle: '750 probali pushti oltin, tennis uslubidagi brilliantlar',
    category: 'Bilaguzuklar',
    metal: '750 Pushti Oltin',
    gemstone: 'Brilliant',
    carat: '3.10 ct',
    weight: 14.5,
    price: 34200000,
    oldPrice: null,
    discount: 0,
    badge: 'Yangi',
    rating: 5.0,
    reviewsCount: 29,
    inStock: true,
    certificate: 'GIA-9910482',
    sizes: ['16 sm', '17 sm', '18 sm', '19 sm'],
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=85'
    ],
    description:
      '42 dona bir xil o‘lchamdagi sof brilliantlardan terilgan klassik tennis bilaguzugi. Maxsus ikki bosqichli xavfsiz qulf tizimiga ega.'
  },
  {
    id: 'nz-004',
    name: 'Bibixonim Marvarid Sirg‘alari',
    subtitle: '585 probali oq oltin va Janubiy dengiz marvaridlari',
    category: 'Sirg‘alar',
    metal: '585 Oq Oltin',
    gemstone: 'Marvarid',
    carat: '0.65 ct',
    weight: 6.4,
    price: 12800000,
    oldPrice: 14900000,
    discount: 14,
    badge: '-14%',
    rating: 4.8,
    reviewsCount: 53,
    inStock: true,
    certificate: 'NZ-CERT-4120',
    sizes: ['Standart'],
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=900&q=85'
    ],
    description:
      'Tabiiy oq marvarid va brilliant tomchilari bilan bezatilgan kechki bazm sirg‘alari. Yengil konstruksiya kun bo‘yi qulaylik ta’minlaydi.'
  },
  {
    id: 'nz-005',
    name: 'Buxoro Yoqut To‘plami',
    subtitle: '750 probali sariq oltin — Uzuk, Sirg‘a va Marjon',
    category: 'To‘plamlar',
    metal: '750 Sariq Oltin',
    gemstone: 'Yoqut',
    carat: '4.50 ct',
    weight: 22.8,
    price: 46900000,
    oldPrice: 53000000,
    discount: 12,
    badge: 'VIP To‘plam',
    rating: 5.0,
    reviewsCount: 19,
    inStock: true,
    certificate: 'GIA-7741209',
    sizes: ['16.5', '17.0', '17.5'],
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=85'
    ],
    description:
      'Birma yoqutlari va yuqori tiniqlikdagi brilliantlardan tashkil topgan uch qismli hashamatli zargarlik ansambli. Maxsus charm qutida taqdim etiladi.'
  },
  {
    id: 'nz-006',
    name: 'Toshkent Platinum Nikoh Uzugi',
    subtitle: '950 probali sof platina va ichki brilliant bezagi',
    category: 'Uzuklar',
    metal: 'Platina 950',
    gemstone: 'Brilliant',
    carat: '0.35 ct',
    weight: 8.6,
    price: 16500000,
    oldPrice: null,
    discount: 0,
    badge: 'Nikoh',
    rating: 4.9,
    reviewsCount: 81,
    inStock: true,
    certificate: 'NZ-PLAT-9501',
    sizes: ['15.5', '16.0', '16.5', '17.0', '18.0', '19.0', '20.0'],
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85'
    ],
    description:
      'Abadiy muhabbat ramzi bo‘lgan 950 probali platina uzuk. Ichki qismiga bepul shaxsiy ism yoki sana gravirovkasi tushirib beriladi.'
  },
  {
    id: 'nz-007',
    name: 'Samarkand Sapfir Kulyoni',
    subtitle: '750 probali oq oltin va Seylon ko‘k sapfiri',
    category: 'Marjonlar',
    metal: '750 Oq Oltin',
    gemstone: 'Sapfir',
    carat: '1.85 ct',
    weight: 7.1,
    price: 21700000,
    oldPrice: 24500000,
    discount: 11,
    badge: 'Bestseller',
    rating: 4.9,
    reviewsCount: 37,
    inStock: true,
    certificate: 'GRS-3019284',
    sizes: ['42 sm', '45 sm'],
    images: [
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85'
    ],
    description:
      'Samarqand gumbazlarining moviy rangini eslatuvchi tabiiy Seylon sapfiri va 18 dona brilliant halo bezakli nafis kulon.'
  },
  {
    id: 'nz-008',
    name: 'Zamin Pushti Oltin Xalqalari',
    subtitle: '585 probali pushti oltin va olmos yo‘lakchasi',
    category: 'Sirg‘alar',
    metal: '585 Pushti Oltin',
    gemstone: 'Brilliant',
    carat: '0.90 ct',
    weight: 5.9,
    price: 11200000,
    oldPrice: 13000000,
    discount: 14,
    badge: 'Yangi',
    rating: 4.7,
    reviewsCount: 42,
    inStock: true,
    certificate: 'NZ-CERT-8821',
    sizes: ['Standart'],
    images: [
      'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85'
    ],
    description:
      'Kundalik va ishbilarmonlik uslubiga mos keluvchi zamonaviy xalqa sirg‘alar. Har bir burchakdan yorug‘likni mukammal aks ettiradi.'
  },
  {
    id: 'nz-009',
    name: 'Xiva Qadimiy Naqshli Bilaguzuk',
    subtitle: '585 probali sariq oltin, qo‘lda o‘yilgan sharqona bezak',
    category: 'Bilaguzuklar',
    metal: '585 Sariq Oltin',
    gemstone: 'Brilliant',
    carat: '0.55 ct',
    weight: 18.4,
    price: 23900000,
    oldPrice: null,
    discount: 0,
    badge: 'Milliy Meros',
    rating: 5.0,
    reviewsCount: 31,
    inStock: true,
    certificate: 'NZ-ART-1092',
    sizes: ['17 sm', '18 sm', '19 sm'],
    images: [
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85'
    ],
    description:
      'O‘zbek zargarlik maktabi an’analari asosida ustalarimiz tomonidan qo‘lda naqshlangan qattiq karkasli oltin bilaguzuk.'
  },
  {
    id: 'nz-010',
    name: 'Afrosiyob Brilliant Karvon Uzugi',
    subtitle: '750 probali oq oltin, 7 ta yirik brilliant qatori',
    category: 'Uzuklar',
    metal: '750 Oq Oltin',
    gemstone: 'Brilliant',
    carat: '1.75 ct',
    weight: 5.4,
    price: 26400000,
    oldPrice: 29800000,
    discount: 11,
    badge: 'Bestseller',
    rating: 4.9,
    reviewsCount: 57,
    inStock: true,
    certificate: 'GIA-6612093',
    sizes: ['16.0', '16.5', '17.0', '17.5', '18.0'],
    images: [
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85'
    ],
    description:
      'Yubiley va muhim sanalar uchun mo‘ljallangan yetti toshli brilliant uzuk. Har bir tosh ideal simmetriya va jiloga ega.'
  },
  {
    id: 'nz-011',
    name: 'Nilufar Kelinlik To‘plami',
    subtitle: '750 probali oq oltin va 5.2 karatli brilliant ansambli',
    category: 'To‘plamlar',
    metal: '750 Oq Oltin',
    gemstone: 'Brilliant',
    carat: '5.20 ct',
    weight: 27.5,
    price: 68000000,
    oldPrice: 75000000,
    discount: 9,
    badge: 'Kelinlik',
    rating: 5.0,
    reviewsCount: 14,
    inStock: true,
    certificate: 'GIA-1102938',
    sizes: ['16.5', '17.0'],
    images: [
      'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=85'
    ],
    description:
      'Kelinlik libosiga qirollik shukuhini bag‘ishlovchi marjon, sirg‘a va uzukdan iborat shohona to‘plam.'
  },
  {
    id: 'nz-012',
    name: 'Zarafshon Klassik Zanjiri',
    subtitle: '585 probali sariq oltin, mustahkam Bismark o‘rimi',
    category: 'Marjonlar',
    metal: '585 Sariq Oltin',
    gemstone: 'Toshsiz',
    carat: '0.00 ct',
    weight: 16.2,
    price: 17900000,
    oldPrice: null,
    discount: 0,
    badge: 'Klassika',
    rating: 4.8,
    reviewsCount: 73,
    inStock: true,
    certificate: 'NZ-GOLD-5854',
    sizes: ['50 sm', '55 sm', '60 sm'],
    images: [
      'https://images.unsplash.com/photo-1601121141799-c70a1872276f?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85'
    ],
    description:
      'Yuqori zichlikdagi qo‘l o‘rimi texnologiyasi asosida tayyorlangan klassik oltin zanjir. Uzoq yillar davomida o‘z shaklini yo‘qotmaydi.'
  }
];

const CATEGORIES = [
  'Barchasi',
  'Uzuklar',
  'Marjonlar',
  'Bilaguzuklar',
  'Sirg‘alar',
  'To‘plamlar'
];

const METALS = [
  'Barcha metallar',
  '750 Oq Oltin',
  '585 Sariq Oltin',
  '750 Sariq Oltin',
  '750 Pushti Oltin',
  '585 Pushti Oltin',
  'Platina 950'
];

const CURATED_COLLECTIONS = [
  {
    id: 'col-bridal',
    title: 'Nikoh va Unashtiruv',
    subtitle: 'Abadiy muhabbat ramzi bo‘lgan GIA sertifikatli brilliant uzuklar',
    categoryTarget: 'Uzuklar',
    count: '24 ta model',
    image:
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'col-royal',
    title: 'Sharqona Meros',
    subtitle: 'Milliy naqshlar va qimmatbaho toshlar uyg‘unligidagi eksklyuziv buyumlar',
    categoryTarget: 'To‘plamlar',
    count: '16 ta model',
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'col-daily',
    title: 'Kundalik Nafislik',
    subtitle: 'Har bir kuningizga yorqinlik baxsh etuvchi yengil va zamonaviy bezaklar',
    categoryTarget: 'Sirg‘alar',
    count: '32 ta model',
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
  }
];

const CLIENT_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Madina Karimova',
    city: 'Toshkent',
    product: 'Sultonahmad Brilliants Uzugi',
    text: 'Unashtiruv uchun turmush o‘rtog‘im bilan Nzargar salonidan uzuk tanladik. GIA sertifikati va toshning jilosi hayratlanarli darajada.',
    date: '14 Noyabr, 2026'
  },
  {
    id: 'rev-2',
    author: 'Dilshod Rahimov',
    city: 'Samarqand',
    product: 'Registon Zumrad Marjoni',
    text: 'Onamning yubileylariga buyurtma berdim. Maxsus qutisi, gravirovkasi va kuryer xizmati juda yuqori saviyada tashkil etilgan.',
    date: '02 Noyabr, 2026'
  },
  {
    id: 'rev-3',
    author: 'Nilufar Alimova',
    city: 'Toshkent',
    product: 'Amiriy Qirollik Bilaguzugi',
    text: 'Sevimlilar ro‘yxatiga saqlab qo‘ygan edim, keyin do‘konga borib taqib ko‘rdim. Qo‘lda juda nafis turadi, ustalar mahoratiga qoyil!',
    date: '21 Oktabr, 2026'
  }
];

export const formatUZS = (amount) => {
  if (typeof amount !== 'number') return '0 so‘m';
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';
};

function App() {
  // Sevimlilar (Wishlist) state - localStorage bilan sinxron
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('nzargar_favorites');
      return saved ? JSON.parse(saved) : ['nz-001', 'nz-003'];
    } catch {
      return ['nz-001'];
    }
  });

  // Savat (Cart) state - localStorage bilan sinxron
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('nzargar_cart');
      return saved
        ? JSON.parse(saved)
        : [
            {
              productId: 'nz-002',
              size: '45 sm',
              engraving: '',
              quantity: 1
            }
          ];
    } catch {
      return [];
    }
  });

  // Filtrlar va Qidiruv holatlari
  const [activeCategory, setActiveCategory] = useState('Barchasi');
  const [selectedMetal, setSelectedMetal] = useState('Barcha metallar');
  const [maxPrice, setMaxPrice] = useState(75000000);
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal va Drawer (yon oyna) holatlari
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [quickViewImageIdx, setQuickViewImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [engravingText, setEngravingText] = useState('');

  // Savat promo-kod va buyurtma tasdiqlash
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Individual (Bespoke) buyurtma formasi
  const [bespokeForm, setBespokeForm] = useState({
    name: '',
    phone: '',
    jewelryType: 'Uzuk',
    metal: '750 Oq Oltin',
    stone: 'Tabiiy Brilliant',
    budget: '20 000 000 - 35 000 000 so‘m',
    notes: ''
  });
  const [bespokeSubmitted, setBespokeSubmitted] = useState(false);

  // Bildirishnomalar (Toast) va Parallax animatsiya
  const [toasts, setToasts] = useState([]);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const catalogSectionRef = useRef(null);
  const bespokeSectionRef = useRef(null);

  // LocalStorage saqlash effektlari
  useEffect(() => {
    try {
      localStorage.setItem('nzargar_favorites', JSON.stringify(favorites));
    } catch (err) {
      console.error('Sevimlilarni saqlashda xatolik:', err);
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem('nzargar_cart', JSON.stringify(cart));
    } catch (err) {
      console.error('Savatni saqlashda xatolik:', err);
    }
  }, [cart]);

  // Scroll Reveal IntersectionObserver animatsiyasi
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('nz-revealed');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = document.querySelectorAll('.nz-reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activeCategory, selectedMetal, onlyDiscounted, searchQuery]);

  // Toast bildirishnoma qo'shish funksiyasi
  const triggerToast = useCallback((message, type = 'gold') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  // Hero parallax harakati
  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 24;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 24;
    setMouseOffset({ x, y });
  };

  // Sevimlilarga qo'shish / olib tashlash
  const toggleFavorite = useCallback(
    (productId) => {
      const target = JEWELRY_CATALOG.find((item) => item.id === productId);
      setFavorites((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          triggerToast(`"${target?.name}" sevimlilardan olib tashlandi`, 'neutral');
          return prev.filter((id) => id !== productId);
        } else {
          triggerToast(`"${target?.name}" sevimlilarga saqlandi`, 'gold');
          return [...prev, productId];
        }
      });
    },
    [triggerToast]
  );

  // Savatga mahsulot qo'shish
  const addToCart = useCallback(
    (product, size = null, engraving = '') => {
      const chosenSize = size || (product.sizes && product.sizes[0]) || 'Standart';
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.productId === product.id &&
            item.size === chosenSize &&
            item.engraving === engraving
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex].quantity += 1;
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            size: chosenSize,
            engraving: engraving.trim(),
            quantity: 1
          }
        ];
      });
      triggerToast(`"${product.name}" savatga qo‘shildi`, 'success');
    },
    [triggerToast]
  );

  // Savat miqdorini o'zgartirish
  const updateCartQuantity = (index, delta) => {
    setCart((prev) => {
      const updated = [...prev];
      const nextQty = updated[index].quantity + delta;
      if (nextQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index].quantity = nextQty;
      }
      return updated;
    });
  };

  const removeCartItem = (index) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
    triggerToast('Mahsulot savatdan o‘chirildi', 'neutral');
  };

  // Quick View modalini ochish
  const handleOpenQuickView = (product) => {
    setQuickViewProduct(product);
    setQuickViewImageIdx(0);
    setSelectedSize(product.sizes?.[0] || 'Standart');
    setEngravingText('');
  };

  // Filtrlangan va saralangan katalog
  const filteredProducts = useMemo(() => {
    return JEWELRY_CATALOG.filter((item) => {
      const matchesCat =
        activeCategory === 'Barchasi' || item.category === activeCategory;
      const matchesMetal =
        selectedMetal === 'Barcha metallar' || item.metal === selectedMetal;
      const matchesPrice = item.price <= maxPrice;
      const matchesDiscount = !onlyDiscounted || item.discount > 0;
      const query = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.gemstone.toLowerCase().includes(query) ||
        item.metal.toLowerCase().includes(query);

      return (
        matchesCat &&
        matchesMetal &&
        matchesPrice &&
        matchesDiscount &&
        matchesQuery
      );
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [activeCategory, selectedMetal, maxPrice, onlyDiscounted, searchQuery, sortBy]);

  // Sevimli mahsulotlar obyektlari
  const favoriteProducts = useMemo(() => {
    return JEWELRY_CATALOG.filter((item) => favorites.includes(item.id));
  }, [favorites]);

  // Savat hisob-kitoblari
  const cartDetailedItems = useMemo(() => {
    return cart
      .map((entry, idx) => {
        const product = JEWELRY_CATALOG.find((p) => p.id === entry.productId);
        if (!product) return null;
        return {
          ...entry,
          cartIndex: idx,
          product,
          subtotal: product.price * entry.quantity
        };
      })
      .filter(Boolean);
  }, [cart]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cartDetailedItems.reduce((sum, item) => sum + item.subtotal, 0),
    [cartDetailedItems]
  );

  const promoDiscountAmount = useMemo(() => {
    if (appliedPromo === 'NZARGAR10') return Math.round(cartSubtotal * 0.1);
    return 0;
  }, [appliedPromo, cartSubtotal]);

  const cartFinalTotal = Math.max(0, cartSubtotal - promoDiscountAmount);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'NZARGAR10') {
      setAppliedPromo('NZARGAR10');
      triggerToast('NZARGAR10 promo-kodi faollashtirildi (-10%)', 'success');
    } else {
      triggerToast('Noto‘g‘ri promo-kod kiritildi', 'neutral');
    }
  };

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    setTimeout(() => {
      setCart([]);
      setAppliedPromo(null);
      setPromoInput('');
      setCheckoutSuccess(false);
      setIsCartOpen(false);
      triggerToast(
        'Buyurtmangiz qabul qilindi! Shaxsiy menejerimiz tez orada bog‘lanadi.',
        'success'
      );
    }, 2200);
  };

  const handleBespokeSubmit = (e) => {
    e.preventDefault();
    if (!bespokeForm.name.trim() || !bespokeForm.phone.trim()) {
      triggerToast('Iltimos, ismingiz va telefon raqamingizni kiriting', 'neutral');
      return;
    }
    setBespokeSubmitted(true);
    triggerToast('Individual zargarlik so‘rovingiz yuborildi!', 'success');
    setTimeout(() => {
      setBespokeSubmitted(false);
      setBespokeForm({
        name: '',
        phone: '',
        jewelryType: 'Uzuk',
        metal: '750 Oq Oltin',
        stone: 'Tabiiy Brilliant',
        budget: '20 000 000 - 35 000 000 so‘m',
        notes: ''
      });
    }, 4000);
  };

  const scrollToCatalog = (category = null) => {
    if (category) {
      setActiveCategory(category);
    }
    catalogSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToBespoke = () => {
    bespokeSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const resetAllFilters = () => {
    setActiveCategory('Barchasi');
    setSelectedMetal('Barcha metallar');
    setMaxPrice(75000000);
    setOnlyDiscounted(false);
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="nz-app">
      {/* Yuqori Navigatsiya va Qidiruv Paneli */}
      <Header
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => scrollToCatalog(cat)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        favoritesCount={favorites.length}
        cartCount={totalCartCount}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToBespoke={scrollToBespoke}
      />

      {/* Toast Bildirishnomalar Tizimi */}
      <div className="nz-toast-container" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`nz-toast nz-toast--${toast.type}`}>
            <span className="nz-toast-dot" />
            <p>{toast.message}</p>
          </div>
        ))}
      </div>

      {/* Asosiy Sahifa Kontenti */}
      <main className="nz-main">
        {/* 1. HERO SECTION — Motion & Parallax Luxury Showcase */}
        <section className="nz-hero" onMouseMove={handleHeroMouseMove}>
          <div className="nz-hero-ambient">
            <span className="nz-orb nz-orb-1" />
            <span className="nz-orb nz-orb-2" />
            <div className="nz-gold-dust" />
          </div>

          <div className="nz-container nz-hero-grid">
            <div className="nz-hero-content nz-reveal">
              <div className="nz-eyebrow">
                <span className="nz-eyebrow-line" />
                <span>NZARGAR HAUTE JOAILLERIE • 2026 KOLLEKSIYASI</span>
              </div>

              <h1 className="nz-hero-title">
                Abadiy Nafislik va{' '}
                <span className="nz-gold-gradient-text">Sof Brilliants</span>{' '}
                San’ati
              </h1>

              <p className="nz-hero-subtitle">
                750 va 585 probali sof oltin, 950 platina hamda xalqaro GIA
                sertifikatiga ega tabiiy qimmatbaho toshlardan qo‘l mehnati
                bilan yaratilgan eksklyuziv zargarlik buyumlari.
              </p>

              <div className="nz-hero-actions">
                <button
                  type="button"
                  className="nz-btn nz-btn-primary"
                  onClick={() => scrollToCatalog('Barchasi')}
                >
                  <span>Kolleksiyani Ko‘rish</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12H19M19 12L13 6M19 12L13 18"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  className="nz-btn nz-btn-outline"
                  onClick={scrollToBespoke}
                >
                  Individual Buyurtma
                </button>
              </div>

              <div className="nz-hero-metrics">
                <div className="nz-metric-item">
                  <strong>100% GIA</strong>
                  <span>Sertifikatlangan toshlar</span>
                </div>
                <div className="nz-metric-divider" />
                <div className="nz-metric-item">
                  <strong>750 / 585</strong>
                  <span>Davlat probasi kafolati</span>
                </div>
                <div className="nz-metric-divider" />
                <div className="nz-metric-item">
                  <strong>Umrbod</strong>
                  <span>Bepul tozalash va servis</span>
                </div>
              </div>
            </div>

            <div
              className="nz-hero-visual nz-reveal"
              style={{
                transform: `translate3d(${mouseOffset.x * 0.45}px, ${
                  mouseOffset.y * 0.45
                }px, 0)`
              }}
            >
              <div className="nz-hero-frame-main">
                <img
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=85"
                  alt="Nzargar eksklyuziv oltin va brilliant marjon"
                />
                <div className="nz-hero-badge-floating">
                  <span className="nz-badge-kicker">Yangi Mavsum</span>
                  <strong>Sultonahmad To‘plami</strong>
                  <small>750 Oq Oltin • VVS1 Brilliant</small>
                </div>
              </div>

              <div
                className="nz-hero-frame-secondary"
                style={{
                  transform: `translate3d(${-mouseOffset.x * 0.65}px, ${
                    -mouseOffset.y * 0.65
                  }px, 0)`
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=85"
                  alt="Nzargar unashtiruv uzugi"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. KAFOLATLAR VA AFZALLIKLAR PANELI */}
        <section className="nz-guarantees">
          <div className="nz-container nz-guarantees-grid">
            <div className="nz-guarantee-card nz-reveal">
              <div className="nz-guarantee-icon">✦</div>
              <div>
                <h3>Xalqaro Sertifikat</h3>
                <p>Har bir brilliant GIA va IGI pasporti bilan taqdim etiladi</p>
              </div>
            </div>

            <div className="nz-guarantee-card nz-reveal">
              <div className="nz-guarantee-icon">◈</div>
              <div>
                <h3>Sug‘urtalangan Yetkazish</h3>
                <p>O‘zbekiston bo‘ylab maxsus qo‘riqlanadigan kuryer xizmati</p>
              </div>
            </div>

            <div className="nz-guarantee-card nz-reveal">
              <div className="nz-guarantee-icon">❖</div>
              <div>
                <h3>Bepul Gravirovka</h3>
                <p>Uzuk va bilaguzuklarga shaxsiy ism yoki sana yozish</p>
              </div>
            </div>

            <div className="nz-guarantee-card nz-reveal">
              <div className="nz-guarantee-icon">✧</div>
              <div>
                <h3>12 Oygacha Bo‘lib To‘lash</h3>
                <p>Boshlang‘ich to‘lovsiz va ortiqcha foizlarsiz qulay shartlar</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SARALANGAN KOLLEKSIYALAR VITRINASI */}
        <section className="nz-collections nz-reveal">
          <div className="nz-container">
            <div className="nz-section-header">
              <div>
                <span className="nz-section-tag">TANLANGAN YO‘NALISHLAR</span>
                <h2 className="nz-section-title">Nzargar Maxsus Kolleksiyalari</h2>
              </div>
              <p className="nz-section-desc">
                Har bir kolleksiya o‘ziga xos falsafa, nodir toshlar va zargarlik
                san’atining eng nozik qirralarini mujassam etadi.
              </p>
            </div>

            <div className="nz-collections-grid">
              {CURATED_COLLECTIONS.map((col) => (
                <article
                  key={col.id}
                  className="nz-collection-card"
                  onClick={() => scrollToCatalog(col.categoryTarget)}
                >
                  <div className="nz-collection-img-wrap">
                    <img src={col.image} alt={col.title} loading="lazy" />
                    <div className="nz-collection-overlay" />
                  </div>
                  <div className="nz-collection-body">
                    <span className="nz-collection-count">{col.count}</span>
                    <h3>{col.title}</h3>
                    <p>{col.subtitle}</p>
                    <span className="nz-collection-link">
                      Kolleksiyaga o‘tish →
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. ASOSIY KATALOG VA INTERAKTIV FILTRLAR */}
        <section className="nz-catalog-section" ref={catalogSectionRef}>
          <div className="nz-container">
            <div className="nz-section-header nz-reveal">
              <div>
                <span className="nz-section-tag">ZARGARLIK KATALOGI</span>
                <h2 className="nz-section-title">Eksklyuziv Buyumlar To‘plami</h2>
              </div>

              <div className="nz-catalog-summary">
                <span>
                  Topildi: <strong>{filteredProducts.length}</strong> ta buyum
                </span>
                <button
                  type="button"
                  className="nz-favorites-pill-btn"
                  onClick={() => setIsFavoritesOpen(true)}
                >
                  ♥ Sevimlilar ({favorites.length})
                </button>
              </div>
            </div>

            {/* Kategoriya Tablari */}
            <div className="nz-category-tabs nz-reveal">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`nz-cat-tab ${
                    activeCategory === cat ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Kengaytirilgan Filtr Paneli */}
            <div className="nz-filter-bar nz-reveal">
              <div className="nz-filter-group">
                <label htmlFor="metal-select">Metall va Proba:</label>
                <select
                  id="metal-select"
                  value={selectedMetal}
                  onChange={(e) => setSelectedMetal(e.target.value)}
                >
                  {METALS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div className="nz-filter-group nz-price-filter">
                <label htmlFor="price-range">
                  Maksimal narx: <strong>{formatUZS(maxPrice)}</strong>
                </label>
                <input
                  id="price-range"
                  type="range"
                  min={10000000}
                  max={75000000}
                  step={1000000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
              </div>

              <div className="nz-filter-group">
                <label htmlFor="sort-select">Saralash:</label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Tavsiya etilgan</option>
                  <option value="price-asc">Narx: Arzondan qimmatga</option>
                  <option value="price-desc">Narx: Qimmatdan arzonga</option>
                  <option value="rating">Yuqori reyting</option>
                </select>
              </div>

              <label className="nz-checkbox-label">
                <input
                  type="checkbox"
                  checked={onlyDiscounted}
                  onChange={(e) => setOnlyDiscounted(e.target.checked)}
                />
                <span>Faqat chegirmadagilar</span>
              </label>

              {(activeCategory !== 'Barchasi' ||
                selectedMetal !== 'Barcha metallar' ||
                maxPrice < 75000000 ||
                onlyDiscounted ||
                searchQuery) && (
                <button
                  type="button"
                  className="nz-reset-filters-btn"
                  onClick={resetAllFilters}
                >
                  Filtrlarni tozalash
                </button>
              )}
            </div>

            {/* Mahsulot Kartochkalari Tarmog'i */}
            {filteredProducts.length > 0 ? (
              <div className="nz-products-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isFavorite={favorites.includes(product.id)}
                    onToggleFavorite={() => toggleFavorite(product.id)}
                    onAddToCart={() => addToCart(product)}
                    onQuickView={() => handleOpenQuickView(product)}
                    formatPrice={formatUZS}
                  />
                ))}
              </div>
            ) : (
              <div className="nz-empty-state nz-reveal">
                <div className="nz-empty-icon">◇</div>
                <h3>Afsuski, so‘rovingiz bo‘yicha buyum topilmadi</h3>
                <p>
                  Filtr parametrlarini o‘zgartirib ko‘ring yoki barcha
                  kolleksiyani qayta oching.
                </p>
                <button
                  type="button"
                  className="nz-btn nz-btn-primary"
                  onClick={resetAllFilters}
                >
                  Barcha buyumlarni ko‘rsatish
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 5. INDIVIDUAL ZARGARLIK BUYURTMASI (BESPOKE ATELIER) */}
        <section className="nz-bespoke-section nz-reveal" ref={bespokeSectionRef}>
          <div className="nz-container nz-bespoke-grid">
            <div className="nz-bespoke-info">
              <span className="nz-section-tag">NZARGAR ATELIER</span>
              <h2 className="nz-section-title">
                Orzuingizdagi Taqinchoqni{' '}
                <span className="nz-gold-gradient-text">3D Eskiz</span> Asosida
                Yaratamiz
              </h2>
              <p className="nz-bespoke-text">
                Sizning shaxsiy g‘oyangiz yoki oilaviy meros toshlaringiz asosida
                bosh zargarimiz 3 kun ichida 3D model tayyorlaydi va 14 ish
                kunida mukammal buyumni qo‘lingizga topshiradi.
              </p>

              <ul className="nz-bespoke-steps">
                <li>
                  <span>01</span>
                  <div>
                    <strong>Shaxsiy Konsultatsiya va Eskiz</strong>
                    <p>Gemmolog va dizayner bilan tosh hamda metall tanlovi</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <strong>3D Vizualizatsiya va Tasdiqlash</strong>
                    <p>Buyumning barcha rakurslardan aniq raqamli modeli</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <strong>Qo‘l Mehnati va Proba Tamg‘asi</strong>
                    <p>O‘zbekiston Davlat Asillik Palatasi tamg‘asi va sertifikat</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="nz-bespoke-form-card">
              <h3>Individual Buyurtma Qoldirish</h3>
              {bespokeSubmitted ? (
                <div className="nz-form-success">
                  <div className="nz-success-check">✓</div>
                  <h4>Arizangiz muvaffaqiyatli qabul qilindi!</h4>
                  <p>
                    Nzargar bosh dizayneri 30 daqiqa ichida siz bilan bog‘lanib,
                    bepul konsultatsiya vaqtini belgilaydi.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBespokeSubmit} className="nz-bespoke-form">
                  <div className="nz-form-row">
                    <div className="nz-field">
                      <label>Ismingiz *</label>
                      <input
                        type="text"
                        placeholder="Masalan: Malika"
                        value={bespokeForm.name}
                        onChange={(e) =>
                          setBespokeForm({ ...bespokeForm, name: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="nz-field">
                      <label>Telefon raqamingiz *</label>
                      <input
                        type="tel"
                        placeholder="+998 90 123 45 67"
                        value={bespokeForm.phone}
                        onChange={(e) =>
                          setBespokeForm({ ...bespokeForm, phone: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="nz-form-row">
                    <div className="nz-field">
                      <label>Buyum turi</label>
                      <select
                        value={bespokeForm.jewelryType}
                        onChange={(e) =>
                          setBespokeForm({
                            ...bespokeForm,
                            jewelryType: e.target.value
                          })
                        }
                      >
                        <option value="Uzuk">Unashtiruv / Nikoh uzugi</option>
                        <option value="Marjon">Marjon / Kulon</option>
                        <option value="Bilaguzuk">Bilaguzuk</option>
                        <option value="Sirg‘a">Sirg‘a</option>
                        <option value="To‘plam">To‘liq zargarlik to‘plami</option>
                      </select>
                    </div>

                    <div className="nz-field">
                      <label>Metall turi</label>
                      <select
                        value={bespokeForm.metal}
                        onChange={(e) =>
                          setBespokeForm({ ...bespokeForm, metal: e.target.value })
                        }
                      >
                        <option value="750 Oq Oltin">750 Oq Oltin</option>
                        <option value="750 Sariq Oltin">750 Sariq Oltin</option>
                        <option value="585 Sariq Oltin">585 Sariq Oltin</option>
                        <option value="750 Pushti Oltin">750 Pushti Oltin</option>
                        <option value="Platina 950">Platina 950</option>
                      </select>
                    </div>
                  </div>

                  <div className="nz-form-row">
                    <div className="nz-field">
                      <label>Asosiy qimmatbaho tosh</label>
                      <select
                        value={bespokeForm.stone}
                        onChange={(e) =>
                          setBespokeForm({ ...bespokeForm, stone: e.target.value })
                        }
                      >
                        <option value="Tabiiy Brilliant">Tabiiy Brilliant</option>
                        <option value="Zumrad">Kolumbiya Zumradi</option>
                        <option value="Yoqut">Birma Yoquti</option>
                        <option value="Sapfir">Seylon Sapfiri</option>
                        <option value="Marvarid">Dengiz Marvaridi</option>
                      </select>
                    </div>

                    <div className="nz-field">
                      <label>Mo‘ljallangan byudjet</label>
                      <select
                        value={bespokeForm.budget}
                        onChange={(e) =>
                          setBespokeForm({ ...bespokeForm, budget: e.target.value })
                        }
                      >
                        <option value="10 000 000 - 20 000 000 so‘m">
                          10 – 20 mln so‘m
                        </option>
                        <option value="20 000 000 - 35 000 000 so‘m">
                          20 – 35 mln so‘m
                        </option>
                        <option value="35 000 000 - 60 000 000 so‘m">
                          35 – 60 mln so‘m
                        </option>
                        <option value="60 000 000+ so‘m">60+ mln so‘m (VIP)</option>
                      </select>
                    </div>
                  </div>

                  <div className="nz-field">
                    <label>Qo‘shimcha istaklar va o‘lcham</label>
                    <textarea
                      rows="3"
                      placeholder="Tosh karati, gravirovka matni yoki dizayn haqida qisqacha yozing..."
                      value={bespokeForm.notes}
                      onChange={(e) =>
                        setBespokeForm({ ...bespokeForm, notes: e.target.value })
                      }
                    />
                  </div>

                  <button
                    type="submit"
                    className="nz-btn nz-btn-primary nz-btn-full"
                  >
                    Bepul 3D Eskiz Buyurtma Qilish
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* 6. MIJOZLAR FIKRI VA BUTIK MANZILLARI */}
        <section className="nz-reviews-section nz-reveal">
          <div className="nz-container">
            <div className="nz-section-header">
              <div>
                <span className="nz-section-tag">MIJOZLAR ISHONCHI</span>
                <h2 className="nz-section-title">Nzargar Mijozlari Taassurotlari</h2>
              </div>
            </div>

            <div className="nz-reviews-grid">
              {CLIENT_REVIEWS.map((rev) => (
                <div key={rev.id} className="nz-review-card">
                  <div className="nz-review-stars">★★★★★</div>
                  <p className="nz-review-quote">“{rev.text}”</p>
                  <div className="nz-review-footer">
                    <div>
                      <strong>{rev.author}</strong>
                      <span>{rev.city} • {rev.product}</span>
                    </div>
                    <small>{rev.date}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer Komponenti */}
      <Footer
        onSelectCategory={(cat) => scrollToCatalog(cat)}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onScrollToBespoke={scrollToBespoke}
      />

      {/* ============================================================
          DRAWER 1: SEVIMLILAR (WISHLIST) YON OYNASI
         ============================================================ */}
      {isFavoritesOpen && (
        <div
          className="nz-drawer-backdrop"
          onClick={() => setIsFavoritesOpen(false)}
        >
          <aside
            className="nz-drawer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Sevimli buyumlar"
          >
            <div className="nz-drawer-header">
              <div>
                <span className="nz-drawer-tag">SHAXSIY TO‘PLAM</span>
                <h3>Sevimlilar ({favoriteProducts.length})</h3>
              </div>
              <button
                type="button"
                className="nz-close-btn"
                onClick={() => setIsFavoritesOpen(false)}
                aria-label="Yopish"
              >
                ✕
              </button>
            </div>

            <div className="nz-drawer-body">
              {favoriteProducts.length === 0 ? (
                <div className="nz-drawer-empty">
                  <span className="nz-drawer-empty-icon">♡</span>
                  <h4>Sevimlilar ro‘yxatingiz bo‘sh</h4>
                  <p>
                    Yoqtirgan uzuk, marjon yoki bilaguzuklaringizdagi yurakcha
                    belgisini bosib ularni bu yerga saqlang.
                  </p>
                  <button
                    type="button"
                    className="nz-btn nz-btn-primary"
                    onClick={() => {
                      setIsFavoritesOpen(false);
                      scrollToCatalog('Barchasi');
                    }}
                  >
                    Katalogni ko‘rish
                  </button>
                </div>
              ) : (
                <div className="nz-drawer-list">
                  {favoriteProducts.map((item) => (
                    <div key={item.id} className="nz-drawer-item">
                      <img src={item.images[0]} alt={item.name} />
                      <div className="nz-drawer-item-info">
                        <h4>{item.name}</h4>
                        <span className="nz-drawer-meta">
                          {item.metal} • {item.gemstone}
                        </span>
                        <strong className="nz-drawer-price">
                          {formatUZS(item.price)}
                        </strong>

                        <div className="nz-drawer-item-actions">
                          <button
                            type="button"
                            className="nz-mini-btn-gold"
                            onClick={() => {
                              addToCart(item);
                              setIsFavoritesOpen(false);
                              setIsCartOpen(true);
                            }}
                          >
                            Savatga o‘tkazish
                          </button>
                          <button
                            type="button"
                            className="nz-mini-btn-remove"
                            onClick={() => toggleFavorite(item.id)}
                          >
                            O‘chirish
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* ============================================================
          DRAWER 2: SAVAT (SHOPPING CART) YON OYNASI
         ============================================================ */}
      {isCartOpen && (
        <div
          className="nz-drawer-backdrop"
          onClick={() => setIsCartOpen(false)}
        >
          <aside
            className="nz-drawer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Xarid savati"
          >
            <div className="nz-drawer-header">
              <div>
                <span className="nz-drawer-tag">NZARGAR BUTIK</span>
                <h3>Xarid Savati ({totalCartCount})</h3>
              </div>
              <button
                type="button"
                className="nz-close-btn"
                onClick={() => setIsCartOpen(false)}
                aria-label="Yopish"
              >
                ✕
              </button>
            </div>

            <div className="nz-drawer-body">
              {checkoutSuccess ? (
                <div className="nz-drawer-empty">
                  <div className="nz-success-check">✓</div>
                  <h4>Buyurtmangiz rasmiylashtirildi!</h4>
                  <p>
                    Sizning buyurtmangiz VIP sug‘urta bilan yetkazib berishga
                    tayyorlanmoqda.
                  </p>
                </div>
              ) : cartDetailedItems.length === 0 ? (
                <div className="nz-drawer-empty">
                  <span className="nz-drawer-empty-icon">◈</span>
                  <h4>Savatingiz hozircha bo‘sh</h4>
                  <p>
                    Eksklyuziv zargarlik kolleksiyamizdan o‘zingizga mos
                    taqinchoqni tanlang.
                  </p>
                  <button
                    type="button"
                    className="nz-btn nz-btn-primary"
                    onClick={() => {
                      setIsCartOpen(false);
                      scrollToCatalog('Barchasi');
                    }}
                  >
                    Xaridni boshlash
                  </button>
                </div>
              ) : (
                <>
                  <div className="nz-drawer-list">
                    {cartDetailedItems.map((entry) => (
                      <div
                        key={`${entry.productId}-${entry.size}-${entry.engraving}`}
                        className="nz-drawer-item"
                      >
                        <img
                          src={entry.product.images[0]}
                          alt={entry.product.name}
                        />
                        <div className="nz-drawer-item-info">
                          <h4>{entry.product.name}</h4>
                          <span className="nz-drawer-meta">
                            O‘lcham: {entry.size} • {entry.product.metal}
                          </span>
                          {entry.engraving && (
                            <span className="nz-drawer-engraving">
                              Gravirovka: “{entry.engraving}”
                            </span>
                          )}
                          <strong className="nz-drawer-price">
                            {formatUZS(entry.subtotal)}
                          </strong>

                          <div className="nz-qty-row">
                            <div className="nz-qty-controls">
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(entry.cartIndex, -1)
                                }
                              >
                                −
                              </button>
                              <span>{entry.quantity}</span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(entry.cartIndex, 1)
                                }
                              >
                                +
                              </button>
                            </div>
                            <button
                              type="button"
                              className="nz-mini-btn-remove"
                              onClick={() => removeCartItem(entry.cartIndex)}
                            >
                              O‘chirish
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Promo kod */}
                  <form className="nz-promo-box" onSubmit={handleApplyPromo}>
                    <input
                      type="text"
                      placeholder="Promo-kod (masalan: NZARGAR10)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                    />
                    <button type="submit">Qo‘llash</button>
                  </form>

                  {/* Jami hisob */}
                  <div className="nz-cart-summary">
                    <div className="nz-summary-line">
                      <span>Mahsulotlar qiymati:</span>
                      <span>{formatUZS(cartSubtotal)}</span>
                    </div>
                    {promoDiscountAmount > 0 && (
                      <div className="nz-summary-line nz-discount-line">
                        <span>Chegirma (NZARGAR10):</span>
                        <span>−{formatUZS(promoDiscountAmount)}</span>
                      </div>
                    )}
                    <div className="nz-summary-line">
                      <span>Sug‘urtalangan yetkazib berish:</span>
                      <span className="nz-free-ship">Bepul</span>
                    </div>
                    <div className="nz-summary-total">
                      <span>Jami to‘lov:</span>
                      <strong>{formatUZS(cartFinalTotal)}</strong>
                    </div>

                    <button
                      type="button"
                      className="nz-btn nz-btn-primary nz-btn-full"
                      onClick={handleCheckout}
                    >
                      Buyurtmani Tasdiqlash
                    </button>
                  </div>
                </>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* ============================================================
          MODAL: MAHSULOT BATAFSIL KO'RISH VA GRAVIROVKA
         ============================================================ */}
      {quickViewProduct && (
        <div
          className="nz-modal-backdrop"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="nz-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              className="nz-modal-close"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Yopish"
            >
              ✕
            </button>

            <div className="nz-modal-grid">
              <div className="nz-modal-gallery">
                <div className="nz-modal-main-img">
                  <img
                    src={quickViewProduct.images[quickViewImageIdx]}
                    alt={quickViewProduct.name}
                  />
                </div>
                <div className="nz-modal-thumbs">
                  {quickViewProduct.images.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`nz-thumb-btn ${
                        quickViewImageIdx === idx ? 'is-active' : ''
                      }`}
                      onClick={() => setQuickViewImageIdx(idx)}
                    >
                      <img src={imgUrl} alt="" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="nz-modal-details">
                <span className="nz-modal-cert">
                  Sertifikat: {quickViewProduct.certificate}
                </span>
                <h2>{quickViewProduct.name}</h2>
                <p className="nz-modal-subtitle">{quickViewProduct.subtitle}</p>

                <div className="nz-modal-price-row">
                  <strong>{formatUZS(quickViewProduct.price)}</strong>
                  {quickViewProduct.oldPrice && (
                    <del>{formatUZS(quickViewProduct.oldPrice)}</del>
                  )}
                </div>

                <p className="nz-modal-desc">{quickViewProduct.description}</p>

                <div className="nz-modal-specs">
                  <div>
                    <span>Metall:</span>
                    <strong>{quickViewProduct.metal}</strong>
                  </div>
                  <div>
                    <span>Tosh:</span>
                    <strong>
                      {quickViewProduct.gemstone} ({quickViewProduct.carat})
                    </strong>
                  </div>
                  <div>
                    <span>Sof vazni:</span>
                    <strong>{quickViewProduct.weight} gr</strong>
                  </div>
                  <div>
                    <span>Reyting:</span>
                    <strong>
                      ★ {quickViewProduct.rating} ({quickViewProduct.reviewsCount}{' '}
                      sharh)
                    </strong>
                  </div>
                </div>

                {/* O'lcham tanlash */}
                <div className="nz-modal-option">
                  <label>O‘lchamni tanlang:</label>
                  <div className="nz-size-pills">
                    {quickViewProduct.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        className={`nz-size-pill ${
                          selectedSize === sz ? 'is-active' : ''
                        }`}
                        onClick={() => setSelectedSize(sz)}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bepul Gravirovka kiritish */}
                <div className="nz-modal-option">
                  <label htmlFor="engraving-input">
                    Bepul shaxsiy gravirovka (ixtiyoriy):
                  </label>
                  <input
                    id="engraving-input"
                    type="text"
                    maxLength={24}
                    placeholder="Masalan: A & M • 26.11.2026"
                    value={engravingText}
                    onChange={(e) => setEngravingText(e.target.value)}
                  />
                </div>

                <div className="nz-modal-actions">
                  <button
                    type="button"
                    className="nz-btn nz-btn-primary"
                    onClick={() => {
                      addToCart(quickViewProduct, selectedSize, engravingText);
                      setQuickViewProduct(null);
                      setIsCartOpen(true);
                    }}
                  >
                    Savatga Qo‘shish
                  </button>

                  <button
                    type="button"
                    className={`nz-btn nz-btn-outline ${
                      favorites.includes(quickViewProduct.id) ? 'is-fav' : ''
                    }`}
                    onClick={() => toggleFavorite(quickViewProduct.id)}
                  >
                    {favorites.includes(quickViewProduct.id)
                      ? '♥ Sevimlilarda'
                      : '♡ Sevimlilarga'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;