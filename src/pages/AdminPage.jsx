import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Lock,
  Unlock,
  ShieldCheck,
  Search,
  Package,
  Bike,
  CheckCircle2,
  Clock,
  Phone,
  MessageCircle,
  RefreshCw,
  ExternalLink,
  ChevronDown,
  AlertCircle,
  ArrowLeft,
  DollarSign
} from 'lucide-react';
import { SITE_CONFIG, formatPrice, getWhatsAppUrl } from '../config/siteConfig';
import { listAllOrders, updateOrderStatus } from '../services/orderService';

export default function AdminPage() {
  const [pinInput, setPinInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem('jd_admin_auth') === 'true';
    } catch {
      return false;
    }
  });
  const [pinError, setPinError] = useState('');

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await listAllOrders();
      setOrders(data);
    } catch (err) {
      console.error("Failed to load admin orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchOrders();
    }
  }, [isAuthenticated]);

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pinInput.trim() === SITE_CONFIG.adminPin) {
      setIsAuthenticated(true);
      setPinError('');
      try {
        sessionStorage.setItem('jd_admin_auth', 'true');
      } catch (e) {}
    } else {
      setPinError(`Incorrect PIN. (Default PIN: ${SITE_CONFIG.adminPin})`);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem('jd_admin_auth');
    } catch (e) {}
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      setActionSuccess(`Order #${orderId} marked as ${newStatus}`);
      setTimeout(() => setActionSuccess(''), 3000);
      fetchOrders();
    } catch (err) {
      console.error("Error updating order status:", err);
    }
  };

  const sendWhatsAppUpdate = (order, newStatus) => {
    const phone = order.customerPhone || order.address?.phone || SITE_CONFIG.whatsappNumber;
    const cleanPhone = String(phone).replace(/\D/g, '');
    const phoneWithCode = cleanPhone.startsWith('91') ? cleanPhone : `91${cleanPhone}`;

    const text = `Namaste ${order.customerName || 'Customer'}! 🛍️\n\nAapka JD Bazar Order #${order.orderId} ab *${newStatus}* hai.\n\n📍 Delivery: ${order.fullAddress || 'Taranagar'}\n💰 Total: ${formatPrice(order.grandTotal || 0)} (COD)\n\nLive tracking yahan dekhein:\n${SITE_CONFIG.siteUrl}/track?id=${order.orderId}\n\nDhanyawad,\nJD Bazar Taranagar (331304)`;

    const url = getWhatsAppUrl(text, phoneWithCode);
    window.open(url, '_blank');
  };

  // Metrics
  const totalOrders = orders.length;
  const activeOrders = orders.filter(o => ['Confirmed', 'Packed', 'Dispatched'].includes(o.status)).length;
  const deliveredOrders = orders.filter(o => o.status === 'Delivered').length;
  const totalRevenue = orders.reduce((sum, o) => sum + (o.grandTotal || 0), 0);

  // Filtered orders
  const filteredOrders = orders.filter((o) => {
    if (filter !== 'all' && o.status !== filter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchId = o.orderId?.toLowerCase().includes(q);
      const matchName = o.customerName?.toLowerCase().includes(q);
      const matchPhone = o.customerPhone?.includes(q) || o.address?.phone?.includes(q);
      return matchId || matchName || matchPhone;
    }
    return true;
  });

  // Login view
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-surface-off flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-card border border-stone-200">
          <div className="w-14 h-14 rounded-2xl bg-brand-yellow/30 text-amber-900 border border-brand-yellow flex items-center justify-center mx-auto mb-4">
            <Lock className="w-7 h-7" />
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-stone-900 text-center tracking-tight">
            JD Bazar Store Admin
          </h2>
          <p className="text-xs text-stone-500 text-center mt-1">
            Taranagar Hub (331304) Order Management Portal
          </p>

          <form onSubmit={handlePinSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                Admin Access PIN
              </label>
              <input
                type="password"
                maxLength={6}
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError('');
                }}
                placeholder="Enter 4-digit PIN..."
                className="w-full text-center text-xl tracking-widest py-3 px-4 bg-stone-50 border border-stone-200 rounded-2xl font-mono font-bold focus:border-brand-green focus:bg-white outline-none"
                autoFocus
              />
              {pinError && (
                <p className="text-xs text-red-600 font-semibold mt-1.5 text-center">
                  {pinError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-brand-green hover:bg-brand-green-hover text-white font-bold py-3.5 rounded-2xl text-sm transition-all shadow-sm active:scale-95"
            >
              Unlock Dashboard
            </button>

            <div className="text-center pt-2">
              <Link to="/" className="text-xs font-bold text-stone-500 hover:text-stone-900">
                ← Back to JD Bazar Store
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard view
  return (
    <div className="min-h-screen bg-surface-off py-6 sm:py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="w-9 h-9 rounded-xl bg-white border border-stone-200 hover:border-stone-400 flex items-center justify-center text-stone-600 transition-colors shadow-2xs"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
                  Taranagar Hub Admin
                </h1>
                <span className="text-[10px] font-black uppercase tracking-wider bg-brand-green text-white px-2 py-0.5 rounded-md">
                  Live
                </span>
              </div>
              <p className="text-xs text-stone-500">
                Pincode: 331304 • WhatsApp: {SITE_CONFIG.whatsappDisplayNumber}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchOrders}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-stone-200 hover:border-stone-400 rounded-xl text-xs font-bold text-stone-700 transition-all shadow-2xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>

            <button
              onClick={handleLogout}
              className="px-3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-bold transition-all"
            >
              Exit
            </button>
          </div>
        </div>

        {/* Action toast */}
        {actionSuccess && (
          <div className="mb-4 bg-brand-green text-white px-4 py-2.5 rounded-2xl text-xs font-bold shadow-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{actionSuccess}</span>
          </div>
        )}

        {/* Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs">
            <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Total Orders</p>
            <p className="text-2xl font-black text-stone-900 mt-1">{totalOrders}</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs">
            <p className="text-[11px] font-bold text-amber-700 uppercase tracking-wider">Active Deliveries</p>
            <p className="text-2xl font-black text-amber-600 mt-1">{activeOrders}</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs">
            <p className="text-[11px] font-bold text-brand-green uppercase tracking-wider">Delivered</p>
            <p className="text-2xl font-black text-brand-green mt-1">{deliveredOrders}</p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs">
            <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Total Gross</p>
            <p className="text-2xl font-black text-stone-900 mt-1 font-mono">{formatPrice(totalRevenue)}</p>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-stone-200 shadow-2xs mb-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Status Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
            {['all', 'Confirmed', 'Packed', 'Dispatched', 'Delivered'].map((st) => (
              <button
                key={st}
                onClick={() => setFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  filter === st
                    ? 'bg-stone-900 text-white shadow-2xs'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                }`}
              >
                {st === 'all' ? 'All Orders' : st}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by ID, name, phone..."
              className="w-full pl-9 pr-3 py-1.5 bg-stone-50 border border-stone-200 focus:bg-white rounded-xl text-xs font-semibold outline-none"
            />
          </div>
        </div>

        {/* Orders Table / List */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-stone-200">
            <p className="text-sm font-bold text-stone-600">No orders match your filter criteria.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const items = order.items || [];
              const dateStr = order.createdAt
                ? new Date(order.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  })
                : 'Just now';

              return (
                <div
                  key={order.orderId}
                  className="bg-white rounded-3xl p-5 border border-stone-200 hover:border-stone-300 shadow-2xs transition-all"
                >
                  {/* Top info */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-100">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-black text-sm sm:text-base text-stone-900">
                        #{order.orderId}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          order.status === 'Delivered'
                            ? 'bg-emerald-100 text-emerald-800'
                            : order.status === 'Dispatched'
                            ? 'bg-blue-100 text-blue-800'
                            : order.status === 'Packed'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-stone-100 text-stone-800'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <span className="text-xs text-stone-500 font-medium">{dateStr}</span>
                  </div>

                  {/* Customer & Items Details */}
                  <div className="py-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    {/* Customer Info */}
                    <div className="space-y-1">
                      <p className="font-black text-stone-900 text-sm">
                        {order.customerName || 'Customer'}
                      </p>
                      <p className="text-stone-600 font-semibold flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-stone-400" />
                        <a href={`tel:${order.customerPhone}`} className="hover:underline">
                          {order.customerPhone || 'Not provided'}
                        </a>
                      </p>
                      <p className="text-stone-500 leading-relaxed mt-1">
                        📍 {order.fullAddress || order.address?.fullAddress || 'Taranagar'}
                      </p>
                      {order.note && (
                        <p className="text-amber-800 bg-amber-50 p-2 rounded-lg mt-1 font-medium">
                          Note: "{order.note}"
                        </p>
                      )}
                    </div>

                    {/* Order items */}
                    <div className="md:col-span-2 space-y-2">
                      <div className="max-h-24 overflow-y-auto space-y-1 divide-y divide-stone-50 pr-2">
                        {items.map((it, idx) => (
                          <div key={idx} className="flex justify-between items-center py-1">
                            <span className="text-stone-800 font-semibold">
                              {it.name_hi || it.name} ({it.unit || it.weight || '1u'}) × {it.quantity}
                            </span>
                            <span className="font-mono font-bold text-stone-900">
                              {formatPrice(it.price * it.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-stone-100 flex justify-between items-center text-sm">
                        <span className="font-bold text-stone-600">Grand Total (COD):</span>
                        <span className="text-base font-black text-brand-green font-mono">
                          {formatPrice(order.grandTotal || 0)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                    {/* Advance Status Buttons */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-bold text-stone-500 mr-1">Update Status:</span>

                      {['Confirmed', 'Packed', 'Dispatched', 'Delivered'].map((targetStatus) => {
                        const isActive = order.status === targetStatus;
                        return (
                          <button
                            key={targetStatus}
                            onClick={() => handleStatusChange(order.orderId, targetStatus)}
                            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                              isActive
                                ? 'bg-stone-900 text-white shadow-xs'
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                            }`}
                          >
                            {targetStatus}
                          </button>
                        );
                      })}
                    </div>

                    {/* WhatsApp Customer Update Button */}
                    <button
                      onClick={() => sendWhatsAppUpdate(order, order.status)}
                      className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold px-3.5 py-1.5 rounded-xl shadow-xs transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-white stroke-none" />
                      <span>Notify Customer on WhatsApp</span>
                    </button>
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
