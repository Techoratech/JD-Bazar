import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useIsMobile from '../hooks/useIsMobile';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Clock,
  Bike,
  MapPin,
  X,
  ArrowRight,
  ShieldCheck,
  Package,
  Check,
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG, formatPrice, getWhatsAppUrl } from '../config/siteConfig';

export default function OrderSuccessModal({ isOpen, onClose, orderData, onClearCart }) {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'hi';
  const [timeLeft, setTimeLeft] = useState(600); // 10 mins

  const orderId = orderData?.orderId || `TN-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;

  useEffect(() => {
    if (isOpen) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#F8CB46', '#0C831F', '#FF6B6B', '#4D96FF']
        });
        setTimeout(() => {
          confetti({
            particleCount: 50,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#F8CB46', '#0C831F']
          });
          confetti({
            particleCount: 50,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#F8CB46', '#0C831F']
          });
        }, 300);
      } catch (err) {
        console.log(err);
      }

      const timer = setInterval(() => {
        setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  const handleFinish = () => {
    if (onClearCart) onClearCart();
    onClose();
  };

  const handleTrack = () => {
    if (onClearCart) onClearCart();
    onClose();
    navigate(`/track?id=${orderId}`);
  };

  const STEPS = [
    { title_hi: "ऑर्डर प्राप्त हुआ", title_en: "Order Confirmed", desc: "Taranagar Local Hub", done: true },
    { title_hi: "सामान पैक हो रहा है", title_en: "Packing Items", desc: "Sealing fresh grocery bags", current: true },
    { title_hi: "राइडर रवाना होगा", title_en: "Rider Dispatched", desc: "On electric bike", done: false },
    { title_hi: "डिलीवरी", title_en: "Delivered", desc: "Direct to your doorstep", done: false },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 bg-black/65 backdrop-blur-sm">
        <motion.div
          initial={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.95, y: 20 }}
          transition={isMobile ? { type: 'spring', damping: 30, stiffness: 320 } : { duration: 0.2 }}
          className="bg-white rounded-t-3xl md:rounded-3xl relative pb-[env(safe-area-inset-bottom)] md:pb-0 max-w-lg w-full overflow-hidden shadow-2xl border border-stone-100 max-h-[90vh] flex flex-col"
        >
          <div className="md:hidden absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1.5 rounded-full bg-black/15 z-30" aria-hidden="true" />

          {/* Header Banner */}
          <div className="bg-gradient-to-br from-brand-yellow via-amber-300 to-amber-400 p-6 text-center relative flex-shrink-0">
            <button
              onClick={handleFinish}
              className="absolute right-4 top-4 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-stone-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="w-14 h-14 rounded-full bg-brand-green text-white mx-auto flex items-center justify-center shadow-lg mb-2.5"
            >
              <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
            </motion.div>

            <h3 className="text-xl sm:text-2xl font-black text-stone-900">
              {currentLang === 'hi' ? 'ऑर्डर सफलतापूर्वक भेजा गया!' : 'Order Placed Successfully!'}
            </h3>
            <p className="text-xs sm:text-sm font-bold text-stone-800 mt-0.5 font-mono">
              Order ID: #{orderId}
            </p>
          </div>

          {/* Content */}
          <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
            {/* Delivery Dispatch Confirmation */}
            <div className="bg-brand-green-light rounded-2xl p-4 border border-brand-green/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-brand-green text-white flex items-center justify-center">
                  <Clock className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-brand-green uppercase tracking-wider">
                    {currentLang === 'hi' ? 'डिलीवरी स्थिति' : 'Delivery Dispatch'}
                  </p>
                  <p className="text-base font-black text-brand-green">
                    {currentLang === 'hi' ? 'व्हाट्सएप पर कन्फर्म' : 'Confirmed on WhatsApp'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-green text-white text-xs font-bold shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                  Express Drop
                </span>
              </div>
            </div>

            {/* Live Steps Preview */}
            <div className="border border-stone-200 rounded-2xl p-4 space-y-3 bg-surface-off">
              <p className="text-xs font-black uppercase tracking-wider text-content-primary">
                {currentLang === 'hi' ? 'ऑर्डर की स्थिति' : 'Order Progress'}
              </p>
              <div className="space-y-3 relative pl-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-200">
                {STEPS.map((st, i) => (
                  <div key={i} className="relative flex items-start gap-3">
                    <span
                      className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        st.done
                          ? 'bg-brand-green text-white ring-2 ring-emerald-100'
                          : st.current
                          ? 'bg-amber-400 text-stone-900 ring-2 ring-amber-100 animate-pulse'
                          : 'bg-stone-200 text-stone-500'
                      }`}
                    >
                      {st.done ? <Check className="w-3 h-3 stroke-[3]" /> : i + 1}
                    </span>
                    <div>
                      <h5 className={`text-xs font-bold ${st.current ? 'text-brand-green' : 'text-stone-800'}`}>
                        {currentLang === 'hi' ? st.title_hi : st.title_en}{' '}
                        {st.current && <span className="text-[10px] text-amber-600 font-semibold">(In progress)</span>}
                      </h5>
                      <p className="text-[10px] text-stone-500">{st.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Location Preview */}
            <div className="flex items-start gap-2.5 text-xs text-content-secondary bg-stone-50 p-3 rounded-xl border border-stone-200/60">
              <MapPin className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-content-primary">
                  {currentLang === 'hi' ? 'डिलीवरी का पता: ' : 'Delivering to: '}
                </span>
                {orderData?.fullAddress || orderData?.address?.fullAddress || orderData?.address?.name || SITE_CONFIG.storeAddress.fullAddress}
              </div>
            </div>

            {/* Total Note */}
            <div className="flex items-center justify-between text-xs font-bold text-stone-800 px-1">
              <span>{currentLang === 'hi' ? 'कुल राशि (COD / UPI):' : 'Total Amount (COD):'}</span>
              <span className="text-base font-black text-brand-green font-mono">
                {formatPrice(orderData?.grandTotal || 0)}
              </span>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-stone-100 bg-surface-off flex flex-col sm:flex-row items-center gap-2.5 flex-shrink-0">
            <button
              onClick={handleTrack}
              className="w-full sm:flex-1 bg-stone-900 hover:bg-black text-white font-bold py-3 rounded-2xl transition-all shadow-sm flex items-center justify-center gap-2 text-xs sm:text-sm active:scale-95"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{currentLang === 'hi' ? 'लाइव ट्रैक करें' : 'Track Order'}</span>
            </button>

            <button
              onClick={handleFinish}
              className="w-full sm:flex-1 bg-brand-green hover:bg-brand-green-hover text-white font-bold py-3 rounded-2xl transition-all shadow-sm flex items-center justify-center gap-2 text-xs sm:text-sm active:scale-95"
            >
              <span>{currentLang === 'hi' ? 'वापस बाज़ार जाएं' : 'Continue Shopping'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
