import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { Mail, Phone, MapPin, Instagram, Twitter, Facebook, Linkedin, ShieldCheck, Heart, ExternalLink } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Footer({ onSelectCategory }) {
  return (
    <>
    {/* Phones: minimal app-style sign-off */}
    <div className="md:hidden bg-surface-off px-4 pt-8 pb-6 border-t border-stone-100">
      <p className="text-[28px] leading-[1.05] font-black tracking-tight text-stone-300">
        Aapka apna bazar,<br />ab minutes mein
        <Heart className="inline-block w-6 h-6 ml-1.5 -mt-1 text-red-400 fill-current" />
      </p>
      <p className="mt-3 text-[11px] font-semibold text-stone-500">
        JD Bazar Taranagar · jdbazar.in · {SITE_CONFIG.whatsappDisplayNumber}
      </p>

      {/* Quick Mobile Links */}
      <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-stone-600">
        <Link to="/track" className="hover:text-brand-green">Track Order</Link>
        <span>•</span>
        <Link to="/orders" className="hover:text-brand-green">My Orders</Link>
        <span>•</span>
        <Link to="/contact" className="hover:text-brand-green">Contact Us</Link>
        <span>•</span>
        <Link to="/return-policy" className="hover:text-brand-green">Returns</Link>
        <span>•</span>
        <Link to="/admin" className="text-stone-400 hover:text-stone-700">Admin</Link>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px] font-bold text-stone-500">
        {['UPI', 'Cash on Delivery', 'PhonePe', 'GPay', 'Paytm'].map((m) => (
          <span key={m} className="bg-white border border-stone-200 px-1.5 py-0.5 rounded">{m}</span>
        ))}
      </div>
    </div>

    {/* Desktop & Tablet Footer */}
    <footer className="hidden md:block bg-surface-off border-t border-stone-200/80 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 pb-12 border-b border-stone-200">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="large" showTagline={true} />
            <p className="text-xs sm:text-sm text-content-secondary leading-relaxed max-w-sm pt-2">
              JD Bazar (<strong className="text-content-primary">jdbazar.in</strong>) is Taranagar's own quick-commerce grocery delivery network. Fresh farm produce, dairy, bakery, daily staples and snacks delivered right to your doorstep in minutes.
            </p>

            <div className="space-y-2 text-xs text-content-secondary pt-1">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.storeAddress.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-green flex-shrink-0" />
                <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="hover:text-brand-green transition-colors font-medium">
                  {SITE_CONFIG.supportEmail}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-green flex-shrink-0" />
                <a href={`tel:${SITE_CONFIG.supportPhone}`} className="hover:text-brand-green transition-colors font-medium">
                  {SITE_CONFIG.supportPhoneDisplay} ({SITE_CONFIG.storeTimings.open} - {SITE_CONFIG.storeTimings.close})
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white border border-stone-200 hover:border-brand-green hover:text-brand-green text-stone-600 flex items-center justify-center transition-all shadow-xs"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white border border-stone-200 hover:border-brand-green hover:text-brand-green text-stone-600 flex items-center justify-center transition-all shadow-xs"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Categories Columns */}
          <div className="space-y-3">
            <h4 className="text-sm font-black text-content-primary uppercase tracking-wider">
              Top Categories
            </h4>
            <ul className="space-y-2 text-xs text-content-secondary">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory && onSelectCategory(cat.id)}
                    className="hover:text-brand-green transition-colors text-left"
                  >
                    {cat.name_hi || cat.name || cat.name_en}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Customer Care */}
          <div className="space-y-3">
            <h4 className="text-sm font-black text-content-primary uppercase tracking-wider">
              Customer Care
            </h4>
            <ul className="space-y-2 text-xs text-content-secondary">
              <li>
                <Link to="/track" className="hover:text-brand-green transition-colors font-bold text-stone-900">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-brand-green transition-colors">
                  My Past Orders
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-green transition-colors">
                  Contact & Store Location
                </Link>
              </li>
              <li>
                <Link to="/return-policy" className="hover:text-brand-green transition-colors">
                  Return Policy
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="hover:text-brand-green transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="hover:text-brand-green transition-colors">
                  Delivery & Shipping Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="space-y-3">
            <h4 className="text-sm font-black text-content-primary uppercase tracking-wider">
              JD Bazar Hub
            </h4>
            <ul className="space-y-2 text-xs text-content-secondary">
              <li><Link to="/terms" className="hover:text-brand-green transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/contact" className="hover:text-brand-green transition-colors">Partner With Us</Link></li>
              <li><Link to="/shipping-policy" className="hover:text-brand-green transition-colors">Serviceable Pincodes (331304)</Link></li>
              <li><Link to="/admin" className="text-stone-400 hover:text-stone-800 transition-colors">Store Manager Admin</Link></li>
            </ul>
          </div>
        </div>

        {/* Payment Methods & Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-content-secondary">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span>Accepted Payment:</span>
            <div className="flex flex-wrap items-center justify-center gap-2 font-mono font-bold text-stone-700">
              <span className="bg-white border border-stone-200 px-2 py-0.5 rounded text-[10px]">Cash on Delivery</span>
              <span className="bg-white border border-stone-200 px-2 py-0.5 rounded text-[10px]">UPI on Delivery</span>
              <span className="bg-white border border-stone-200 px-2 py-0.5 rounded text-[10px]">PhonePe</span>
              <span className="bg-white border border-stone-200 px-2 py-0.5 rounded text-[10px]">Google Pay</span>
              <span className="bg-white border border-stone-200 px-2 py-0.5 rounded text-[10px]">Paytm</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1 text-center">
            <span>© 2026 JD Bazar (<a href="https://jdbazar.in" className="text-brand-green font-semibold hover:underline">jdbazar.in</a>) • Taranagar, Churu, Rajasthan.</span>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
