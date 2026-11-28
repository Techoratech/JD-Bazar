import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  ArrowLeft,
  ChevronRight,
  Clock,
  Package,
  Bike,
  CheckCircle2,
  RefreshCw,
  Search,
  ExternalLink
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getCustomerOrders } from '../services/orderService';
import { formatPrice } from '../config/siteConfig';

export default function MyOrdersPage({ onReorder }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'hi';
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const list = getCustomerOrders();
    setOrders(list);
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return {
          bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          dot: 'bg-emerald-500',
          label: currentLang === 'hi' ? 'डिलीवर हुआ' : 'Delivered'
        };
      case 'Dispatched':
        return {
          bg: 'bg-blue-50 text-blue-800 border-blue-200',
          dot: 'bg-blue-500 animate-pulse',
          label: currentLang === 'hi' ? 'डिलीवरी के लिए निकला' : 'Dispatched'
        };
      case 'Packed':
        return {
          bg: 'bg-amber-50 text-amber-800 border-amber-200',
          dot: 'bg-amber-500',
          label: currentLang === 'hi' ? 'सामान पैक हुआ' : 'Packed'
        };
      case 'Cancelled':
        return {
          bg: 'bg-red-50 text-red-800 border-red-200',
          dot: 'bg-red-500',
          label: currentLang === 'hi' ? 'रद्द' : 'Cancelled'
        };
      default:
        return {
          bg: 'bg-stone-100 text-stone-800 border-stone-200',
          dot: 'bg-stone-500',
          label: currentLang === 'hi' ? 'ऑर्डर प्राप्त हुआ' : 'Confirmed'
        };
    }
  };

  const filteredOrders = orders.filter((o) => {
    if (filter === 'all') return true;
    if (filter === 'active') return ['Confirmed', 'Packed', 'Dispatched'].includes(o.status);
    if (filter === 'delivered') return o.status === 'Delivered';
    return true;
  });

  return (
    <div className="min-h-screen bg-surface-off py-6 sm:py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb / Top Bar */}
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-600 hover:text-brand-green transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{currentLang === 'hi' ? 'वापस बाज़ार जाएं' : 'Back to Store'}</span>
          </Link>

          <Link
            to="/track"
            className="text-xs sm:text-sm font-bold text-brand-green hover:underline flex items-center gap-1"
          >
            <span>{currentLang === 'hi' ? 'सीधे ऑर्डर ID से खोजें' : 'Search by ID'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Title & Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
              {currentLang === 'hi' ? 'मेरे ऑर्डर' : 'My Orders'}
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
              {currentLang === 'hi'
                ? `आपके द्वारा JD Bazar पर किए गए सभी हालिया ऑर्डर (${orders.length})`
                : `All your grocery orders on JD Bazar (${orders.length})`}
            </p>
          </div>

          {/* Filter Pills */}
          {orders.length > 0 && (
            <div className="flex items-center gap-1.5 bg-white p-1 rounded-2xl border border-stone-200 self-start sm:self-auto shadow-2xs">
              {[
                { id: 'all', label_hi: 'सभी', label_en: 'All' },
                { id: 'active', label_hi: 'सक्रिय', label_en: 'Active' },
                { id: 'delivered', label_hi: 'डिलीवर हुए', label_en: 'Delivered' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    filter === tab.id
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                  }`}
                >
                  {currentLang === 'hi' ? tab.label_hi : tab.label_en}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Empty State */}
        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 sm:p-14 text-center border border-stone-200/80 shadow-sm">
            <div className="w-16 h-16 rounded-3xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4 border border-brand-yellow">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-base sm:text-lg font-black text-stone-900">
              {currentLang === 'hi' ? 'अभी तक कोई ऑर्डर नहीं है' : 'No Orders Yet'}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 max-w-sm mx-auto mt-1 mb-6">
              {currentLang === 'hi'
                ? 'आपने अभी तक कोई सामान नहीं मंगाया है। 10 मिनट में ताज़ा सामान अपने घर मंगवाएं!'
                : 'You have not placed any orders yet. Fresh groceries delivered in minutes to your door!'}
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white font-bold px-6 py-3 rounded-2xl text-xs sm:text-sm shadow-sm transition-all active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{currentLang === 'hi' ? 'खरीदारी शुरू करें' : 'Start Shopping'}</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((ord) => {
              const badge = getStatusBadge(ord.status);
              const itemsList = ord.items || [];
              const dateStr = ord.createdAt
                ? new Date(ord.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })
                : 'Recently';

              return (
                <div
                  key={ord.orderId}
                  className="bg-white rounded-3xl p-4 sm:p-6 border border-stone-200/90 hover:border-stone-300 shadow-2xs hover:shadow-card transition-all"
                >
                  {/* Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-100">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono font-bold text-sm sm:text-base text-stone-900">
                        #{ord.orderId}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badge.bg}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                        <span>{badge.label}</span>
                      </span>
                    </div>

                    <span className="text-xs text-stone-500 font-medium">
                      {dateStr}
                    </span>
                  </div>

                  {/* Items Preview */}
                  <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-xs sm:text-sm font-bold text-stone-800">
                        {itemsList.map((i) => `${currentLang === 'hi' ? (i.name_hi || i.name) : (i.name_en || i.name)} (${i.unit || i.weight || '1 unit'} × ${i.quantity})`).join(', ')}
                      </p>
                      <p className="text-[11px] text-stone-500">
                        {itemsList.length} {itemsList.length === 1 ? 'item' : 'items'} • Delivering to: {ord.fullAddress || ord.address?.name || 'Taranagar'}
                      </p>
                    </div>

                    <div className="text-left sm:text-right flex-shrink-0">
                      <p className="text-xs text-stone-500 font-semibold">{currentLang === 'hi' ? 'कुल राशि' : 'Total'}</p>
                      <p className="text-base sm:text-lg font-black text-brand-green font-mono">
                        {formatPrice(ord.grandTotal || 0)}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2">
                    <button
                      onClick={() => navigate(`/track?id=${ord.orderId}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-800 hover:text-brand-green transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{currentLang === 'hi' ? 'लाइव स्थिति देखें' : 'View Live Timeline'}</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {onReorder && (
                        <button
                          onClick={() => onReorder(ord)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 hover:border-brand-green text-stone-700 hover:text-brand-green text-xs font-bold transition-all"
                        >
                          <RefreshCw className="w-3 h-3" />
                          <span>{currentLang === 'hi' ? 'पुनः ऑर्डर करें' : 'Reorder'}</span>
                        </button>
                      )}

                      <button
                        onClick={() => navigate(`/track?id=${ord.orderId}`)}
                        className="bg-brand-green hover:bg-brand-green-hover text-white text-xs font-bold px-4 py-1.5 rounded-xl transition-all shadow-xs"
                      >
                        {currentLang === 'hi' ? 'ट्रैक करें' : 'Track Order'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
