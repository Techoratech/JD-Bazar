import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CATEGORIES } from '../data/products';

export default function CategoryGrid({ onSelectCategory, selectedCategory }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'hi';

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 15 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="categories" className="pt-2 pb-4 md:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-3 md:mb-6">
          <div>
            <span className="hidden md:inline-block text-xs font-bold text-brand-green uppercase tracking-wider bg-brand-green-light px-2.5 py-1 rounded-full">
              {currentLang === 'hi' ? 'श्रेणियां' : 'Explore Aisles'}
            </span>
            <h2 className="text-base md:text-3xl font-black text-content-primary tracking-tight md:mt-1.5">
              {currentLang === 'hi' ? 'कैटेगरी के अनुसार खरीदें' : 'Shop by Category'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-content-secondary hidden sm:block">
            {currentLang === 'hi' ? 'दैनिक ताज़ा सामान सीधे आपके घर' : 'Curated daily fresh essentials'}
          </p>
        </div>

        {/* Categories Grid: 4 compact image tiles on phones, 6 on laptop */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-4 sm:grid-cols-6 gap-2.5 sm:gap-4 md:gap-5"
        >
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            const displayName = currentLang === 'hi'
              ? (category.name_hi || category.name || category.name_en || '')
              : (category.name_en || category.name || category.name_hi || '');

            return (
              <motion.div
                key={category.id}
                variants={itemVariant}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectCategory(category.id)}
                className="group cursor-pointer flex flex-col items-center select-none"
              >
                {/* Category Image Box with Soft Pastel Background */}
                <div
                  style={{ backgroundColor: category.bgColor || '#F4F6F8' }}
                  className={`w-full aspect-square rounded-2xl p-2 sm:p-3 flex items-center justify-center relative overflow-hidden transition-all duration-200 border ${
                    isSelected
                      ? 'border-[#0C831F] ring-2 ring-[#0C831F]/30 shadow-sm'
                      : 'border-stone-200/80 hover:border-stone-300 hover:shadow-sm'
                  }`}
                >
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={displayName}
                      loading="lazy"
                      className="w-full h-full object-contain rounded-xl drop-shadow-2xs group-hover:scale-108 transition-transform duration-300"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        if (e.target.nextSibling) e.target.nextSibling.style.display = 'block';
                      }}
                    />
                  ) : null}

                  {/* Fallback emoji if image missing */}
                  <span
                    style={{ display: category.image ? 'none' : 'block' }}
                    className="text-3xl sm:text-4xl"
                  >
                    {category.icon}
                  </span>

                  {isSelected && (
                    <span className="absolute top-1.5 right-1.5 bg-[#0C831F] text-white text-[9px] font-black px-1.5 py-0.5 rounded-full shadow-xs">
                      ✓
                    </span>
                  )}
                </div>

                {/* Category Label Underneath */}
                <h3 className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs md:text-sm font-bold text-stone-900 group-hover:text-[#0C831F] text-center leading-snug line-clamp-2 max-w-[95%] transition-colors">
                  {displayName}
                </h3>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
