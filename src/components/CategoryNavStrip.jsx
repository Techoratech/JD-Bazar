import React from 'react';
import { useTranslation } from 'react-i18next';
import { CATEGORIES } from '../data/products';

export default function CategoryNavStrip({
  selectedCategory,
  onSelectCategory,
  activeFilter,
  onSelectFilter
}) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'hi';

  const FILTERS = [
    { id: "all", label_hi: "सभी सामान", label_en: "All Items" },
    { id: "fast", label_hi: "⚡ एक्सप्रेस", label_en: "⚡ Express" },
    { id: "discount", label_hi: "🏷️ 20%+ छूट", label_en: "🏷️ 20%+ OFF" },
    { id: "bestseller", label_hi: "🔥 बेस्टसेलर", label_en: "🔥 Top Sellers" },
    { id: "fresh", label_hi: "🌿 ताज़ा मंडी", label_en: "🌿 Farm Fresh" }
  ];

  return (
    <div className="bg-white/95 backdrop-blur-md border-y border-stone-200/80 py-2 sm:py-2.5">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Category Chips Scroll Row */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5 -mx-1 px-1">
            <button
              onClick={() => onSelectCategory(null)}
              className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold whitespace-nowrap transition-all border flex items-center gap-1.5 ${
                selectedCategory === null
                  ? 'bg-brand-green text-white border-brand-green shadow-2xs'
                  : 'bg-surface-off text-stone-700 border-stone-200 hover:border-stone-300'
              }`}
            >
              <span>🛍️</span>
              <span>{currentLang === 'hi' ? 'सभी सामान' : 'All Aisles'}</span>
            </button>

            {CATEGORIES.slice(0, 8).map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const displayName = currentLang === 'hi'
                ? (cat.name_hi || cat.name || cat.name_en || '')
                : (cat.name_en || cat.name || cat.name_hi || '');

              const shortName = displayName.includes('&')
                ? displayName.split('&')[0].trim()
                : displayName;

              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold whitespace-nowrap transition-all border flex items-center gap-1 sm:gap-1.5 ${
                    isSelected
                      ? 'bg-brand-green text-white border-brand-green shadow-2xs'
                      : 'bg-surface-off text-stone-700 border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{shortName}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Filter Pill Group */}
          <div className="hidden lg:flex items-center gap-1.5 flex-shrink-0 border-l border-stone-200 pl-4">
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => onSelectFilter(f.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all border ${
                    isActive
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300'
                  }`}
                >
                  {currentLang === 'hi' ? f.label_hi : f.label_en}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
