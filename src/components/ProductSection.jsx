import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductSection({
  title,
  subtitle,
  icon,
  products,
  cart = {},
  onAddToCart,
  onIncrement,
  onDecrement,
  onQuickView,
  sectionId
}) {
  const scrollRef = useRef(null);
  const [showAll, setShowAll] = useState(false);

  if (!products || products.length === 0) return null;

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id={sectionId} className="py-4 sm:py-7 bg-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Heading & Controls (Blinkit Style) */}
        <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              {icon && <span className="text-xl sm:text-2xl">{icon}</span>}
              <h2 className="text-base sm:text-xl md:text-2xl font-black text-stone-900 tracking-tight truncate">
                {title}
              </h2>
            </div>
            {subtitle && (
              <p className="text-[11px] sm:text-xs font-semibold text-stone-500 mt-0.5 line-clamp-1">
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Blinkit "see all" green action link */}
            <button
              onClick={() => setShowAll((v) => !v)}
              className="text-xs sm:text-sm font-black text-[#0C831F] hover:text-[#0A6B19] hover:underline flex items-center gap-0.5 active:opacity-60 transition-colors"
            >
              <span>{showAll ? 'show less' : 'see all'}</span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showAll ? '-rotate-90' : ''}`} />
            </button>

            {/* Left/Right Scroll Arrows */}
            {!showAll && (
              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  onClick={() => scroll('left')}
                  className="w-8 h-8 rounded-full border border-stone-200 hover:border-stone-400 bg-white hover:bg-stone-50 flex items-center justify-center text-stone-700 transition-all shadow-2xs active:scale-95"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scroll('right')}
                  className="w-8 h-8 rounded-full border border-stone-200 hover:border-stone-400 bg-white hover:bg-stone-50 flex items-center justify-center text-stone-700 transition-all shadow-2xs active:scale-95"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Product Cards Row / Grid */}
        <div
          ref={scrollRef}
          className={
            showAll
              ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-3.5 pb-2.5 pt-0.5'
              : 'flex items-stretch gap-2.5 sm:gap-3.5 overflow-x-auto no-scrollbar snap-x scroll-px-3 sm:snap-none pb-2.5 pt-0.5 -mx-3 px-3 sm:mx-0 sm:px-0'
          }
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              cart={cart}
              onAdd={onAddToCart}
              onIncrement={onIncrement}
              onDecrement={onDecrement}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
