'use client';

import { useState } from 'react';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import OrderForm from '@/app/components/OrderForm';

const CATEGORIES = ['All', 'Desktops', 'Laptops', 'Phones'] as const;
type CategoryType = (typeof CATEGORIES)[number];

// iPhone 18 Pro Max Configs
const IPHONE_18_PRO_MAX_OPTIONS = [
  { storage: '256GB', price: 2450000 },
  { storage: '512GB', price: 2680000 },
  { storage: '1TB', price: 2950000 },
];

const IPHONE_18_PRO_MAX_COLORS = [
  {
    name: 'Liquid Titanium',
    hex: '#8E9196',
    image: '/products/iphone-18-liquid-titanium.png',
  },
  {
    name: 'Natural Titanium',
    hex: '#C2BCB2',
    image: '/products/iphone-18-natural-titanium.png',
  },
  {
    name: 'Deep Black',
    hex: '#2B2B2C',
    image: '/products/iphone-18-deep-black.png',
  },
  {
    name: 'Cosmic White',
    hex: '#F0EFEF',
    image: '/products/iphone-18-cosmic-white.png',
  },
  {
    name: 'Crimson Titanium',
    hex: '#7A1C28',
    image: '/products/iphone-18-crimson.png',
  },
];

// MacBook Pro 16" Configs (from Pinterest pins 1091208184863075096 & 947092996671597097)
const MACBOOK_PRO_OPTIONS = [
  { storage: '512GB', price: 3450000 },
  { storage: '1TB', price: 3850000 },
  { storage: '2TB', price: 4450000 },
];

const MACBOOK_PRO_COLORS = [
  {
    name: 'Space Black',
    hex: '#1F2022',
    image: '/products/macbook-pro-16-space-black.png',
  },
  {
    name: 'Silver',
    hex: '#E3E4E6',
    image: '/products/macbook-pro-16-silver.png',
  },
];

