import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Copy, Check, Sparkles, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PROMO_BANNERS } from '../data/products';

export default function PromoCarousel({ onApplyCoupon, onExploreCategory }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'hi';

  const [currentIndex, setCurrentIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-play interval
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PROMO_BANNERS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? PROMO_BANNERS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % PROMO_BANNERS.length);
  };

  const handleCopyCode = (code) => {
    setCopiedCode(code);
    if (onApplyCoupon) onApplyCoupon(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Touch swipe (phones / tablets)
  const touchStartX = useRef(null);
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) (dx < 0 ? handleNext : handlePrev)();
    touchStartX.current = null;
    setIsPaused(false);
  };

  const banner = PROMO_BANNERS[currentIndex];

  const title = currentLang === 'hi' ? (banner.title_hi || banner.title_en) : (banner.title_en || banner.title_hi);
  const subtitle = currentLang === 'hi' ? (banner.subtitle_hi || banner.subtitle_en) : (banner.subtitle_en || banner.subtitle_hi);
  const offer = currentLang === 'hi' ? (banner.offer_hi || banner.offer_en) : (banner.offer_en || banner.offer_hi);
  const cta = currentLang === 'hi' ? (banner.cta_hi || banner.cta_en || 'अभी खरीदें') : (banner.cta_en || banner.cta_hi || 'Shop Now');

  return (
    <section className="pt-2 pb-4 md:py-6 bg-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div
          className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-sm border border-stone-200/80 group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Active Banner Slide with Framer Motion AnimatePresence */}
          <div className="relative min-h-[240px] sm:min-h-[260px] md:min-h-[280px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={banner.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`absolute inset-0 bg-gradient-to-r ${banner.bgGradient} px-5 sm:px-14 md:px-16 pt-5 pb-6 sm:pt-6 sm:pb-7 flex flex-col justify-between`}
              >
                {/* Top Badge & Promo Code Pill */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-black tracking-wide shadow-2xs ${banner.badgeBg}`}
                  >
                    <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    {banner.tag}
                  </span>

                  {/* Promo Code Pill */}
                  <button
                    onClick={() => handleCopyCode(banner.code)}
                    className="flex items-center gap-1.5 bg-black/30 hover:bg-black/45 backdrop-blur-md text-white px-3 py-1 rounded-xl text-[11px] sm:text-xs font-mono font-bold transition-all border border-white/20 active:scale-95 shadow-2xs"
                  >
                    <span>CODE: {banner.code}</span>
                    {copiedCode === banner.code ? (
                      <Check className="w-3.5 h-3.5 text-brand-yellow stroke-[3]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Banner Content & Large Illustration */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center my-auto py-1">
                  <div className="md:col-span-8 space-y-1 sm:space-y-1.5">
                    <h3 className={`text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black tracking-tight leading-tight ${banner.textColor}`}>
                      {title}
                    </h3>
                    <p className={`text-xs sm:text-sm font-semibold opacity-95 ${banner.textColor} line-clamp-2`}>
                      {offer} • {subtitle}
                    </p>
                  </div>

                  {/* Right Product Image (Blinkit Style visual showcase) */}
                  <div className="hidden md:flex md:col-span-4 justify-end items-center relative">
                    {banner.image ? (
                      <div className="w-48 h-32 lg:w-56 lg:h-36 rounded-2xl overflow-hidden shadow-lg border-2 border-white/40 transform rotate-1 hover:rotate-0 transition-transform duration-300">
                        <img
                          src={banner.image}
                          alt={title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            if (e.target.nextSibling) e.target.nextSibling.style.display = 'block';
                          }}
                        />
                        <span style={{ display: 'none' }} className="text-6xl p-4">
                          {banner.illustration}
                        </span>
                      </div>
                    ) : (
                      <span className="text-6xl lg:text-7xl filter drop-shadow-md select-none transform hover:scale-105 transition-transform">
                        {banner.illustration}
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Row: CTA Button & Slide Dots */}
                <div className="flex items-center justify-between pt-2 pb-1">
                  <a
                    href="#all-products"
                    className="bg-stone-900 hover:bg-black text-brand-yellow font-black text-xs sm:text-sm px-4 sm:px-5 py-2 rounded-xl shadow-md transition-all active:scale-95 inline-flex items-center gap-2"
                  >
                    <span>{cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <div className="flex items-center gap-1.5">
                    {PROMO_BANNERS.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-2 rounded-full transition-all ${
                          currentIndex === idx ? 'w-6 bg-stone-900' : 'w-2 bg-stone-900/30'
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Previous / Next Arrows (positioned comfortably outside text flow) */}
          <button
            onClick={handlePrev}
            className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-stone-800 items-center justify-center shadow-lg border border-stone-200/60 backdrop-blur-sm transition-all z-20 opacity-0 group-hover:opacity-100 active:scale-95"
            aria-label="Previous banner"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
          </button>
          <button
            onClick={handleNext}
            className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-stone-800 items-center justify-center shadow-lg border border-stone-200/60 backdrop-blur-sm transition-all z-20 opacity-0 group-hover:opacity-100 active:scale-95"
            aria-label="Next banner"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </section>
  );
}
