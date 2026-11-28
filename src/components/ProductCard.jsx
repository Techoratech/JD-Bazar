import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Zap, Eye, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatPrice } from '../config/siteConfig';

export default function ProductCard({
  product,
  cart = {},
  onAdd,
  onIncrement,
  onDecrement,
  onQuickView
}) {
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language || 'hi';

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const variants = product.variants && product.variants.length > 0
    ? product.variants
    : [{ unit: product.weight || "1 unit", price: product.price || 0, mrp: product.mrp || product.price || 0 }];

  const currentVariant = variants[selectedVariantIdx] || variants[0];
  const price = currentVariant.price;
  const mrp = currentVariant.mrp || price;
  const discountPercent = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  const savings = mrp > price ? mrp - price : 0;

  // Cart item lookup by composite key (productId_unit) or productId
  const cartKey = `${product.id}_${currentVariant.unit}`;
  const quantity = cart[cartKey]?.quantity || cart[product.id]?.quantity || 0;
  const isAdded = quantity > 0;
  const isOutOfStock = product.inStock === false;

  const displayName = currentLang === 'hi'
    ? (product.name_hi || product.name || product.name_en)
    : (product.name_en || product.name || product.name_hi);

  const displayTag = currentLang === 'hi'
    ? (product.tag_hi || product.tag)
    : (product.tag_en || product.tag);

  const handleAddClick = (e) => {
    e.stopPropagation();
    if (isOutOfStock) return;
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

  const handleIncClick = (e) => {
    e.stopPropagation();
    if (onIncrement) onIncrement(cartKey, product.id);
  };

  const handleDecClick = (e) => {
    e.stopPropagation();
    if (onDecrement) onDecrement(cartKey, product.id);
  };

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className={`bg-white rounded-2xl border p-2.5 sm:p-3 flex flex-col justify-between shadow-2xs hover:shadow-card transition-all duration-200 relative group min-w-[150px] xs:min-w-[165px] sm:min-w-[185px] max-w-[210px] select-none flex-shrink-0 ${
        isOutOfStock
          ? 'opacity-70 border-stone-200 bg-stone-50/60'
          : 'border-stone-200/90 hover:border-stone-300'
      }`}
    >
      {/* Top Tag & Discount Badge */}
      <div className="flex items-center justify-between gap-1 mb-1.5 sm:mb-2">
        <span className="inline-flex items-center gap-1 text-[9px] font-black tracking-tight text-white bg-[#252525] px-1.5 py-0.5 rounded">
          <Zap className="w-2.5 h-2.5 fill-current text-brand-yellow" />
          EXPRESS
        </span>

        {/* Calculated discount badge (Blinkit blue badge) */}
        {discountPercent > 0 && !isOutOfStock && (
          <span className="text-[9px] font-black text-white bg-[#2563EB] px-1.5 py-0.5 rounded uppercase tracking-wider">
            {discountPercent}% OFF
          </span>
        )}

        {isOutOfStock && (
          <span className="text-[9px] font-bold text-stone-500 bg-stone-200 px-1.5 py-0.5 rounded">
            {t('common.outOfStock')}
          </span>
        )}
      </div>

      {/* Image Container with Shimmer & Fallback */}
      <div
        onClick={() => onQuickView && onQuickView(product, selectedVariantIdx)}
        className="relative w-full aspect-square rounded-xl overflow-hidden bg-stone-50 mb-2 flex items-center justify-center cursor-pointer group/img"
      >
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 skeleton-shimmer z-10" />
        )}

        {!imageError ? (
          <img
            src={product.image}
            alt={displayName}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              setImageError(true);
              setImageLoaded(true);
            }}
            className={`w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            } ${isOutOfStock ? 'grayscale' : ''}`}
          />
        ) : (
          <div className="flex flex-col items-center justify-center p-3">
            <span className="text-4xl sm:text-5xl select-none">{product.emoji || "🛍️"}</span>
          </div>
        )}

        {/* Quick View Button on Desktop Hover */}
        <div className="hidden sm:flex absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity items-center justify-center pointer-events-none">
          <span className="bg-white/95 text-stone-900 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1 backdrop-blur-xs">
            <Eye className="w-3 h-3 text-brand-green" /> Quick View
          </span>
        </div>

        {/* Tag badge (e.g. Best Seller) */}
        {displayTag && !isOutOfStock && (
          <span className="absolute bottom-1 left-1 bg-stone-900/80 backdrop-blur-xs text-white text-[8px] sm:text-[9px] font-bold px-1.5 py-0.5 rounded z-20">
            {displayTag}
          </span>
        )}
      </div>

      {/* Product Details & Variant Picker */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3
            onClick={() => onQuickView && onQuickView(product, selectedVariantIdx)}
            className="text-xs sm:text-sm font-bold text-stone-900 line-clamp-2 min-h-[30px] sm:min-h-[34px] group-hover:text-brand-green transition-colors cursor-pointer leading-tight"
            title={displayName}
          >
            {displayName}
          </h3>

          {/* Unit / Weight Variant Selector */}
          <div className="mt-1">
            {variants.length > 1 ? (
              <div className="relative">
                <select
                  value={selectedVariantIdx}
                  onChange={(e) => setSelectedVariantIdx(Number(e.target.value))}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full text-[10px] sm:text-[11px] font-semibold text-stone-700 bg-stone-50 border border-stone-200 rounded-lg py-1 pl-2 pr-6 appearance-none focus:outline-none focus:border-brand-green cursor-pointer"
                >
                  {variants.map((v, i) => (
                    <option key={v.unit} value={i}>
                      {v.unit} — {formatPrice(v.price)}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3 h-3 text-stone-400 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            ) : (
              <p className="text-[10px] sm:text-[11px] text-stone-500 font-medium">
                {currentVariant.unit}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Row: Price & Blinkit ADD Button */}
        <div className="flex items-center justify-between pt-2.5 mt-1 border-t border-stone-100">
          <div className="flex flex-col min-w-0 pr-1">
            <div className="flex items-baseline gap-1">
              <span className="text-xs sm:text-sm font-black text-stone-900 font-mono">
                {formatPrice(price)}
              </span>
              {mrp > price && (
                <span className="text-[10px] text-stone-400 line-through">
                  {formatPrice(mrp)}
                </span>
              )}
            </div>
            {savings > 0 && !isOutOfStock && (
              <span className="text-[9px] font-bold text-brand-green truncate">
                SAVE {formatPrice(savings)}
              </span>
            )}
          </div>

          {/* Blinkit ADD button or Stepper */}
          <div className="flex-shrink-0">
            {isOutOfStock ? (
              <button
                disabled
                className="bg-stone-100 text-stone-400 font-bold text-[10px] px-2.5 py-1 rounded-lg cursor-not-allowed border border-stone-200"
              >
                {t('common.outOfStock')}
              </button>
            ) : (
              <AnimatePresence mode="wait">
                {!isAdded ? (
                  <motion.button
                    key="add-btn"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={handleAddClick}
                    className="bg-[#F7FFF9] hover:bg-[#0C831F] border border-[#0C831F] text-[#0C831F] hover:text-white font-black text-xs px-3.5 sm:px-4 py-1.5 rounded-xl shadow-2xs transition-colors duration-150 flex items-center justify-center min-w-[58px] sm:min-w-[66px] uppercase tracking-wider"
                    aria-label={`Add ${displayName} to cart`}
                  >
                    {t('common.add')}
                  </motion.button>
                ) : (
                  <motion.div
                    key="stepper"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                    className="flex items-center bg-[#0C831F] text-white rounded-xl shadow-xs overflow-hidden"
                  >
                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      onClick={handleDecClick}
                      className="p-1 sm:p-1.5 hover:bg-[#0A6B19] transition-colors flex items-center justify-center"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3 h-3 stroke-[3]" />
                    </motion.button>

                    <motion.span
                      key={quantity}
                      initial={{ scale: 1.2 }}
                      animate={{ scale: 1 }}
                      className="px-1 sm:px-1.5 text-xs font-black min-w-[18px] text-center select-none"
                    >
                      {quantity}
                    </motion.span>

                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      onClick={handleIncClick}
                      className="p-1 sm:p-1.5 hover:bg-[#0A6B19] transition-colors flex items-center justify-center"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3 h-3 stroke-[3]" />
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
