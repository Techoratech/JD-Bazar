import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

export default function FloatingWhatsAppButton({ cartCount = 0 }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'hi';
  const [showTooltip, setShowTooltip] = useState(true);

  // Auto-hide tooltip after 5 seconds
  React.useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const greeting = currentLang === 'hi'
    ? "नमस्ते JD Bazar, मुझे ऑर्डर / सामान के बारे में मदद चाहिए।"
    : "Namaste JD Bazar, I need help with my order or grocery items.";

  const handleClick = () => {
    window.open(getWhatsAppUrl(greeting), '_blank');
  };

  return (
    <div
      className={`fixed right-3 sm:right-6 z-40 flex flex-col items-end pointer-events-none transition-all duration-300 ${
        cartCount > 0
          ? 'bottom-[calc(130px+env(safe-area-inset-bottom))] md:bottom-6'
          : 'bottom-[calc(76px+env(safe-area-inset-bottom))] md:bottom-6'
      }`}
    >
      {/* Tooltip speech bubble */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ delay: 1, duration: 0.3 }}
            className="mb-2 bg-stone-900 text-white text-[11px] sm:text-xs font-semibold py-1.5 px-3 rounded-xl shadow-lg flex items-center gap-2 pointer-events-auto border border-stone-800"
          >
            <span>{currentLang === 'hi' ? 'मदद चाहिए? WhatsApp पर पूछें' : 'Need help? Ask on WhatsApp'}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
              className="text-stone-400 hover:text-white"
              aria-label="Dismiss tooltip"
            >
              <X className="w-3 h-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Button */}
      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="pointer-events-auto w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-floating flex items-center justify-center relative group active:scale-95 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white animate-pulse" />
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-white stroke-none" />
      </motion.button>
    </div>
  );
}
