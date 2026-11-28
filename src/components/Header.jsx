import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MapPin,
  ChevronDown,
  ShoppingCart,
  User,
  X,
  Phone,
  MessageCircle,
  Clock,
  ArrowRight,
  Languages,
  Sparkles,
  Plus,
  Minus,
  Package
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Logo from './Logo';
import { changeLanguage } from '../i18n';
import { SITE_CONFIG, getWhatsAppUrl, formatPrice } from '../config/siteConfig';
import { useProductSearch } from '../hooks/useProductSearch';
import { POPULAR_SEARCH_CHIPS } from '../data/products';

export default function Header({
  cartCount = 0,
  cartTotal = 0,
  cart = {},
  onOpenCart,
  onOpenLocation,
  onOpenLogin,
  user,
  location,
  onSelectProduct,
  onAddToCart,
  onIncrement,
  onDecrement,
  onSelectCategory,
  children
}) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'hi';

  const [isScrolled, setIsScrolled] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const searchContainerRef = useRef(null);

  const {
    query,
    setQuery,
    debouncedQuery,
    isOpen: isSearchOpen,
    setIsOpen: setIsSearchOpen,
    matchingProducts,
    matchingCategories,
    recentSearches,
    addRecentSearch,
    clearRecentSearches
  } = useProductSearch(currentLang);

  // Rotating placeholders in current language
  const ROTATING_TERMS = currentLang === 'hi'
    ? ["दूध", "आटा", "चावल", "टमाटर", "पनीर", "मैगी", "अंडे", "केला", "चाय", "मिठाई"]
    : ["milk", "atta", "rice", "tomato", "paneer", "maggi", "eggs", "banana", "tea", "sweets"];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % ROTATING_TERMS.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [ROTATING_TERMS.length]);

  // Handle click outside search dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setIsSearchOpen]);

  const toggleLanguage = () => {
    const newLang = currentLang === 'hi' ? 'en' : 'hi';
    changeLanguage(newLang);
  };

  // Clicking a product row in search -> OPENS PRODUCT DETAIL MODAL (like Blinkit, does NOT add to cart)
  const handleProductRowClick = (product) => {
    addRecentSearch(currentLang === 'hi' ? product.name_hi : product.name_en);
    setIsSearchOpen(false);
    if (onSelectProduct) onSelectProduct(product);
  };

  // Clicking ADD button inside search suggestion -> ADDS TO CART WITHOUT OPENING CART DRAWER
  const handleAddFromSearch = (e, product) => {
    e.stopPropagation();
    addRecentSearch(currentLang === 'hi' ? product.name_hi : product.name_en);
    if (onAddToCart) {
      const defaultVariant = product.variants?.[0] || {
        unit: product.weight || "1 unit",
        price: product.price || 0,
        mrp: product.mrp || product.price || 0
      };
      onAddToCart({
        ...product,
        cartKey: `${product.id}_${defaultVariant.unit}`,
        unit: defaultVariant.unit,
        price: defaultVariant.price,
        mrp: defaultVariant.mrp
      });
    }
  };

  const handleIncFromSearch = (e, cartKey, productId) => {
    e.stopPropagation();
    if (onIncrement) onIncrement(cartKey, productId);
  };

  const handleDecFromSearch = (e, cartKey, productId) => {
    e.stopPropagation();
    if (onDecrement) onDecrement(cartKey, productId);
  };

  const handleCategorySelect = (categoryId) => {
    setIsSearchOpen(false);
    setQuery('');
    if (onSelectCategory) onSelectCategory(categoryId);
  };

  const handleChipClick = (term) => {
    setQuery(term);
    setIsSearchOpen(true);
  };

  const displayLocation = location?.name || SITE_CONFIG.defaultLocation.display;
  const locationSub = location?.sub || "Ward No. 11, Taranagar";

  // Helper to get cart quantity for a product in search
  const getProductCartQty = (product) => {
    const defaultUnit = product.variants?.[0]?.unit || product.weight || "1 unit";
    const cartKey = `${product.id}_${defaultUnit}`;
    return cart[cartKey]?.quantity || cart[product.id]?.quantity || 0;
  };

  const getProductCartKey = (product) => {
    const defaultUnit = product.variants?.[0]?.unit || product.weight || "1 unit";
    return `${product.id}_${defaultUnit}`;
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-2 sm:py-2.5 border-b border-stone-200/80'
          : 'bg-white py-2.5 sm:py-3.5 border-b border-stone-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* ===== ROW 1: Logo, Location, Support Call, Language Toggle, Cart ===== */}
        <div className="flex items-center justify-between gap-2.5 sm:gap-6">
          {/* Logo & Location */}
          <div className="flex items-center gap-3 sm:gap-6 flex-shrink-0 min-w-0">
            <a href="/" className="flex-shrink-0" aria-label="JD Bazar Home">
              <Logo size="default" showTagline={false} />
            </a>

            {/* Location Selector (Desktop) */}
            <button
              onClick={onOpenLocation}
              className="hidden md:flex flex-col text-left group hover:opacity-90 transition-opacity"
            >
              <span className="text-[11px] font-black tracking-tight text-content-primary flex items-center gap-1 uppercase">
                ⚡ Express Doorstep Delivery
              </span>
              <span className="text-xs font-semibold text-content-secondary flex items-center gap-1 truncate max-w-[200px] lg:max-w-[260px] group-hover:text-brand-green transition-colors">
                <MapPin className="w-3.5 h-3.5 text-brand-green flex-shrink-0" />
                <span className="truncate">{displayLocation}</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-brand-green flex-shrink-0" />
              </span>
            </button>
          </div>

          {/* Search Bar (Desktop - Blinkit Style) */}
          <div ref={searchContainerRef} className="hidden md:block flex-1 max-w-2xl relative">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setIsSearchOpen(true)}
                placeholder={`${currentLang === 'hi' ? 'सर्च करें' : 'Search'} "${ROTATING_TERMS[placeholderIndex]}"`}
                className="w-full bg-stone-100 hover:bg-stone-200/70 focus:bg-white pl-10 pr-9 py-2.5 rounded-2xl text-xs lg:text-sm font-semibold text-content-primary placeholder-stone-400 border border-transparent focus:border-brand-green focus:shadow-sm outline-none transition-all"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3 text-stone-400 hover:text-stone-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Live Search Suggestions Dropdown */}
            <AnimatePresence>
              {isSearchOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-stone-200 overflow-hidden z-50 max-h-[460px] overflow-y-auto"
                >
                  {/* Empty state: Recent searches & Trending chips */}
                  {!debouncedQuery && (
                    <div className="p-4 space-y-4">
                      {recentSearches.length > 0 && (
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
                              {t('search.recentSearches')}
                            </span>
                            <button
                              onClick={clearRecentSearches}
                              className="text-[11px] text-brand-green hover:underline font-bold"
                            >
                              {t('common.clear')}
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {recentSearches.map((term, i) => (
                              <button
                                key={i}
                                onClick={() => handleChipClick(term)}
                                className="px-3 py-1 rounded-xl text-xs font-semibold bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
                              >
                                {term}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Trending in Taranagar */}
                      <div>
                        <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-2 block">
                          {t('search.trending')}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {POPULAR_SEARCH_CHIPS.map((chip) => (
                            <button
                              key={chip.query}
                              onClick={() => handleChipClick(chip.query)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-brand-yellow/20 hover:bg-brand-yellow/40 text-stone-800 border border-brand-yellow/60 transition-colors"
                            >
                              <span>{chip.icon}</span>
                              <span>{chip.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Matching results */}
                  {debouncedQuery && (
                    <div className="divide-y divide-stone-100">
                      {/* Matching Categories */}
                      {matchingCategories.length > 0 && (
                        <div className="p-2.5 bg-stone-50">
                          <p className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 px-1">
                            {t('search.matchingCategories')}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {matchingCategories.map((cat) => (
                              <button
                                key={cat.id}
                                onClick={() => handleCategorySelect(cat.id)}
                                className="flex items-center gap-1.5 px-2.5 py-1 bg-white rounded-lg text-xs font-bold text-content-primary border border-stone-200 hover:border-brand-green"
                              >
                                <span>{cat.icon}</span>
                                <span>{currentLang === 'hi' ? cat.name_hi : cat.name_en}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Matching Products (Blinkit Style: Click row to view details, Click ADD to add without drawer) */}
                      {matchingProducts.length > 0 ? (
                        <div className="p-2">
                          <p className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 px-2">
                            {t('search.matchingProducts')} ({matchingProducts.length})
                          </p>
                          {matchingProducts.map((prod) => {
                            const qty = getProductCartQty(prod);
                            const cartKey = getProductCartKey(prod);
                            const displayPrice = prod.variants?.[0]?.price || prod.price;
                            const displayMrp = prod.variants?.[0]?.mrp || prod.mrp;
                            const displayUnit = prod.variants?.[0]?.unit || prod.weight || "1 unit";

                            return (
                              <div
                                key={prod.id}
                                onClick={() => handleProductRowClick(prod)}
                                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-stone-50 cursor-pointer transition-colors group"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <img
                                    src={prod.image}
                                    alt={prod.name_en}
                                    className="w-11 h-11 rounded-xl object-cover bg-stone-100 border border-stone-200 flex-shrink-0"
                                  />
                                  <div className="min-w-0">
                                    <p className="text-xs font-bold text-content-primary truncate group-hover:text-brand-green transition-colors">
                                      {currentLang === 'hi' ? prod.name_hi : prod.name_en}
                                    </p>
                                    <p className="text-[11px] text-content-secondary mt-0.5">
                                      {displayUnit} • <strong className="text-stone-900 font-bold">{formatPrice(displayPrice)}</strong>
                                      {displayMrp > displayPrice && (
                                        <span className="text-stone-400 line-through ml-1 text-[10px]">
                                          {formatPrice(displayMrp)}
                                        </span>
                                      )}
                                    </p>
                                  </div>
                                </div>

                                {/* Blinkit Style ADD / Stepper Button */}
                                <div className="flex-shrink-0 ml-3">
                                  {qty === 0 ? (
                                    <button
                                      onClick={(e) => handleAddFromSearch(e, prod)}
                                      className="bg-white hover:bg-brand-green border border-brand-green text-brand-green hover:text-white font-black text-xs px-3.5 py-1.5 rounded-xl shadow-2xs transition-colors flex items-center justify-center min-w-[62px] active:scale-95"
                                    >
                                      {t('common.add')}
                                    </button>
                                  ) : (
                                    <div
                                      onClick={(e) => e.stopPropagation()}
                                      className="flex items-center bg-brand-green text-white rounded-xl shadow-2xs overflow-hidden"
                                    >
                                      <button
                                        onClick={(e) => handleDecFromSearch(e, cartKey, prod.id)}
                                        className="p-1 px-2 hover:bg-brand-green-hover transition-colors font-bold text-xs"
                                        aria-label="Decrease"
                                      >
                                        <Minus className="w-3 h-3 stroke-[3]" />
                                      </button>
                                      <span className="px-1 text-xs font-black min-w-[16px] text-center select-none">
                                        {qty}
                                      </span>
                                      <button
                                        onClick={(e) => handleIncFromSearch(e, cartKey, prod.id)}
                                        className="p-1 px-2 hover:bg-brand-green-hover transition-colors font-bold text-xs"
                                        aria-label="Increase"
                                      >
                                        <Plus className="w-3 h-3 stroke-[3]" />
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        /* No Result Fallback with WhatsApp */
                        <div className="p-5 text-center space-y-3">
                          <p className="text-sm font-bold text-content-primary">
                            {t('search.noMatchTitle', { query: debouncedQuery })}
                          </p>
                          <p className="text-xs text-content-secondary max-w-xs mx-auto">
                            {t('search.noMatchSubtitle')}
                          </p>
                          <a
                            href={getWhatsAppUrl(`Namaste! I am searching for "${debouncedQuery}" on JD Bazar Taranagar. Can you arrange it?`)}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white px-4 py-2 rounded-xl text-xs font-bold shadow-xs transition-all"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>{t('common.askOnWhatsApp')}</span>
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Action Icons (Language, Call, Login, Cart) */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {/* Language Toggle Button "EN | हिं" */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-stone-200 hover:border-brand-green bg-white text-xs font-bold text-stone-700 transition-all shadow-2xs active:scale-95"
              aria-label="Toggle language"
              title="Switch Language / भाषा बदलें"
            >
              <Languages className="w-3.5 h-3.5 text-brand-green" />
              <span className="font-sans">{currentLang === 'hi' ? 'EN' : 'हिं'}</span>
            </button>

            {/* Track Order Button (No login needed) */}
            <a
              href="/track"
              className="flex items-center gap-1.5 text-xs font-bold text-stone-700 hover:text-brand-green px-3 py-2 rounded-xl hover:bg-stone-50 transition-colors border border-stone-200/80 bg-white shadow-2xs"
              title="Track Order / ऑर्डर ट्रैक करें"
            >
              <Package className="w-4 h-4 text-brand-green" />
              <span>{currentLang === 'hi' ? 'ऑर्डर ट्रैक' : 'Track Order'}</span>
            </a>

            {/* Blinkit Green Cart Button (Desktop) */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={onOpenCart}
              className="hidden sm:flex items-center gap-2.5 bg-brand-green hover:bg-brand-green-hover text-white font-extrabold px-4 py-2.5 rounded-2xl shadow-sm transition-all"
              aria-label="Shopping Cart"
            >
              <div className="relative">
                <ShoppingCart className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-brand-yellow text-stone-900 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="text-left text-xs leading-tight">
                {cartCount > 0 ? (
                  <>
                    <p className="font-black">{cartCount} {cartCount === 1 ? 'item' : 'items'}</p>
                    <p className="text-emerald-100 text-[10px]">{formatPrice(cartTotal)}</p>
                  </>
                ) : (
                  <span>{currentLang === 'hi' ? 'मेरी कार्ट' : 'My Cart'}</span>
                )}
              </div>
            </motion.button>
          </div>
        </div>

        {/* ===== ROW 2: Mobile Location Pill (compact) ===== */}
        <div className="flex md:hidden items-center justify-between pt-2 pb-1 text-xs">
          <button
            onClick={onOpenLocation}
            className="flex items-center gap-1.5 font-bold text-stone-800 text-left truncate max-w-[280px]"
          >
            <MapPin className="w-3.5 h-3.5 text-brand-green flex-shrink-0" />
            <span className="truncate">{displayLocation}</span>
            <ChevronDown className="w-3 h-3 text-stone-400 flex-shrink-0" />
          </button>

          <span className="text-[10px] font-black text-brand-green bg-brand-green-light px-2 py-0.5 rounded-full flex-shrink-0">
            ⚡ EXPRESS
          </span>
        </div>

        {/* ===== ROW 3: Mobile Sticky Search Bar ===== */}
        <div className="md:hidden pt-1 pb-1 relative">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 pointer-events-none" />
            <input
              id="mobile-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsSearchOpen(true)}
              placeholder={`${currentLang === 'hi' ? 'सर्च करें' : 'Search'} "${ROTATING_TERMS[placeholderIndex]}"`}
              className="w-full bg-stone-100 focus:bg-white pl-9 pr-8 py-2 rounded-xl text-xs font-semibold text-content-primary placeholder-stone-400 border border-transparent focus:border-brand-green outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 text-stone-400"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Mobile search suggestions dropdown */}
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="absolute left-0 right-0 top-full mt-1 bg-white rounded-2xl shadow-xl border border-stone-200 overflow-hidden z-50 max-h-[380px] overflow-y-auto"
              >
                {!debouncedQuery ? (
                  <div className="p-3 space-y-3">
                    <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-1">
                      {t('search.trending')}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {POPULAR_SEARCH_CHIPS.map((chip) => (
                        <button
                          key={chip.query}
                          onClick={() => handleChipClick(chip.query)}
                          className="px-2.5 py-1 rounded-full text-xs font-bold bg-brand-yellow/30 text-stone-900 border border-brand-yellow"
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    {matchingCategories.length > 0 && (
                      <div className="p-2 bg-stone-50">
                        <div className="flex flex-wrap gap-1">
                          {matchingCategories.map((cat) => (
                            <button
                              key={cat.id}
                              onClick={() => handleCategorySelect(cat.id)}
                              className="px-2 py-0.5 bg-white rounded text-[11px] font-bold text-content-primary border border-stone-200"
                            >
                              {cat.icon} {currentLang === 'hi' ? cat.name_hi : cat.name_en}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {matchingProducts.length > 0 ? (
                      <div className="divide-y divide-stone-100">
                        {matchingProducts.map((prod) => {
                          const qty = getProductCartQty(prod);
                          const cartKey = getProductCartKey(prod);
                          const displayPrice = prod.variants?.[0]?.price || prod.price;

                          return (
                            <div
                              key={prod.id}
                              onClick={() => handleProductRowClick(prod)}
                              className="flex items-center justify-between p-2.5 hover:bg-stone-50 active:bg-stone-100"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <img
                                  src={prod.image}
                                  alt={prod.name_en}
                                  className="w-9 h-9 rounded-lg object-cover bg-stone-100 border border-stone-200 flex-shrink-0"
                                />
                                <div className="min-w-0">
                                  <p className="text-xs font-bold text-content-primary truncate">
                                    {currentLang === 'hi' ? prod.name_hi : prod.name_en}
                                  </p>
                                  <p className="text-[10px] text-content-secondary">
                                    {prod.variants?.[0]?.unit || prod.weight} • <strong className="text-brand-green">{formatPrice(displayPrice)}</strong>
                                  </p>
                                </div>
                              </div>

                              <div className="flex-shrink-0 ml-2">
                                {qty === 0 ? (
                                  <button
                                    onClick={(e) => handleAddFromSearch(e, prod)}
                                    className="text-xs font-black text-brand-green bg-brand-green-light border border-brand-green/30 px-3 py-1 rounded-lg"
                                  >
                                    + {t('common.add')}
                                  </button>
                                ) : (
                                  <div
                                    onClick={(e) => e.stopPropagation()}
                                    className="flex items-center bg-brand-green text-white rounded-lg px-1 py-0.5"
                                  >
                                    <button
                                      onClick={(e) => handleDecFromSearch(e, cartKey, prod.id)}
                                      className="px-1.5 py-0.5 text-xs font-bold"
                                    >
                                      -
                                    </button>
                                    <span className="px-1 text-xs font-black">{qty}</span>
                                    <button
                                      onClick={(e) => handleIncFromSearch(e, cartKey, prod.id)}
                                      className="px-1.5 py-0.5 text-xs font-bold"
                                    >
                                      +
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="p-4 text-center space-y-2">
                        <p className="text-xs font-bold text-content-primary">
                          {t('search.noMatchTitle', { query: debouncedQuery })}
                        </p>
                        <a
                          href={getWhatsAppUrl(`Namaste! I am searching for "${debouncedQuery}" on JD Bazar Taranagar. Can you arrange it?`)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 bg-brand-green text-white px-3 py-1.5 rounded-xl text-xs font-bold"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>{t('common.askOnWhatsApp')}</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Category Nav Strip passed via children */}
        {children}
      </div>
    </header>
  );
}
