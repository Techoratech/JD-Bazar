import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Minus,
  ShoppingBag,
  Trash2,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
  Tag,
  MapPin,
  MessageCircle,
  Phone,
  FileText,
  Bike,
  AlertCircle,
  Info
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG, formatPrice, getWhatsAppUrl } from '../config/siteConfig';
import { createOrder, formatWhatsAppOrderMessage } from '../services/orderService';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onIncrement,
  onDecrement,
  onRemove,
  onOrderSuccess,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  selectedLocation,
  onOpenLocation
}) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'hi';

  const [tipAmount, setTipAmount] = useState(0);
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [orderNote, setOrderNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getItemPrice = (item) => {
    const val = Number(item?.price ?? item?.variants?.[0]?.price ?? 0);
    return isNaN(val) ? 0 : val;
  };

  const getItemMrp = (item) => {
    const val = Number(item?.mrp ?? item?.variants?.[0]?.mrp ?? getItemPrice(item));
    return isNaN(val) ? getItemPrice(item) : val;
  };

  const cartItems = Object.values(cart).filter(item => (Number(item?.quantity) || 0) > 0);
  const itemTotal = cartItems.reduce((sum, item) => sum + getItemPrice(item) * (Number(item.quantity) || 1), 0);
  const totalMrp = cartItems.reduce((sum, item) => sum + getItemMrp(item) * (Number(item.quantity) || 1), 0);
  const totalSavings = Math.max(0, totalMrp - itemTotal);

  // Delivery fee logic from config
  const freeThreshold = SITE_CONFIG.delivery.freeDeliveryThreshold;
  const isFreeDelivery = itemTotal >= freeThreshold;
  const deliveryFee = itemTotal === 0 ? 0 : isFreeDelivery ? 0 : SITE_CONFIG.delivery.baseFee;
  const handlingFee = itemTotal === 0 ? 0 : SITE_CONFIG.delivery.handlingFee;

  // Coupon discount calculation
  let discountAmount = 0;
  if (appliedCoupon === 'JDFIRST') {
    discountAmount = Math.min(50, Math.round(itemTotal * 0.2));
  } else if (appliedCoupon === 'FRESH50') {
    discountAmount = Math.min(60, Math.round(itemTotal * 0.15));
  } else if (appliedCoupon === 'SNACKFEST') {
    discountAmount = Math.min(30, itemTotal);
  }

  const grandTotal = Math.max(0, itemTotal + deliveryFee + handlingFee + (tipAmount || 0) - discountAmount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (['JDFIRST', 'FRESH50', 'SNACKFEST'].includes(code)) {
      onApplyCoupon(code);
      setCouponInput('');
      setCouponError('');
    } else {
      setCouponError(currentLang === 'hi' ? 'अमान्य कोड! JDFIRST या FRESH50 आज़माएं' : 'Invalid code! Try JDFIRST or FRESH50');
    }
  };

  // WhatsApp Order Submission Flow
  const handleWhatsAppOrder = async () => {
    if (cartItems.length === 0 || isSubmitting) return;

    setIsSubmitting(true);

    try {
      const addressDetails = selectedLocation?.addressDetails || {};
      const customerName = addressDetails.name || 'Customer';
      const customerPhone = addressDetails.phone || '';
      const fullAddress = selectedLocation?.fullAddress ||
        `${selectedLocation?.sub || ''}, ${selectedLocation?.name || SITE_CONFIG.defaultLocation.display}`;

      const newOrder = await createOrder({
        customerName,
        customerPhone,
        address: selectedLocation,
        fullAddress,
        items: cartItems,
        itemTotal,
        totalMrp,
        totalSavings,
        deliveryFee,
        handlingFee,
        couponDiscount: discountAmount,
        appliedCoupon,
        tipAmount,
        grandTotal,
        paymentMode: 'Cash on Delivery / UPI on Delivery (COD)',
        note: orderNote.trim()
      });

      // Prepare formatted message
      const messageText = formatWhatsAppOrderMessage({
        orderId: newOrder.orderId,
        customerName,
        customerPhone,
        fullAddress,
        items: cartItems,
        itemTotal,
        deliveryFee,
        handlingFee,
        couponDiscount: discountAmount,
        tipAmount,
        grandTotal,
        note: orderNote.trim()
      });

      // Open WhatsApp
      const waUrl = getWhatsAppUrl(messageText);
      window.open(waUrl, '_blank');

      setIsSubmitting(false);
      onClose();

      // Trigger Order Success View & Clear Cart
      if (onOrderSuccess) {
        onOrderSuccess(newOrder);
      }
    } catch (err) {
      console.error("Order creation error:", err);
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="w-screen max-w-md bg-[#F4F6F8] shadow-2xl flex flex-col h-full z-10"
          >
            {/* Header: Clean Blinkit Style */}
            <div className="p-4 sm:p-5 bg-white border-b border-stone-200/90 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-brand-green/10 text-brand-green flex items-center justify-center font-bold">
                  <ShoppingBag className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-base font-black text-stone-900 tracking-tight">
                    {currentLang === 'hi' ? 'मेरी कार्ट' : 'My Cart'}
                  </h3>
                  <p className="text-xs font-semibold text-stone-500">
                    {cartItems.length} {cartItems.length === 1 ? (currentLang === 'hi' ? 'सामान' : 'item') : (currentLang === 'hi' ? 'सामान' : 'items')}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 transition-colors"
                aria-label="Close cart"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Scrollable Body: Blinkit Card-Deck Layout */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3.5">
              {cartItems.length === 0 ? (
                /* Empty Cart State */
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="w-24 h-24 rounded-3xl bg-brand-yellow/20 flex items-center justify-center text-5xl shadow-inner">
                    🛒
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-stone-900">
                      {currentLang === 'hi' ? 'आपकी कार्ट खाली है' : 'Your cart is empty'}
                    </h4>
                    <p className="text-xs text-stone-500 mt-1 max-w-xs font-medium">
                      {currentLang === 'hi' ? 'ताज़ा सब्जियां, दूध व राशन अभी जोड़ें!' : 'Explore fresh dairy, vegetables, snacks and daily essentials!'}
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="bg-brand-green hover:bg-brand-green-hover text-white font-black text-xs px-6 py-3 rounded-2xl shadow-sm transition-all active:scale-95"
                  >
                    {currentLang === 'hi' ? 'खरीदारी शुरू करें' : 'Start Shopping'}
                  </button>
                </div>
              ) : (
                <>
                  {/* Card 1: Express Doorstep Delivery & Location */}
                  <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-2xs space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-brand-green-light text-brand-green flex items-center justify-center text-lg flex-shrink-0">
                          ⚡
                        </div>
                        <div>
                          <h4 className="text-xs font-black text-stone-900">
                            Express Doorstep Delivery
                          </h4>
                          <p className="text-[11px] text-stone-500 font-medium">
                            All Over India • Order confirmed on WhatsApp
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-black uppercase text-brand-green bg-brand-green-light px-2 py-0.5 rounded-full">
                        PAN-INDIA
                      </span>
                    </div>

                    {/* Address Line */}
                    <div className="pt-2.5 border-t border-stone-100 flex items-start justify-between gap-2.5 text-xs">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <MapPin className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <p className="font-bold text-stone-900 leading-tight">
                              {selectedLocation?.addressDetails?.name || 'Delivery Address'}
                            </p>
                            {selectedLocation?.addressDetails?.phone && (
                              <span className="text-[10px] font-mono text-stone-500">
                                (📞 {selectedLocation.addressDetails.phone})
                              </span>
                            )}
                            {selectedLocation?.addressDetails?.type && (
                              <span className="text-[9px] font-black uppercase bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded">
                                {selectedLocation.addressDetails.type}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-stone-600 line-clamp-2 mt-1">
                            {selectedLocation?.fullAddress || selectedLocation?.sub || SITE_CONFIG.defaultLocation.display}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={onOpenLocation}
                        className="text-xs font-black text-brand-green hover:underline flex-shrink-0 bg-brand-green-light px-2.5 py-1 rounded-lg transition-colors"
                      >
                        {selectedLocation?.addressDetails?.street ? 'Change' : '+ Set Address'}
                      </button>
                    </div>
                  </div>

                  {/* Free Delivery Progress */}
                  <div className="bg-white rounded-2xl p-3 border border-stone-200/80 shadow-2xs text-xs">
                    {isFreeDelivery ? (
                      <div className="flex items-center justify-between text-brand-green font-bold">
                        <span className="flex items-center gap-1.5">
                          <Check className="w-4 h-4 stroke-[3]" />
                          <span>{t('cart.freeDeliverySuccess')}</span>
                        </span>
                        <span className="text-[10px] font-mono bg-brand-green-light px-2 py-0.5 rounded-full">
                          SAVED ₹{SITE_CONFIG.delivery.baseFee}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between text-stone-700">
                        <span>
                          Add items worth <strong className="text-brand-green font-bold">{formatPrice(freeThreshold - itemTotal)}</strong> for FREE delivery
                        </span>
                        <span className="text-[10px] font-bold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">
                          Threshold: ₹{freeThreshold}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card 2: Cart Items List */}
                  <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-2xs">
                    <div className="flex items-center justify-between pb-2.5 border-b border-stone-100 mb-2">
                      <span className="text-xs font-black text-stone-900 uppercase tracking-wider">
                        Items in Basket ({cartItems.length})
                      </span>
                    </div>

                    <div className="divide-y divide-stone-100">
                      {cartItems.map((item) => {
                        const itemKey = item.cartKey || item.id;
                        const itemName = currentLang === 'hi' ? (item.name_hi || item.name) : (item.name_en || item.name);
                        const itemUnit = item.unit || item.weight || "1 unit";

                        return (
                          <div
                            key={itemKey}
                            className="py-2.5 flex items-center justify-between gap-3 text-xs"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={item.image}
                                alt={itemName}
                                className="w-12 h-12 rounded-xl object-cover bg-stone-50 border border-stone-200 flex-shrink-0"
                              />
                              <div className="min-w-0">
                                <h4 className="text-xs font-bold text-stone-900 truncate">
                                  {itemName}
                                </h4>
                                <p className="text-[11px] text-stone-500 font-medium">
                                  {itemUnit}
                                </p>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                  <span className="text-xs font-black text-stone-900 font-mono">
                                    {formatPrice(getItemPrice(item))}
                                  </span>
                                  {getItemMrp(item) > getItemPrice(item) && (
                                    <span className="text-[10px] text-stone-400 line-through">
                                      {formatPrice(getItemMrp(item))}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Blinkit Signature Green Stepper */}
                            <div className="flex items-center bg-brand-green text-white rounded-xl shadow-2xs overflow-hidden flex-shrink-0">
                              <button
                                onClick={() => onDecrement(itemKey, item.id)}
                                className="p-1.5 px-2 hover:bg-brand-green-hover transition-colors font-bold text-xs"
                                aria-label="Decrease"
                              >
                                <Minus className="w-3 h-3 stroke-[3]" />
                              </button>
                              <span className="px-1.5 text-xs font-black min-w-[20px] text-center select-none">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onIncrement(itemKey, item.id)}
                                className="p-1.5 px-2 hover:bg-brand-green-hover transition-colors font-bold text-xs"
                                aria-label="Increase"
                              >
                                <Plus className="w-3 h-3 stroke-[3]" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Card 3: Coupons & Promos */}
                  <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-2xs space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-black text-stone-900 uppercase tracking-wider text-[11px]">
                        Avail Offers & Coupons
                      </span>
                    </div>

                    <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Tag className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            placeholder="Enter coupon (e.g. JDFIRST)"
                            value={couponInput}
                            onChange={(e) => setCouponInput(e.target.value)}
                            className="w-full pl-8 pr-3 py-2 bg-stone-50 border border-stone-200 focus:bg-white rounded-xl text-xs font-bold uppercase outline-none focus:border-brand-green"
                          />
                        </div>
                        <button
                          type="submit"
                          className="bg-stone-900 hover:bg-black text-white px-4 py-2 rounded-xl text-xs font-bold transition-all"
                        >
                          Apply
                        </button>
                      </div>

                      {couponError && (
                        <p className="text-[11px] text-red-500 font-semibold">{couponError}</p>
                      )}

                      {appliedCoupon && (
                        <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs">
                          <span className="font-bold text-brand-green flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5" /> '{appliedCoupon}' applied (-{formatPrice(discountAmount)})
                          </span>
                          <button
                            type="button"
                            onClick={onRemoveCoupon}
                            className="text-stone-400 hover:text-stone-700 font-bold"
                          >
                            ✕
                          </button>
                        </div>
                      )}
                    </form>
                  </div>

                  {/* Card 4: Order Note & Delivery Tip */}
                  <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-2xs space-y-3">
                    {/* Note */}
                    <div>
                      <label className="text-[11px] font-bold text-stone-700 flex items-center gap-1 mb-1">
                        <FileText className="w-3 h-3 text-stone-400" />
                        <span>Delivery Instructions (Optional)</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Leave at door, call on arrival"
                        value={orderNote}
                        onChange={(e) => setOrderNote(e.target.value)}
                        className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:border-brand-green font-medium"
                      />
                    </div>

                    {/* Tip */}
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-bold text-stone-800">Tip your delivery partner</span>
                        <span className="text-[10px] text-stone-500">100% goes to rider</span>
                      </div>
                      <div className="flex gap-2">
                        {[10, 20, 30, 50].map((amt) => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => setTipAmount(tipAmount === amt ? 0 : amt)}
                            className={`flex-1 py-1 rounded-xl text-xs font-bold transition-all border ${
                              tipAmount === amt
                                ? 'bg-brand-green text-white border-brand-green'
                                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                            }`}
                          >
                            ₹{amt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card 5: Bill Details (Blinkit Style) */}
                  <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-2xs space-y-2 text-xs">
                    <h4 className="font-black text-stone-900 uppercase tracking-wider text-[11px] pb-1 border-b border-stone-100">
                      Bill Details
                    </h4>

                    <div className="flex justify-between text-stone-600">
                      <span>Items Total (MRP)</span>
                      <span className="font-semibold text-stone-900 font-mono">{formatPrice(totalMrp)}</span>
                    </div>

                    {totalSavings > 0 && (
                      <div className="flex justify-between text-brand-green font-bold">
                        <span>Product Discount</span>
                        <span className="font-mono">- {formatPrice(totalSavings)}</span>
                      </div>
                    )}

                    {discountAmount > 0 && (
                      <div className="flex justify-between text-brand-green font-bold">
                        <span>Coupon Discount ({appliedCoupon})</span>
                        <span className="font-mono">- {formatPrice(discountAmount)}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-stone-600">
                      <span>Delivery Partner Fee</span>
                      {deliveryFee === 0 ? (
                        <span className="text-brand-green font-black">FREE</span>
                      ) : (
                        <span className="font-semibold text-stone-900 font-mono">{formatPrice(deliveryFee)}</span>
                      )}
                    </div>

                    <div className="flex justify-between text-stone-600">
                      <span>Handling Charge</span>
                      <span className="font-semibold text-stone-900 font-mono">{formatPrice(handlingFee)}</span>
                    </div>

                    {tipAmount > 0 && (
                      <div className="flex justify-between text-stone-600">
                        <span>Delivery Partner Tip</span>
                        <span className="font-semibold text-stone-900 font-mono">{formatPrice(tipAmount)}</span>
                      </div>
                    )}

                    {/* Grand Total */}
                    <div className="flex justify-between text-sm sm:text-base font-black text-stone-900 pt-2 border-t border-stone-200">
                      <span>Grand Total (To Pay)</span>
                      <span className="text-brand-green font-mono">{formatPrice(grandTotal)}</span>
                    </div>

                    {/* Total Savings Highlight Badge */}
                    {(totalSavings > 0 || discountAmount > 0) && (
                      <div className="bg-emerald-50 text-brand-green border border-emerald-200 p-2 rounded-xl text-center font-bold text-xs mt-2">
                        🎉 Yay! You saved {formatPrice(totalSavings + discountAmount)} on this order
                      </div>
                    )}
                  </div>

                  {/* Card 6: Cancellation Policy / Assurance Note */}
                  <div className="bg-white rounded-2xl p-3 border border-stone-200/80 shadow-2xs text-[11px] text-stone-500 space-y-1">
                    <p className="font-bold text-stone-800 flex items-center gap-1">
                      <Info className="w-3.5 h-3.5 text-stone-500" />
                      <span>Review address to avoid delays</span>
                    </p>
                    <p className="leading-relaxed">
                      Orders cannot be cancelled once packed by Taranagar Hub. 100% replacement or refund for damaged items.
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Bottom Sticky Action Bar: Signature Blinkit Proceed Button */}
            {cartItems.length > 0 && (
              <div className="p-3 sm:p-4 bg-white border-t border-stone-200 space-y-2 flex-shrink-0 shadow-lg">
                {/* Payment Mode Note */}
                <div className="flex items-center justify-between text-[11px] font-bold text-stone-600 px-1">
                  <span className="flex items-center gap-1 text-stone-800">
                    <Check className="w-3 h-3 text-brand-green stroke-[3]" />
                    <span>Cash on Delivery / UPI on Delivery (COD)</span>
                  </span>
                  <span className="text-brand-green font-mono">No Online Payment</span>
                </div>

                {/* Big Green Blinkit CTA Button */}
                <button
                  onClick={handleWhatsAppOrder}
                  disabled={isSubmitting}
                  className="w-full bg-[#0C831F] hover:bg-[#0A6B19] active:scale-[0.98] text-white font-black py-3.5 px-4 rounded-2xl transition-all shadow-md flex items-center justify-between text-xs sm:text-sm group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-white">
                      <MessageCircle className="w-4 h-4 fill-white stroke-none" />
                    </div>
                    <div className="text-left">
                      <span className="block text-[10px] text-emerald-100 font-semibold leading-tight">
                        {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} • Order #TN
                      </span>
                      <span className="text-xs sm:text-sm font-black">
                        Order on WhatsApp
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 font-black text-sm sm:text-base font-mono">
                    <span>{formatPrice(grandTotal)}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