// 32" Curved Monitor Configs (from Pinterest pin 1032168808334850142 - Without Overview)
const MONITOR_PRICE = 890000;

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const [showWatchDetails, setShowWatchDetails] = useState(false);

  // iPhone 18 Pro Max states
  const [selectedStorage, setSelectedStorage] = useState('512GB');
  const [selectedColor, setSelectedColor] = useState('Liquid Titanium');
  const [activeView, setActiveView] = useState<'main' | 'camera'>('main');

  // MacBook Pro 16" states (Laptops category with Dual View & Overview video)
  const [macbookView, setMacbookView] = useState<'main' | 'overview'>('main');
  const [macbookStorage, setMacbookStorage] = useState('1TB');
  const [macbookColor, setMacbookColor] = useState('Space Black');

  // Unified Order Modal State
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);
  const [orderModalProduct, setOrderModalProduct] = useState<{
    name: string;
    price: number;
    id: string;
  }>({
    name: 'iPhone 18 Pro Max 512GB - Liquid Titanium',
    price: 2680000,
    id: 'prod-iphone-18-pro-max-512gb',
  });

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  // Dynamic iPhone 18 Pro Max lookups
  const activeColorObj =
    IPHONE_18_PRO_MAX_COLORS.find((c) => c.name === selectedColor) ||
    IPHONE_18_PRO_MAX_COLORS[0];
  const currentOption =
    IPHONE_18_PRO_MAX_OPTIONS.find((opt) => opt.storage === selectedStorage) ||
    IPHONE_18_PRO_MAX_OPTIONS[1];
  const currentPrice = currentOption.price;

  // Dynamic MacBook Pro 16" lookups
  const activeMacbookColorObj =
    MACBOOK_PRO_COLORS.find((c) => c.name === macbookColor) ||
    MACBOOK_PRO_COLORS[0];
  const currentMacbookOption =
    MACBOOK_PRO_OPTIONS.find((opt) => opt.storage === macbookStorage) ||
    MACBOOK_PRO_OPTIONS[1];
  const currentMacbookPrice = currentMacbookOption.price;

  const formatPrice = (price: number) => {
    return `RWF ${price.toLocaleString('en-US')}`;
  };

  // Search & Filter Logic
  const query = searchQuery.trim().toLowerCase();

  // Flagship iPhone 18 Pro Max visibility (Shows when category is All or Phones)
  const isIphone18CategoryMatch = selectedCategory === 'All' || selectedCategory === 'Phones';
  const isIphone18SearchMatch =
    !query ||
    'iphone 18 pro max'.includes(query) ||
    'iphone'.includes(query) ||
    'apple'.includes(query) ||
    'phone'.includes(query) ||
    'phones'.includes(query) ||
    'titanium'.includes(query) ||
    'pro max'.includes(query) ||
    '18'.includes(query) ||
    selectedColor.toLowerCase().includes(query) ||
    selectedStorage.toLowerCase().includes(query);

  const showIphone18ProMax = isIphone18CategoryMatch && isIphone18SearchMatch;

  // MacBook Pro 16" Showcase visibility (Shows when category is All or Laptops)
  const isMacbookCategoryMatch = selectedCategory === 'All' || selectedCategory === 'Laptops';
  const isMacbookSearchMatch =
    !query ||
    'macbook pro 16'.includes(query) ||
    'macbook pro'.includes(query) ||
    'macbook'.includes(query) ||
    'apple'.includes(query) ||
    'laptop'.includes(query) ||
    'laptops'.includes(query) ||
    'm3 max'.includes(query) ||
    macbookStorage.toLowerCase().includes(query) ||
    macbookColor.toLowerCase().includes(query);

  const showMacbookProShowcase = isMacbookCategoryMatch && isMacbookSearchMatch;

  // 32" Curved Monitor visibility (Shows when category is All or Desktops, without overview)
  const isMonitorCategoryMatch = selectedCategory === 'All' || selectedCategory === 'Desktops';
  const isMonitorSearchMatch =
    !query ||
    'monitor'.includes(query) ||
    'screen'.includes(query) ||
    'curved'.includes(query) ||
    'gaming'.includes(query) ||
    'desktop'.includes(query) ||
    'desktops'.includes(query) ||
    '4k'.includes(query) ||
    '32'.includes(query) ||
    'borderless'.includes(query);

  const showMonitor = isMonitorCategoryMatch && isMonitorSearchMatch;

  const totalVisibleCount =
    (showIphone18ProMax ? 1 : 0) +
    (showMacbookProShowcase ? 1 : 0) +
    (showMonitor ? 1 : 0);

  const handleSearch = () => {
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const openOrderModalForIphone18 = () => {
    setOrderModalProduct({
      name: `iPhone 18 Pro Max ${selectedStorage} - ${selectedColor}`,
      price: currentPrice,
      id: `prod-iphone-18-pro-max-${selectedStorage.toLowerCase()}`,
    });
    setIsOrderFormOpen(true);
  };

  const openOrderModalForMacbook = () => {
    setOrderModalProduct({
      name: `MacBook Pro 16" (${macbookStorage}) - ${macbookColor}`,
      price: currentMacbookPrice,
      id: `prod-macbook-pro-16-${macbookStorage.toLowerCase()}`,
    });
    setIsOrderFormOpen(true);
  };

  const openOrderModalForMonitor = () => {
    setOrderModalProduct({
      name: '32" Curved Borderless 4K Gaming Monitor',
      price: MONITOR_PRICE,
      id: 'prod-curved-gaming-monitor-32',
    });
    setIsOrderFormOpen(true);
  };

  const handleOrderSubmit = async (formData: any) => {
    try {
      const orderData = {
        customerName: `${formData.firstName} ${formData.lastName}`,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        product: orderModalProduct.name,
        productId: orderModalProduct.id,
        quantity: 1,
        totalAmount: orderModalProduct.price,
        deliveryAddress:
          formData.deliveryOption === 'delivery'
            ? `${formData.streetAddress}, ${formData.city}, ${formData.state}`
            : 'Store Pickup',
        deliveryOption: formData.deliveryOption === 'delivery' ? 'Home Delivery' : 'Store Pickup',
      };

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (data.success) {
        setModalMessage('Order placed successfully! We will contact you shortly.');
        setShowSuccessModal(true);
        setIsOrderFormOpen(false);
      } else {
        setModalMessage('Failed to place order. Please try again.');
        setShowErrorModal(true);
      }
    } catch (error) {
      console.error('Error submitting order:', error);
      setModalMessage('An error occurred while placing your order. Please try again.');
      setShowErrorModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden w-full font-sans antialiased text-neutral-900">
      {/* Navigation */}
      <Navbar />

      {showWatchDetails ? (
        /* Full Page Light Theme Apple Watch Series 12 Details View */
        <div className="min-h-screen bg-white">
          {/* Top Left Chevron Back Button */}
          <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-3 sm:pt-5">
            <button
              type="button"
              onClick={() => setShowWatchDetails(false)}
              className="inline-flex items-center gap-1.5 text-neutral-700 hover:text-black hover:bg-neutral-100 active:bg-neutral-200 px-3 py-2 rounded-xl transition-all cursor-pointer group select-none"
              aria-label="Back to Homepage"
            >
              <svg
                className="w-5 h-5 transition-transform duration-200 group-hover:-translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
              <span className="text-xs sm:text-sm font-semibold">Back</span>
            </button>
          </div>

          <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
            {/* Header info */}
            <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#F97316]">
                Apple Watch Series 12
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 font-poppins tracking-tight mt-1">
                The Future of Health &amp; Performance
              </h1>
              <p className="text-xs sm:text-sm text-neutral-600 mt-2">
                Engineered with next-generation sensor technology, titanium durability, and edge-to-edge Retina display.
              </p>
            </div>

            {/* Light Video Card */}
            <div className="bg-white rounded-3xl p-3 sm:p-5 shadow-xs border border-neutral-100 mb-8 sm:mb-12">
              <div className="relative w-full rounded-2xl overflow-hidden aspect-video bg-neutral-50 flex items-center justify-center">
                <video
                  src="/apple-watch-video.mp4"
                  poster="/video-poster.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="w-full h-full object-contain mx-auto block"
                />
              </div>
            </div>

            {/* Technical Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100 text-left">
                <div className="w-10 h-10 rounded-xl bg-orange-100/60 flex items-center justify-center text-[#F97316] mb-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-neutral-900 mb-1">S12 SiP Chipset</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Fast 4-core neural engine enabling on-device Siri, instant double-tap gestures, and precision finding.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100 text-left">
                <div className="w-10 h-10 rounded-xl bg-orange-100/60 flex items-center justify-center text-[#F97316] mb-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-neutral-900 mb-1">Advanced Bio-Sensors</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Real-time blood oxygen, ECG, sleep apnea detection, and optical heart tracking with high-precision alerts.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100 text-left">
                <div className="w-10 h-10 rounded-xl bg-orange-100/60 flex items-center justify-center text-[#F97316] mb-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-neutral-900 mb-1">36-Hour Battery Life</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  All-day battery life with Low Power Mode up to 72 hours and fast magnetic wireless charging from 0 to 80% in 30 minutes.
                </p>
              </div>
            </div>
          </main>
        </div>
      ) : (
        /* Regular Store View */
        <>
          {/* Hero Section: Apple Watch Series 12 */}
          <section className="relative w-full pt-6 sm:pt-10 pb-6 sm:pb-8 flex flex-col items-center justify-center bg-white">
            <div className="text-center max-w-3xl mx-auto px-4 sm:px-6 mb-4 sm:mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-50 text-[#F97316] border border-orange-200 shadow-2xs mb-3">
                Featured Arrival
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-neutral-900 font-poppins tracking-tight">
                Apple Watch Series 12
              </h1>
              <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-lg mx-auto">
                Next-level performance, health tracking, and ultra-durable titanium finish.
              </p>
              <div className="mt-4 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowWatchDetails(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white transition-all transform hover:scale-105 active:scale-95 shadow-md cursor-pointer"
                  style={{ backgroundColor: '#F97316' }}
                >
                  <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>View More Details</span>
                </button>
              </div>
            </div>

            {/* Hero Banner Image */}
            <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 flex justify-center items-center">
              <img
                src="/hero-banner.jpg"
                alt="Apple Watch Series 12"
                className="w-full h-auto max-h-[65vh] sm:max-h-[75vh] object-contain mx-auto block"
              />
            </div>
          </section>

          {/* Catalog & Search Section */}
          <section id="products" className="py-8 sm:py-14 bg-white scroll-mt-20 border-t border-neutral-100">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Search Bar with Primary Color Lines (#F97316) */}
              <div className="max-w-2xl mx-auto mb-6">
                <div className="relative flex items-center w-full bg-white rounded-full border-2 border-[#F97316] shadow-xs shadow-orange-500/10 focus-within:ring-4 focus-within:ring-orange-500/15 transition-all">
                  <div className="pl-4 sm:pl-5 pr-2 text-[#F97316]">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="Search monitors, laptops, phones…"
                    className="w-full py-3 sm:py-3.5 pr-2 text-xs sm:text-sm text-neutral-900 bg-transparent placeholder-neutral-400 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="pr-2 sm:pr-3 text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer"
                      aria-label="Clear search"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                  <div className="pr-1.5 sm:pr-2">
                    <button
                      type="button"
                      onClick={handleSearch}
                      className="px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-white text-xs sm:text-sm font-semibold transition-all hover:opacity-90 active:scale-95 shadow-2xs cursor-pointer flex items-center gap-1.5"
                      style={{ backgroundColor: '#F97316' }}
                    >
                      <span>Search</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Category Filter Tabs */}
              <div className="w-full overflow-x-auto no-scrollbar py-2 mb-8 sm:mb-12">
                <div className="flex items-center gap-2 sm:gap-2.5 min-w-max sm:min-w-0 sm:justify-center mx-auto px-2">
                  {CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer select-none ${
                          isActive
                            ? 'bg-[#F97316] text-white shadow-xs'
                            : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700 hover:text-neutral-900'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Products Showcase Container */}
              {totalVisibleCount > 0 ? (
                <div className="w-full space-y-12 sm:space-y-16">
                  {/* 1. Flagship iPhone 18 Pro Max Showcase (Only on All or Phones) */}
                  {showIphone18ProMax && (
                    <div className="w-full pb-8 sm:pb-12 border-b border-neutral-100 last:border-b-0 last:pb-0">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                        {/* Visual Display */}
                        <div className="relative w-full h-80 sm:h-96 md:h-[440px] flex items-center justify-center p-2 select-none">
                          <div className="absolute top-2 right-2 z-10 flex items-center bg-white/95 backdrop-blur-xs border border-neutral-200 rounded-full p-0.5 shadow-xs">
                            <button
                              type="button"
                              onClick={() => setActiveView('main')}
                              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                                activeView === 'main'
                                  ? 'bg-neutral-900 text-white shadow-2xs'
                                  : 'text-neutral-500 hover:text-neutral-900'
                              }`}
                            >
                              Dual View
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveView('camera')}
                              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                                activeView === 'camera'
                                  ? 'bg-neutral-900 text-white shadow-2xs'
                                  : 'text-neutral-500 hover:text-neutral-900'
                              }`}
                            >
                              Optics
                            </button>
                          </div>

                          {activeView === 'camera' ? (
                            <div className="w-full h-full flex items-center justify-center overflow-hidden">
                              <video
                                src="/iphone-18-pro-max-video.mp4"
                                poster="/iphone-18-pro-max-poster.jpg"
                                autoPlay
                                loop
                                muted
                                playsInline
                                disablePictureInPicture
                                disableRemotePlayback
                                className="w-full h-full max-h-[440px] object-contain pointer-events-none select-none"
                              />
                            </div>
                          ) : (
                            <img
                              key={activeColorObj.image}
                              src={activeColorObj.image}
                              alt={`iPhone 18 Pro Max in ${selectedColor}`}
                              className="w-full h-full object-contain transform hover:scale-105 transition-all duration-300 select-none"
                            />
                          )}
                        </div>

                        {/* Details */}
                        <div className="flex flex-col justify-center">
                          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full w-fit mb-3">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            <span>Available</span>
                          </div>

                          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 font-poppins tracking-tight">
                            iPhone 18 Pro Max
                          </h2>

                          <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                            Next-generation powerhouse with 2nm Apple A20 Pro silicon, under-display Face ID, 200MP quad-lens periscope zoom, and lightweight liquid titanium frame.
                          </p>

                          <div className="mt-4 sm:mt-5 flex items-baseline gap-3">
                            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">Amount</span>
                            <span className="text-2xl sm:text-3xl font-extrabold text-[#F97316]">
                              {formatPrice(currentPrice)}
                            </span>
                          </div>

                          {/* Storage Selector */}
                          <div className="mt-5">
                            <span className="text-xs font-bold text-neutral-700 uppercase tracking-wider block mb-2">
                              Select Storage
                            </span>
                            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                              {IPHONE_18_PRO_MAX_OPTIONS.map((opt) => {
                                const isSelected = selectedStorage === opt.storage;
                                return (
                                  <button
                                    key={opt.storage}
                                    type="button"
                                    onClick={() => setSelectedStorage(opt.storage)}
                                    className={`py-2.5 px-3 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer text-center ${
                                      isSelected
                                        ? 'border-[#F97316] bg-orange-50 text-[#F97316] shadow-xs ring-2 ring-orange-500/15'
                                        : 'border-neutral-200 text-neutral-700 hover:border-neutral-400 bg-white'
                                    }`}
                                  >
                                    {opt.storage}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Color Finish Selector */}
                          <div className="mt-4">
                            <span className="text-xs font-bold text-neutral-700 uppercase tracking-wider block mb-2">
                              Finish: <span className="text-[#F97316] font-semibold">{selectedColor}</span>
                            </span>
                            <div className="flex items-center gap-2.5">
                              {IPHONE_18_PRO_MAX_COLORS.map((col) => {
                                const isSelected = selectedColor === col.name;
                                return (
                                  <button
                                    key={col.name}
                                    type="button"
                                    onClick={() => setSelectedColor(col.name)}
                                    title={col.name}
                                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 transition-all cursor-pointer flex items-center justify-center ${
                                      isSelected
                                        ? 'border-[#F97316] ring-2 ring-orange-500/20 scale-110'
                                        : 'border-neutral-200 hover:scale-105'
                                    }`}
                                    style={{ backgroundColor: col.hex }}
                                  >
                                    {isSelected && (
                                      <svg className="w-3.5 h-3.5 text-white drop-shadow-xs" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                      </svg>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Short Small Buy Button (Disabled) */}
                          <div className="mt-6 sm:mt-7">
                            <button
                              type="button"
                              disabled
                              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-white text-xs sm:text-sm font-bold shadow-xs bg-neutral-400 cursor-not-allowed opacity-75 select-none"
                              title="Ordering is currently disabled"
                            >
                              <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                              </svg>
                              <span>Buy</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 2. Featured MacBook Pro 16" Showcase (Only on All or Laptops) */}
                  {showMacbookProShowcase && (
                    <div className="w-full pb-8 sm:pb-12 border-b border-neutral-100 last:border-b-0 last:pb-0">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                        {/* Visual Display */}
                        <div className="relative w-full h-80 sm:h-96 md:h-[440px] flex items-center justify-center p-2 select-none">
                          <div className="absolute top-2 right-2 z-10 flex items-center bg-white/95 backdrop-blur-xs border border-neutral-200 rounded-full p-0.5 shadow-xs">
                            <button
                              type="button"
                              onClick={() => setMacbookView('main')}
                              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                                macbookView === 'main'
                                  ? 'bg-neutral-900 text-white shadow-2xs'
                                  : 'text-neutral-500 hover:text-neutral-900'
                              }`}
                            >
                              Dual View
                            </button>
                            <button
                              type="button"
                              onClick={() => setMacbookView('overview')}
                              className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                                macbookView === 'overview'
                                  ? 'bg-neutral-900 text-white shadow-2xs'
                                  : 'text-neutral-500 hover:text-neutral-900'
                              }`}
                            >
                              Overview
                            </button>
                          </div>

                          {macbookView === 'overview' ? (
                            <div className="w-full h-full flex items-center justify-center overflow-hidden rounded-2xl bg-black">
                              <video
                                src="/macbook-overview-video.mp4"
                                poster="/macbook-overview-poster.jpg"
                                autoPlay
                                loop
                                muted
                                playsInline
                                disablePictureInPicture
                                disableRemotePlayback
                                className="w-full h-full max-h-[440px] object-cover pointer-events-none select-none rounded-2xl"
                              />
                            </div>
                          ) : (
                            <img
                              key={activeMacbookColorObj.image}
                              src={activeMacbookColorObj.image}
                              alt={`MacBook Pro 16-inch in ${macbookColor}`}
                              className="w-full h-full object-contain transform hover:scale-105 transition-all duration-300 select-none"
                            />
                          )}
                        </div>

                        {/* Details */}
                        <div className="flex flex-col justify-center">
                          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full w-fit mb-3">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            <span>Available</span>
                          </div>

                          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 font-poppins tracking-tight">
                            MacBook Pro 16"
                          </h2>

                          <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                            Pro power unleashed with Apple M3 Max silicon, 16.2-inch Liquid Retina XDR display, hardware ray-tracing, studio microphones, and up to 22 hours of battery life.
                          </p>

                          <div className="mt-4 sm:mt-5 flex items-baseline gap-3">
                            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">Amount</span>
                            <span className="text-2xl sm:text-3xl font-extrabold text-[#F97316]">
                              {formatPrice(currentMacbookPrice)}
                            </span>
                          </div>

                          {/* Storage Selector */}
                          <div className="mt-5">
                            <span className="text-xs font-bold text-neutral-700 uppercase tracking-wider block mb-2">
                              Select Storage
                            </span>
                            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                              {MACBOOK_PRO_OPTIONS.map((opt) => {
                                const isSelected = macbookStorage === opt.storage;
                                return (
                                  <button
                                    key={opt.storage}
                                    type="button"
                                    onClick={() => setMacbookStorage(opt.storage)}
                                    className={`py-2.5 px-3 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer text-center ${
                                      isSelected
                                        ? 'border-[#F97316] bg-orange-50 text-[#F97316] shadow-xs ring-2 ring-orange-500/15'
                                        : 'border-neutral-200 text-neutral-700 hover:border-neutral-400 bg-white'
                                    }`}
                                  >
                                    {opt.storage}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Color Finish Selector */}
                          <div className="mt-4">
                            <span className="text-xs font-bold text-neutral-700 uppercase tracking-wider block mb-2">
                              Finish: <span className="text-[#F97316] font-semibold">{macbookColor}</span>
                            </span>
                            <div className="flex items-center gap-2.5">
                              {MACBOOK_PRO_COLORS.map((col) => {
                                const isSelected = macbookColor === col.name;
                                return (
                                  <button
                                    key={col.name}
                                    type="button"
                                    onClick={() => setMacbookColor(col.name)}
                                    title={col.name}
                                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 transition-all cursor-pointer flex items-center justify-center ${
                                      isSelected
                                        ? 'border-[#F97316] ring-2 ring-orange-500/20 scale-110'
                                        : 'border-neutral-200 hover:scale-105'
                                    }`}
                                    style={{ backgroundColor: col.hex }}
                                  >
                                    {isSelected && (
                                      <svg className="w-3.5 h-3.5 text-white drop-shadow-xs" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                      </svg>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Short Small Buy Button (Disabled) */}
                          <div className="mt-6 sm:mt-7">
                            <button
                              type="button"
                              disabled
                              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-white text-xs sm:text-sm font-bold shadow-xs bg-neutral-400 cursor-not-allowed opacity-75 select-none"
                              title="Ordering is currently disabled"
                            >
                              <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                              </svg>
                              <span>Buy</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 3. 32" Curved Borderless 4K Gaming Monitor (Only on All or Desktops - Without Overview) */}
                  {showMonitor && (
                    <div className="w-full pb-8 sm:pb-12 border-b border-neutral-100 last:border-b-0 last:pb-0">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                        {/* Visual Display without Overview */}
                        <div className="relative w-full h-80 sm:h-96 md:h-[440px] flex items-center justify-center p-2 select-none">
                          <img
                            src="/products/curved-gaming-monitor.png"
                            alt="32 inch Curved Borderless 4K Gaming Monitor"
                            className="w-full h-full object-contain rounded-2xl transform hover:scale-105 transition-all duration-300 select-none"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex flex-col justify-center">
                          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full w-fit mb-3">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            <span>Available</span>
                          </div>

                          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 font-poppins tracking-tight">
                            32" Curved Gaming Monitor
                          </h2>

                          <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                            Ultra-wide 1500R curvature with 4K UHD resolution, borderless bezel design, 144Hz high refresh rate, 1ms fast response, and HDR400 for unmatched immersion in work and gaming.
                          </p>

                          <div className="mt-4 sm:mt-5 flex items-baseline gap-3">
                            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">Amount</span>
                            <span className="text-2xl sm:text-3xl font-extrabold text-[#F97316]">
                              {formatPrice(MONITOR_PRICE)}
                            </span>
                          </div>

                          {/* Display Specs Badges */}
                          <div className="mt-5 flex flex-wrap gap-2">
                            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-700">
                              32" 4K UHD (3840×2160)
                            </span>
                            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-700">
                              1500R Curvature
                            </span>
                            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-700">
                              144Hz • 1ms GTG
                            </span>
                            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-700">
                              HDR400 &amp; FreeSync
                            </span>
                          </div>

                          {/* Short Small Buy Button (Disabled) */}
                          <div className="mt-6 sm:mt-7">
                            <button
                              type="button"
                              disabled
                              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-white text-xs sm:text-sm font-bold shadow-xs bg-neutral-400 cursor-not-allowed opacity-75 select-none"
                              title="Ordering is currently disabled"
                            >
                              <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                              </svg>
                              <span>Buy</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* No Results Found View */
                <div className="py-16 sm:py-20 text-center border border-dashed border-neutral-200 rounded-3xl bg-neutral-50/60 max-w-2xl mx-auto my-6 px-4">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-800">
                    No products found
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-md mx-auto">
                    {searchQuery
                      ? `No products matching "${searchQuery}" in ${selectedCategory}.`
                      : `No products currently available in ${selectedCategory}.`}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('All');
                      }}
                      className="px-4 py-2 rounded-full text-xs font-semibold text-white transition-all cursor-pointer shadow-xs"
                      style={{ backgroundColor: '#F97316' }}
                    >
                      Browse All Products
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </>
      )}

      {/* Footer */}
      <Footer />

      {/* Order Form Modal */}
      {isOrderFormOpen && (
        <OrderForm
          isOpen={isOrderFormOpen}
          onClose={() => setIsOrderFormOpen(false)}
          productName={orderModalProduct.name}
          productPrice={orderModalProduct.price}
          onSubmit={handleOrderSubmit}
        />
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl transition-all duration-300 ease-out">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Success!</h3>
              <p className="text-gray-600 mb-6">{modalMessage}</p>
              <button
                type="button"
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-2 px-4 rounded-lg text-white font-semibold hover:opacity-90 transition-all cursor-pointer"
                style={{ backgroundColor: '#F97316' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error Modal */}
      {showErrorModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl transition-all duration-300 ease-out">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Error</h3>
              <p className="text-gray-600 mb-6">{modalMessage}</p>
              <button
                type="button"
                onClick={() => setShowErrorModal(false)}
                className="w-full py-2 px-4 rounded-lg text-white font-semibold hover:opacity-90 transition-all cursor-pointer"
                style={{ backgroundColor: '#F97316' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
