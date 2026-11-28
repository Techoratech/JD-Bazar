import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  CheckCircle2,
  Clock,
  Package,
  Bike,
  Home,
  Phone,
  MessageCircle,
  AlertCircle,
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  Calendar,
  MapPin
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getOrder, getCustomerOrders } from '../services/orderService';
import { SITE_CONFIG, formatPrice, getWhatsAppUrl } from '../config/siteConfig';

export default function TrackOrderPage() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'hi';
  const [searchParams, setSearchParams] = useSearchParams();
  const idFromUrl = searchParams.get('id') || '';

  const [inputVal, setInputVal] = useState(idFromUrl);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [recentOrders, setRecentOrders] = useState([]);

  // Fetch recent customer orders for quick tracking chips
  useEffect(() => {
    const list = getCustomerOrders();
    setRecentOrders(list.slice(0, 3));
  }, []);

  useEffect(() => {
    if (idFromUrl) {
      setInputVal(idFromUrl);
      loadOrder(idFromUrl);
    }
  }, [idFromUrl]);

  const loadOrder = async (queryId) => {
    const cleanId = queryId.trim();
    if (!cleanId) return;

    setLoading(true);
    setSearched(true);

    try {
      // 1. Try finding by direct Order ID
      let found = await getOrder(cleanId);

      // 2. If not found and input looks like a phone number, search customer orders
      if (!found && /^\d{10}$/.test(cleanId)) {
        const allOrders = getCustomerOrders();
        found = allOrders.find(
          (o) => o.customerPhone === cleanId || o.address?.phone === cleanId
        );
      }

      setOrder(found || null);
    } catch (err) {
      console.error("Error fetching order:", err);
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    setSearchParams({ id: inputVal.trim() });
    loadOrder(inputVal.trim());
  };

  // Timeline step definitions
  const STATUS_STEPS = [
    { key: 'Confirmed', icon: CheckCircle2, title_hi: 'ऑर्डर प्राप्त हुआ', title_en: 'Order Confirmed', desc_hi: 'स्टोर द्वारा स्वीकार किया गया', desc_en: 'Accepted by Taranagar Hub' },
    { key: 'Packed', icon: Package, title_hi: 'सामान पैक हुआ', title_en: 'Packed & Sealed', desc_hi: 'सुरक्षित बैग में पैक', desc_en: 'Quality checked & sealed' },
    { key: 'Dispatched', icon: Bike, title_hi: 'डिलीवरी के लिए निकला', title_en: 'Out for Delivery', desc_hi: 'राइडर आपके पते की ओर रवाना', desc_en: 'Rider is on the way' },
    { key: 'Delivered', icon: Home, title_hi: 'डिलीवर हो गया', title_en: 'Delivered', desc_hi: 'आपके दरवाजे पर पहुंच गया', desc_en: 'Successfully handed over' }
  ];

  const getStepState = (stepKey, currentStatus) => {
    const orderIndex = STATUS_STEPS.findIndex(s => s.key === currentStatus);
    const stepIndex = STATUS_STEPS.findIndex(s => s.key === stepKey);

    if (orderIndex === -1) return 'pending';
    if (stepIndex < orderIndex) return 'completed';
    if (stepIndex === orderIndex) return 'active';
    return 'pending';
  };

  const supportMsg = order
    ? `नमस्ते, मुझे ऑर्डर #${order.orderId} के बारे में जानकारी चाहिए।`
    : `नमस्ते, मुझे मेरे ऑर्डर की स्थिति जाननी है।`;

  return (
    <div className="min-h-screen bg-surface-off py-6 sm:py-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-600 hover:text-brand-green transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{currentLang === 'hi' ? 'वापस बाज़ार जाएं' : 'Back to Store'}</span>
          </Link>

          <Link
            to="/orders"
            className="text-xs sm:text-sm font-bold text-brand-green hover:underline"
          >
            {currentLang === 'hi' ? 'मेरे सभी ऑर्डर' : 'My Past Orders'}
          </Link>
        </div>

        {/* Search Header Card */}
        <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-sm border border-stone-200/80 mb-6">
          <h1 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
            {currentLang === 'hi' ? 'ऑर्डर ट्रैक करें' : 'Track Your Order'}
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            {currentLang === 'hi'
              ? 'अपना ऑर्डर आईडी (उदा: TN-261128-1234) या 10-अंकीय मोबाइल नंबर दर्ज करें'
              : 'Enter your Order ID (e.g. TN-261128-1234) or 10-digit mobile number'}
          </p>

          <form onSubmit={handleSearchSubmit} className="mt-4 flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={currentLang === 'hi' ? 'ऑर्डर आईडी या फ़ोन नंबर दर्ज करें...' : 'Enter Order ID or Mobile Number...'}
                className="w-full pl-10 sm:pl-11 pr-4 py-3 bg-stone-50 border border-stone-200 focus:border-brand-green focus:bg-white rounded-2xl text-xs sm:text-sm font-semibold outline-none transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-brand-green hover:bg-brand-green-hover active:scale-95 text-white font-bold px-5 sm:px-7 py-3 rounded-2xl text-xs sm:text-sm transition-all shadow-sm flex items-center justify-center gap-1.5 flex-shrink-0"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{currentLang === 'hi' ? 'ट्रैक करें' : 'Track'}</span>
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick chips of recent orders */}
          {recentOrders.length > 0 && (
            <div className="mt-4 pt-3 border-t border-stone-100 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-stone-500 font-medium">
                {currentLang === 'hi' ? 'हालिया ऑर्डर:' : 'Recent orders:'}
              </span>
              {recentOrders.map((rec) => (
                <button
                  key={rec.orderId}
                  onClick={() => {
                    setInputVal(rec.orderId);
                    setSearchParams({ id: rec.orderId });
                    loadOrder(rec.orderId);
                  }}
                  className="bg-stone-100 hover:bg-amber-100 text-stone-800 font-mono font-bold text-[11px] px-2.5 py-1 rounded-lg border border-stone-200 transition-colors"
                >
                  #{rec.orderId}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-white rounded-3xl p-12 text-center border border-stone-200/80 shadow-sm">
            <div className="w-10 h-10 border-3 border-brand-green border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm font-bold text-stone-700">
              {currentLang === 'hi' ? 'ऑर्डर की जानकारी लोड हो रही है...' : 'Fetching live order details...'}
            </p>
          </div>
        )}

        {/* Not Found State */}
        {!loading && searched && !order && (
          <div className="bg-white rounded-3xl p-8 sm:p-10 text-center border border-stone-200 shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4 border border-amber-200">
              <AlertCircle className="w-7 h-7" />
            </div>
            <h3 className="text-base sm:text-lg font-black text-stone-900">
              {currentLang === 'hi' ? 'यह ऑर्डर नहीं मिला' : 'Order Not Found'}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 max-w-sm mx-auto mt-1 mb-6">
              {currentLang === 'hi'
                ? `आईडी "${inputVal}" के लिए कोई ऑर्डर नहीं मिला। कृपया नंबर जांचें या WhatsApp पर सहायता टीम से संपर्क करें।`
                : `We could not find any order matching "${inputVal}". Please double check or message our support team.`}
            </p>

            <a
              href={getWhatsAppUrl(supportMsg)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold px-5 py-3 rounded-2xl text-xs sm:text-sm shadow-sm transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white stroke-none" />
              <span>{currentLang === 'hi' ? 'WhatsApp पर पूछें' : 'Ask on WhatsApp'}</span>
            </a>
          </div>
        )}

        {/* Order Details View */}
        {!loading && order && (
          <div className="space-y-6">
            {/* Live Status Banner */}
            <div className="bg-gradient-to-br from-brand-yellow/30 via-amber-100 to-amber-200/40 rounded-3xl p-5 sm:p-6 border border-amber-200/80 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-amber-300/40">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded-md">
                    Order ID
                  </span>
                  <h2 className="text-lg sm:text-xl font-black text-stone-900 mt-1 font-mono">
                    #{order.orderId}
                  </h2>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold text-stone-600 uppercase tracking-wider block">
                    {currentLang === 'hi' ? 'ऑर्डर की तारीख' : 'Order Date'}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-stone-900">
                    {order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'Recently'}
                  </span>
                </div>
              </div>

              {/* Status Timeline */}
              <div className="pt-6">
                <p className="text-xs font-black uppercase tracking-wider text-stone-800 mb-6 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-brand-green" />
                  <span>{currentLang === 'hi' ? 'डिलीवरी स्थिति' : 'Delivery Status Timeline'}</span>
                </p>

                <div className="relative flex flex-col sm:flex-row justify-between gap-6 sm:gap-2">
                  {STATUS_STEPS.map((step, idx) => {
                    const state = getStepState(step.key, order.status);
                    const StepIcon = step.icon;

                    return (
                      <div
                        key={step.key}
                        className="flex sm:flex-col items-center gap-3 sm:gap-2 text-left sm:text-center flex-1 relative z-10"
                      >
                        <div
                          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center transition-all ${
                            state === 'completed'
                              ? 'bg-brand-green text-white shadow-sm ring-4 ring-emerald-100'
                              : state === 'active'
                              ? 'bg-brand-yellow text-stone-900 ring-4 ring-amber-200 shadow-md animate-pulse'
                              : 'bg-white text-stone-400 border border-stone-200'
                          }`}
                        >
                          <StepIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>

                        <div>
                          <p
                            className={`text-xs sm:text-sm font-bold ${
                              state === 'active'
                                ? 'text-amber-900 font-black'
                                : state === 'completed'
                                ? 'text-brand-green'
                                : 'text-stone-500'
                            }`}
                          >
                            {currentLang === 'hi' ? step.title_hi : step.title_en}
                          </p>
                          <p className="text-[10px] text-stone-500 mt-0.5 line-clamp-1">
                            {currentLang === 'hi' ? step.desc_hi : step.desc_en}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Order Items & Breakdown */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-stone-200/80">
              <h3 className="text-sm font-black text-stone-900 uppercase tracking-wider mb-4 pb-2 border-b border-stone-100">
                {currentLang === 'hi' ? 'सामान की सूची' : 'Items in this order'} ({order.items?.length || 0})
              </h3>

              <div className="divide-y divide-stone-100">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between text-xs sm:text-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center text-lg overflow-hidden flex-shrink-0">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <span>{item.emoji || '🛒'}</span>
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-stone-900">
                          {currentLang === 'hi' ? (item.name_hi || item.name) : (item.name_en || item.name)}
                        </p>
                        <p className="text-[11px] text-stone-500 font-semibold">
                          {item.unit || item.weight || '1 unit'} × {item.quantity}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-stone-900 font-mono">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bill Summary */}
              <div className="mt-4 pt-4 border-t border-stone-200 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between text-stone-600">
                  <span>{currentLang === 'hi' ? 'सामान का कुल मूल्य' : 'Item Subtotal'}</span>
                  <span className="font-semibold text-stone-900 font-mono">{formatPrice(order.itemTotal || 0)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>{currentLang === 'hi' ? 'डिलीवरी शुल्क' : 'Delivery Charge'}</span>
                  <span className="font-semibold text-brand-green">
                    {(order.deliveryFee || 0) === 0 ? 'FREE' : formatPrice(order.deliveryFee)}
                  </span>
                </div>
                {order.handlingFee > 0 && (
                  <div className="flex justify-between text-stone-600">
                    <span>{currentLang === 'hi' ? 'हैंडलिंग शुल्क' : 'Handling Fee'}</span>
                    <span className="font-semibold text-stone-900 font-mono">{formatPrice(order.handlingFee)}</span>
                  </div>
                )}
                {order.couponDiscount > 0 && (
                  <div className="flex justify-between text-brand-green font-semibold">
                    <span>{currentLang === 'hi' ? 'कूपन छूट' : 'Coupon Discount'}</span>
                    <span>-{formatPrice(order.couponDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm sm:text-base font-black text-stone-900 pt-2 border-t border-stone-200">
                  <span>{currentLang === 'hi' ? 'कुल राशि' : 'Grand Total'}</span>
                  <span className="text-brand-green font-mono">{formatPrice(order.grandTotal || 0)}</span>
                </div>
                <p className="text-[11px] text-stone-500 font-semibold pt-1">
                  💳 {currentLang === 'hi' ? 'भुगतान माध्यम: डिलीवरी पर नकद / UPI (COD)' : 'Payment: Cash on Delivery / UPI on Delivery'}
                </p>
              </div>
            </div>

            {/* Delivery Address Card */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-stone-200/80">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-brand-green" />
                </div>
                <div className="text-xs sm:text-sm">
                  <h4 className="font-black text-stone-900">
                    {currentLang === 'hi' ? 'डिलीवरी का पता' : 'Delivery Address'}
                  </h4>
                  <p className="font-semibold text-stone-800 mt-1">
                    {order.customerName || 'Customer'} • {order.customerPhone || ''}
                  </p>
                  <p className="text-stone-600 mt-0.5 leading-relaxed">
                    {order.fullAddress || order.address?.fullAddress || SITE_CONFIG.storeAddress.fullAddress}
                  </p>
                </div>
              </div>
            </div>

            {/* Need Help CTA Buttons */}
            <div className="bg-stone-900 text-white rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-black text-sm sm:text-base">
                  {currentLang === 'hi' ? 'ऑर्डर में कोई समस्या या बदलाव?' : 'Need help with this order?'}
                </h4>
                <p className="text-xs text-stone-400 mt-0.5">
                  {currentLang === 'hi'
                    ? `तारानागर स्टोर टीम तुरंत सहायता के लिए उपलब्ध है (${SITE_CONFIG.storeTimings.open} - ${SITE_CONFIG.storeTimings.close})`
                    : `Taranagar hub is live to assist you (${SITE_CONFIG.storeTimings.open} - ${SITE_CONFIG.storeTimings.close})`}
                </p>
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <a
                  href={getWhatsAppUrl(supportMsg)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 fill-white stroke-none" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={`tel:${SITE_CONFIG.supportPhone}`}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 bg-stone-800 hover:bg-stone-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-colors border border-stone-700"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Hub</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
