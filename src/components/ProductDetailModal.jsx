import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useIsMobile from '../hooks/useIsMobile';
import {
  X,
  Star,
  Zap,
  ShieldCheck,
  Plus,
  Minus,
  Truck,
  Leaf,
  CheckCircle2,
  MessageCircle,
  HelpCircle
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG, formatPrice, getWhatsAppUrl } from '../config/siteConfig';
import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

export default function ProductDetailModal({
  product,
  isOpen,
  onClose,
  cart = {},
  quantity = 0,
  onAdd,
  onIncrement,
  onDecrement,
  onSelectProduct
}) {
  const isMobile = useIsMobile();
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'hi';

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  if (!isOpen || !product) return null;

  const displayName = currentLang === 'hi'
    ? (product.name_hi || product.name || product.name_en)
    : (product.name_en || product.name || product.name_hi);

  const variants = product.variants && product.variants.length > 0
    ? product.variants
    : [{ unit: product.weight || "1 unit", price: product.price || 0, mrp: product.mrp || product.price || 0 }];

  const currentVariant = variants[selectedVariantIdx] || variants[0];
  const price = currentVariant.price;
  const mrp = currentVariant.mrp || price;
  const discount = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  const savings = mrp > price ? mrp - price : 0;

  const cartKey = `${product.id}_${currentVariant.unit}`;

  const handleAdd = () => {
    if (onAdd) {
      onAdd({
        ...product,
        cartKey,
        unit: currentVariant.unit,
        price: currentVariant.price,
        mrp: currentVariant.mrp
      });
    }
  };

  const handleInc = () => {
    if (onIncrement) onIncrement(cartKey, product.id);
  };

  const handleDec = () => {
    if (onDecrement) onDecrement(cartKey, product.id);
  };

  return (
    <AnimatePresence>
      <div
        onClick={(e) => e.target === e.currentTarget && onClose()}
        className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6 bg-black/60 backdrop-blur-xs select-none"
      >
        <motion.div
          initial={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.96, y: 12 }}
          transition={isMobile ? { type: 'spring', damping: 28, stiffness: 300 } : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-t-3xl md:rounded-3xl relative max-w-4xl w-full overflow-hidden shadow-2xl border border-stone-200 max-h-[92vh] flex flex-col"
        >
          {/* Mobile Drag Indicator */}
          <div className="md:hidden pt-3 pb-1 flex justify-center">
            <div className="w-12 h-1.5 rounded-full bg-stone-300" aria-hidden="true" />
          </div>

          {/* Modal Header Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-stone-100 bg-[#FBFBFB]">
            <div className="flex items-center gap-2">
              <span className="text-[11px] sm:text-xs font-black text-white bg-[#0C831F] px-2.5 py-1 rounded-md flex items-center gap-1 shadow-2xs">
                <Truck className="w-3.5 h-3.5" />
                <span>EXPRESS DELIVERY</span>
              </span>
              {discount > 0 && (
                <span className="text-[11px] sm:text-xs font-black text-white bg-[#2563EB] px-2 py-0.5 rounded-md uppercase">
                  {discount}% OFF
                </span>
              )}
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white hover:bg-stone-200 border border-stone-200 flex items-center justify-center text-stone-600 transition-colors shadow-2xs"
              aria-label="Close modal"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          {/* Modal Body: 2 Columns on Desktop, Stack on Mobile */}
          <div className="overflow-y-auto p-4 sm:p-6 md:p-8 flex-1">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
              {/* Left Column: Product Image Showcase */}
              <div className="md:col-span-5 flex flex-col items-center">
                <div className="relative w-full aspect-square rounded-2xl bg-stone-50 border border-stone-200/80 overflow-hidden flex items-center justify-center p-4 group">
                  <img
                    src={product.image}
                    alt={displayName}
                    className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-300"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  {product.tag && (
                    <span className="absolute top-3 left-3 bg-stone-900 text-brand-yellow text-[10px] sm:text-xs font-black px-2.5 py-1 rounded-lg shadow-sm">
                      {product.tag}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-[11px] text-stone-400 font-medium text-center">
                  100% Genuine & Quality Checked
                </p>
              </div>

              {/* Right Column: Title, Variants, Highlights, Details */}
              <div className="md:col-span-7 space-y-4 sm:space-y-5">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-stone-900 leading-tight">
                    {displayName}
                  </h2>
                  <div className="flex items-center gap-2 mt-1.5">
                    {product.rating && (
                      <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-lg">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        <span className="text-xs font-black text-stone-800">{product.rating}</span>
                        <span className="text-[10px] text-stone-400">({product.reviews || 120})</span>
                      </div>
                    )}
                    <span className="text-xs font-semibold text-stone-500">
                      Category: <span className="text-stone-800 font-bold capitalize">{product.category?.replace('-', ' ')}</span>
                    </span>
                  </div>
                </div>

                {/* Variant / Pack Size Selector (Blinkit Style Cards) */}
                <div>
                  <p className="text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                    Select Unit / Pack Size:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {variants.map((v, i) => {
                      const isSelected = selectedVariantIdx === i;
                      const vDiscount = v.mrp > v.price ? Math.round(((v.mrp - v.price) / v.mrp) * 100) : 0;
                      return (
                        <button
                          key={v.unit}
                          onClick={() => setSelectedVariantIdx(i)}
                          className={`p-2.5 rounded-xl border text-left transition-all ${
                            isSelected
                              ? 'border-[#0C831F] bg-[#F7FFF9] ring-2 ring-[#0C831F]/30 shadow-2xs'
                              : 'border-stone-200 bg-white hover:border-stone-300'
                          }`}
                        >
                          <p className="text-xs font-black text-stone-900 leading-tight">
                            {v.unit}
                          </p>
                          <div className="flex items-baseline gap-1 mt-1">
                            <span className="text-xs font-black text-stone-900">{formatPrice(v.price)}</span>
                            {v.mrp > v.price && (
                              <span className="text-[10px] text-stone-400 line-through">{formatPrice(v.mrp)}</span>
                            )}
                          </div>
                          {vDiscount > 0 && (
                            <span className="inline-block mt-1 text-[9px] font-black text-[#0C831F] bg-emerald-50 px-1 py-0.2 rounded">
                              {vDiscount}% OFF
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price & Savings Callout */}
                <div className="bg-[#F8F9FA] p-3.5 rounded-2xl border border-stone-200/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">
                      Offer Price
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-stone-900 font-mono">
                        {formatPrice(price)}
                      </span>
                      {mrp > price && (
                        <span className="text-sm text-stone-400 line-through">
                          {formatPrice(mrp)}
                        </span>
                      )}
                      {savings > 0 && (
                        <span className="text-xs font-bold text-[#0C831F] bg-emerald-100/70 px-2 py-0.5 rounded-md">
                          Save {formatPrice(savings)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Desktop Action: ADD or Stepper */}
                  <div className="hidden sm:block">
                    {quantity === 0 ? (
                      <button
                        onClick={handleAdd}
                        className="bg-[#0C831F] hover:bg-[#0A6B19] text-white font-extrabold text-xs px-6 py-2.5 rounded-xl shadow-xs transition-all active:scale-95 uppercase tracking-wider"
                      >
                        + ADD TO CART
                      </button>
                    ) : (
                      <div className="flex items-center bg-[#0C831F] text-white rounded-xl shadow-xs overflow-hidden">
                        <button
                          onClick={handleDec}
                          className="p-2 hover:bg-[#0A6B19] transition-colors"
                        >
                          <Minus className="w-4 h-4 stroke-[3]" />
                        </button>
                        <span className="px-3 text-xs font-black min-w-[24px] text-center select-none">
                          {quantity}
                        </span>
                        <button
                          onClick={handleInc}
                          className="p-2 hover:bg-[#0A6B19] transition-colors"
                        >
                          <Plus className="w-4 h-4 stroke-[3]" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Why Shop From JD Bazar (Blinkit Style Trust Pillars) */}
                <div className="space-y-2 border-t border-stone-200/80 pt-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-stone-900">
                    Why shop from JD Bazar?
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div className="p-2 rounded-xl bg-stone-50 border border-stone-100 flex items-center gap-2">
                      <Truck className="w-4 h-4 text-[#0C831F] flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-stone-900 leading-tight">Express Drop</p>
                        <p className="text-[9px] text-stone-500 leading-tight">To your doorstep</p>
                      </div>
                    </div>
                    <div className="p-2 rounded-xl bg-stone-50 border border-stone-100 flex items-center gap-2">
                      <Leaf className="w-4 h-4 text-[#0C831F] flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-stone-900 leading-tight">Mandi Fresh</p>
                        <p className="text-[9px] text-stone-500 leading-tight">Quality inspected</p>
                      </div>
                    </div>
                    <div className="p-2 rounded-xl bg-stone-50 border border-stone-100 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#0C831F] flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-stone-900 leading-tight">Check on Delivery</p>
                        <p className="text-[9px] text-stone-500 leading-tight">100% replacement</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product Information & WhatsApp Ask */}
                <div className="space-y-2 text-xs text-stone-600 border-t border-stone-200/80 pt-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-stone-900">
                    Product Information
                  </h4>
                  <p className="text-[11px] text-stone-600 leading-relaxed">
                    Hygienically sourced and handpicked for peak freshness and quality. Stored in temperature-regulated racks and checked before dispatch.
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-stone-500">
                    <span>Country of Origin: <strong className="text-stone-800">India</strong></span>
                    <span>Service: <strong className="text-stone-800">Cash / UPI on Delivery</strong></span>
                  </div>

                  {/* Ask on WhatsApp Link */}
                  <div className="pt-2">
                    <a
                      href={getWhatsAppUrl(`Namaste! I have a question about "${displayName}" (${currentVariant.unit} - ${formatPrice(price)}) on JD Bazar.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#0C831F] hover:underline"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Have a question about this item? Ask on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Similar Products Rail inside Modal (Blinkit Style) */}
            <div className="border-t border-stone-200/90 pt-5 mt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base sm:text-lg font-black text-stone-900 tracking-tight">
                  Similar Products
                </h3>
                <span className="text-xs text-stone-500 font-semibold">Customers also bought</span>
              </div>
              <div className="flex items-stretch gap-3 overflow-x-auto no-scrollbar pb-2">
                {PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 6).map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    cart={cart}
                    onAdd={onAdd}
                    onIncrement={onIncrement}
                    onDecrement={onDecrement}
                    onQuickView={() => {
                      if (onSelectProduct) onSelectProduct(p);
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Bottom Sticky Bar (for fast add on phones) */}
          <div className="sm:hidden px-4 py-3 border-t border-stone-200 bg-white flex items-center justify-between gap-3 shadow-lg">
            <div>
              <span className="text-[10px] font-bold text-stone-400 block">Total</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-lg font-black text-stone-900 font-mono">{formatPrice(price)}</span>
                {mrp > price && (
                  <span className="text-xs text-stone-400 line-through">{formatPrice(mrp)}</span>
                )}
              </div>
            </div>

            <div>
              {quantity === 0 ? (
                <button
                  onClick={handleAdd}
                  className="bg-[#0C831F] hover:bg-[#0A6B19] text-white font-black text-xs px-6 py-2.5 rounded-xl shadow-xs transition-all active:scale-95 uppercase tracking-wider"
                >
                  + ADD TO CART
                </button>
              ) : (
                <div className="flex items-center bg-[#0C831F] text-white rounded-xl shadow-xs overflow-hidden">
                  <button onClick={handleDec} className="p-2 hover:bg-[#0A6B19] transition-colors">
                    <Minus className="w-4 h-4 stroke-[3]" />
                  </button>
                  <span className="px-3 text-xs font-black min-w-[20px] text-center select-none">{quantity}</span>
                  <button onClick={handleInc} className="p-2 hover:bg-[#0A6B19] transition-colors">
                    <Plus className="w-4 h-4 stroke-[3]" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}