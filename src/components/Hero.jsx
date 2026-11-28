import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Zap,
  MapPin,
  TrendingUp,
  ShieldCheck,
  Bike,
  Sparkles,
  Clock
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG } from '../config/siteConfig';

const QUICK_CHIPS = [
  { label: "Milk & Dairy", icon: "🥛", categoryId: "dairy-bread" },
  { label: "Fresh Veggies", icon: "🍅", categoryId: "fruits-veg" },
  { label: "Atta & Dal", icon: "🌾", categoryId: "atta-rice" },
  { label: "Snacks & Chips", icon: "🍟", categoryId: "snacks-munchies" },
  { label: "Tea & Coffee", icon: "☕", categoryId: "instant-food" },
];

const headlineWords = ["Groceries", "delivered", "in"];

export default function Hero({
  onShopNow,
  onSelectCategory,
  onAddToCart,
  cart = {},
  onIncrement,
  onDecrement
}) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'hi';
  const [orderCount, setOrderCount] = useState(136);

  // Live ticker simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setOrderCount((n) => n + Math.floor(Math.random() * 2) + 1);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden pt-4 pb-8 sm:pt-8 sm:pb-14 border-b border-stone-200/60 bg-gradient-to-br from-[#FFF8D6] via-[#FFFAEB] to-[#F0F9F3]">
      {/* Background ambient glow */}
      <div
        aria-hidden
        className="absolute top-0 right-1/4 w-96 h-96 bg-brand-yellow/20 rounded-full blur-3xl pointer-events-none -z-10"
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-10 w-80 h-80 bg-brand-green/10 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* ===== Left column: Content aligned at top ===== */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-left">
            {/* Speed badge */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="relative inline-flex items-center gap-1.5 sm:gap-2 bg-white/95 backdrop-blur-md border border-brand-yellow/80 text-stone-900 pl-2 pr-3 sm:pr-4 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold shadow-2xs"
              >
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gradient-to-br from-brand-yellow to-amber-400 flex items-center justify-center text-[10px] sm:text-xs font-black shadow-inner">
                  ⚡
                </span>
                <span>10-Minute Grocery Delivery • Taranagar (331304)</span>
              </motion.div>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-content-primary tracking-tight leading-[1.08] sm:leading-[1.06]">
              {headlineWords.map((word, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.1 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block mr-2 sm:mr-3.5"
                >
                  {word}
                </motion.span>
              ))}
              <br />
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-brand-green inline-block"
              >
                minutes.
              </motion.span>
            </h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.45 }}
              className="text-xs sm:text-base lg:text-lg text-content-secondary max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed"
            >
              <strong className="text-content-primary font-bold">
                Aapka apna bazar, ab minutes mein.
              </strong>{' '}
              Fresh milk, farm-fresh vegetables, bakery bread, snacks, and daily groceries delivered right to your kitchen in 10 minutes.
            </motion.p>

            {/* Quick Filter Chips */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.52 }}
              className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-1.5 sm:gap-2"
            >
              <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mr-1">
                POPULAR:
              </span>
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  onClick={() => onSelectCategory && onSelectCategory(chip.categoryId)}
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-white/90 hover:bg-white text-stone-700 hover:text-stone-900 text-xs font-bold border border-stone-200/90 hover:border-brand-green shadow-2xs hover:shadow-xs transition-all active:scale-95"
                >
                  <span>{chip.icon}</span>
                  <span>{chip.label}</span>
                </button>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3.5 pt-1 sm:pt-2"
            >
              <button
                onClick={onShopNow}
                className="bg-brand-green hover:bg-brand-green-hover text-white font-black px-6 sm:px-8 py-3.5 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-2 group text-xs sm:text-base active:scale-95"
              >
                <span>Order Groceries Now</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="#categories"
                className="bg-white hover:bg-stone-50 text-content-primary font-bold px-5 sm:px-6 py-3.5 rounded-2xl border border-stone-200 shadow-2xs transition-all text-xs sm:text-base"
              >
                Explore All Aisles
              </a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-6 text-[11px] sm:text-xs font-semibold text-content-secondary"
            >
              {[
                "100% Mandi Fresh",
                "Free Delivery over ₹199",
                "Zero Minimum Order",
              ].map((text) => (
                <span key={text} className="flex items-center gap-1 sm:gap-1.5">
                  <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-brand-green/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-brand-green stroke-[3]" />
                  </span>
                  <span>{text}</span>
                </span>
              ))}
            </motion.div>
          </div>

          {/* ===== Right column: Gorgeous High-Impact Grocery Delivery Hero Banner ===== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 w-full"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white group">
              {/* Main Premium Grocery Hero Photo */}
              <div className="relative h-[340px] sm:h-[400px] w-full overflow-hidden bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&auto=format&fit=crop&q=80"
                  alt="Fresh groceries basket in Taranagar"
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                />

                {/* Subtle gradient overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                {/* Floating Top Badge: 10 MINS Delivery */}
                <div className="absolute top-4 left-4 z-20">
                  <div className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-lg border border-white/60">
                    <span className="w-2 h-2 rounded-full bg-brand-green animate-ping" />
                    <span className="text-xs font-black text-stone-900 uppercase tracking-tight">
                      ⚡ 10 Mins Delivery
                    </span>
                  </div>
                </div>

                {/* Floating Top-Right: Mandi Fresh Seal */}
                <div className="absolute top-4 right-4 z-20">
                  <div className="inline-flex items-center gap-1.5 bg-brand-green/95 backdrop-blur-md text-white px-3 py-1.5 rounded-full shadow-lg border border-brand-green/40 text-xs font-extrabold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>100% Fresh Mandi</span>
                  </div>
                </div>

                {/* Floating Glassmorphic Delivery Card (Bottom Overlay) */}
                <div className="absolute inset-x-4 bottom-4 z-20 space-y-2.5">
                  <div className="bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-white/80">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-brand-yellow/30 border border-brand-yellow flex items-center justify-center text-xl shadow-2xs flex-shrink-0">
                          🛵
                        </div>
                        <div>
                          <p className="text-xs font-black text-stone-900 leading-tight">
                            Taranagar Express Hub
                          </p>
                          <p className="text-[11px] font-semibold text-stone-600 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3 text-brand-green flex-shrink-0" />
                            <span>Delivering to Ward No. 11 & Town</span>
                          </p>
                        </div>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <span className="inline-block bg-brand-green text-white text-[11px] font-black px-2.5 py-1 rounded-lg shadow-2xs">
                          8-10 MINS
                        </span>
                      </div>
                    </div>

                    {/* Quality Strip */}
                    <div className="mt-2.5 pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] font-bold text-stone-700">
                      <span className="flex items-center gap-1 text-brand-green">
                        <Check className="w-3 h-3 stroke-[3]" />
                        <span>Quality Checked at 5:00 AM</span>
                      </span>
                      <span className="text-stone-500 font-mono text-[10px]">
                        Cash on Delivery
                      </span>
                    </div>
                  </div>

                  {/* Live order counter pill */}
                  <div className="bg-stone-900/90 backdrop-blur-md text-white text-[11px] font-bold py-2 px-3.5 rounded-xl shadow-lg flex items-center justify-between border border-white/10">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-3.5 h-3.5 text-brand-yellow" />
                      <span>{orderCount} orders delivered in Taranagar today</span>
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-brand-yellow bg-white/10 px-1.5 py-0.5 rounded">
                      LIVE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
