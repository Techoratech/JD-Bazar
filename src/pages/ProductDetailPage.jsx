import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ChevronRight,
  Star,
  Zap,
  Truck,
  Leaf,
  ShieldCheck,
  Plus,
  Minus,
  MessageCircle,
  ArrowLeft,
  Share2,
  Check
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { SITE_CONFIG, formatPrice, getWhatsAppUrl } from '../config/siteConfig';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage({
  cart = {},
  onAddToCart,
  onIncrement,
  onDecrement
}) {
  const { id, slug } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'hi';

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  // Find product by id (or match slug if id is in slug)
  const product = useMemo(() => {
    return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  }, [id]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedVariantIdx(0);
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-stone-900">Product not found</h2>
        <Link to="/" className="mt-4 inline-block bg-[#0C831F] text-white px-5 py-2 rounded-xl text-sm font-bold">
          Back to Store
        </Link>
      </div>
    );
  }

  const category = CATEGORIES.find((c) => c.id === product.category);
  const categoryName = currentLang === 'hi'
    ? (category?.name_hi || category?.name || category?.name_en || 'Grocery')
    : (category?.name_en || category?.name || category?.name_hi || 'Grocery');

  const displayName = currentLang === 'hi'
    ? (product.name_hi || product.name || product.name_en)
    : (product.name_en || product.name || product.name_hi);

  const variants = product.variants && product.variants.length > 0
    ? product.variants
    : [{ unit: product.weight || "1 unit", price: product.price || 0, mrp: product.mrp || product.price || 0 }];

  const currentVariant = variants[selectedVariantIdx] || variants[0];
  const price = currentVariant.price;
  const mrp = currentVariant.mrp || price;
  const discount = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  const savings = mrp > price ? mrp - price : 0;

  const cartKey = `${product.id}_${currentVariant.unit}`;
  const quantity = cart[cartKey]?.quantity || cart[product.id]?.quantity || 0;

  // Recommended products (similar category + top essentials)
  const recommendedProducts = useMemo(() => {
    const sameCategory = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);
    const otherTop = PRODUCTS.filter((p) => p.category !== product.category && p.id !== product.id);
    return [...sameCategory, ...otherTop].slice(0, 10);
  }, [product]);

  const handleAdd = () => {
    if (onAddToCart) {
      onAddToCart({
        ...product,
        cartKey,
        unit: currentVariant.unit,
        price: currentVariant.price,
        mrp: currentVariant.mrp
      });
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${displayName} on JD Bazar`,
        text: `Order ${displayName} (${currentVariant.unit} - ${formatPrice(price)}) on JD Bazar Taranagar:`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-3 sm:py-6 select-none">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        {/* Top Breadcrumb Navigation */}
        <div className="flex items-center justify-between gap-2 text-xs text-stone-500 font-semibold overflow-x-auto no-scrollbar py-1">
          <div className="flex items-center gap-1.5 flex-nowrap min-w-0">
            <Link to="/" className="hover:text-[#0C831F] transition-colors flex-shrink-0">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400 flex-shrink-0" />
            <Link to="/" className="hover:text-[#0C831F] transition-colors truncate">
              {categoryName}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400 flex-shrink-0" />
            <span className="text-stone-900 font-bold truncate max-w-[200px] sm:max-w-xs">
              {displayName}
            </span>
          </div>

          <button
            onClick={handleShare}
            className="flex items-center gap-1 text-xs font-bold text-stone-600 hover:text-[#0C831F] bg-white px-2.5 py-1 rounded-lg border border-stone-200 transition-colors flex-shrink-0"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-[#0C831F]" /> : <Share2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{copiedLink ? 'Copied' : 'Share'}</span>
          </button>
        </div>

        {/* Main Product Hero (Blinkit 2-Column Card) */}
        <div className="bg-white rounded-2xl md:rounded-3xl border border-stone-200/90 shadow-sm p-4 sm:p-7 md:p-9">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
            {/* Left Column: Big Product Image Showcase */}
            <div className="md:col-span-5 flex flex-col space-y-4">
              <div className="relative w-full aspect-square rounded-2xl bg-white border border-stone-200/80 p-6 flex items-center justify-center overflow-hidden group">
                <img
                  src={product.image}
                  alt={displayName}
                  className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-300"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                {discount > 0 && (
                  <span className="absolute top-3 left-3 bg-[#2563EB] text-white text-[11px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider shadow-2xs">
                    {discount}% OFF
                  </span>
                )}
                {product.tag && (
                  <span className="absolute bottom-3 left-3 bg-stone-900 text-brand-yellow text-[10px] sm:text-xs font-black px-2.5 py-1 rounded-lg shadow-sm">
                    {product.tag}
                  </span>
                )}
              </div>

              {/* Why shop from JD Bazar (Blinkit Trust Box under image) */}
              <div className="bg-[#F8F9FA] rounded-2xl p-4 border border-stone-200/70 space-y-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-stone-900">
                  Why shop from JD Bazar?
                </h4>
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-start gap-2.5">
                    <Truck className="w-4 h-4 text-[#0C831F] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-stone-900">Express Doorstep Delivery</p>
                      <p className="text-[11px] text-stone-500">Fast delivery confirmed directly via WhatsApp</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Leaf className="w-4 h-4 text-[#0C831F] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-stone-900">Best Mandi & Wholesale Rates</p>
                      <p className="text-[11px] text-stone-500">Direct mandi sourcing with zero middlemen markups</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#0C831F] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-stone-900">Doorstep Quality Check</p>
                      <p className="text-[11px] text-stone-500">Check items on delivery, 100% replacement guarantee</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Title, Variant Cards, Pricing, ADD Button, Details */}
            <div className="md:col-span-7 space-y-5">
              <div>
                <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">
                  {categoryName}
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-stone-900 leading-tight mt-1">
                  {displayName}
                </h1>
                <div className="flex items-center gap-2 mt-2">
                  {product.rating && (
                    <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-lg">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      <span className="text-xs font-black text-stone-800">{product.rating}</span>
                      <span className="text-[11px] text-stone-400 font-semibold">({product.reviews || 240} reviews)</span>
                    </div>
                  )}
                  <span className="text-xs font-bold text-[#0C831F] bg-emerald-50 px-2 py-0.5 rounded-md">
                    In Stock
                  </span>
                </div>
              </div>

              {/* Variant Picker (Blinkit Select Unit Cards) */}
              <div>
                <p className="text-xs font-black text-stone-700 uppercase tracking-wider mb-2">
                  Select Unit / Pack Size:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {variants.map((v, idx) => {
                    const isSelected = selectedVariantIdx === idx;
                    const vDiscount = v.mrp > v.price ? Math.round(((v.mrp - v.price) / v.mrp) * 100) : 0;
                    return (
                      <button
                        key={v.unit}
                        onClick={() => setSelectedVariantIdx(idx)}
                        className={`p-3 rounded-2xl border text-left transition-all ${
                          isSelected
                            ? 'border-[#0C831F] bg-[#F7FFF9] ring-2 ring-[#0C831F]/30 shadow-xs'
                            : 'border-stone-200 bg-white hover:border-stone-300'
                        }`}
                      >
                        <p className="text-xs sm:text-sm font-black text-stone-900 leading-tight">
                          {v.unit}
                        </p>
                        <div className="flex items-baseline gap-1 mt-1">
                          <span className="text-xs sm:text-sm font-black text-stone-900">{formatPrice(v.price)}</span>
                          {v.mrp > v.price && (
                            <span className="text-[10px] text-stone-400 line-through">{formatPrice(v.mrp)}</span>
                          )}
                        </div>
                        {vDiscount > 0 && (
                          <span className="inline-block mt-1 text-[9px] font-black text-[#0C831F] bg-emerald-100/70 px-1.5 py-0.5 rounded">
                            {vDiscount}% OFF
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price & Blinkit ADD Button Row */}
              <div className="bg-[#F8F9FA] p-4 sm:p-5 rounded-2xl border border-stone-200/80 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">
                    Price (Inclusive of all taxes)
                  </span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-2xl sm:text-3xl font-black text-stone-900 font-mono">
                      {formatPrice(price)}
                    </span>
                    {mrp > price && (
                      <span className="text-sm sm:text-base text-stone-400 line-through">
                        {formatPrice(mrp)}
                      </span>
                    )}
                    {savings > 0 && (
                      <span className="text-xs font-bold text-[#0C831F] bg-emerald-100/80 px-2 py-0.5 rounded-md">
                        Save {formatPrice(savings)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Blinkit Green ADD Button / Stepper */}
                <div>
                  {quantity === 0 ? (
                    <button
                      onClick={handleAdd}
                      className="bg-[#0C831F] hover:bg-[#0A6B19] text-white font-black text-xs sm:text-sm px-7 sm:px-8 py-3 rounded-xl shadow-xs transition-all active:scale-95 uppercase tracking-wider"
                    >
                      + ADD TO CART
                    </button>
                  ) : (
                    <div className="flex items-center bg-[#0C831F] text-white rounded-xl shadow-xs overflow-hidden">
                      <button
                        onClick={() => onDecrement(cartKey, product.id)}
                        className="p-2.5 sm:p-3 hover:bg-[#0A6B19] transition-colors"
                        aria-label="Decrease"
                      >
                        <Minus className="w-4 h-4 stroke-[3]" />
                      </button>
                      <span className="px-3 sm:px-4 text-xs sm:text-sm font-black min-w-[26px] text-center select-none">
                        {quantity}
                      </span>
                      <button
                        onClick={() => onIncrement(cartKey, product.id)}
                        className="p-2.5 sm:p-3 hover:bg-[#0A6B19] transition-colors"
                        aria-label="Increase"
                      >
                        <Plus className="w-4 h-4 stroke-[3]" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Product Information Sections */}
              <div className="space-y-3 border-t border-stone-200/80 pt-4">
                <h3 className="text-sm font-black uppercase tracking-wider text-stone-900">
                  Product Details
                </h3>
                <div className="space-y-2 text-xs text-stone-600 leading-relaxed">
                  <p>
                    Hygienically sourced and inspected for peak freshness. Carefully sealed in food-grade packaging to preserve authentic flavor and nutrition.
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/60">
                      <span className="font-semibold text-stone-500 block text-[10px]">Net Quantity</span>
                      <span className="font-bold text-stone-900">{currentVariant.unit}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/60">
                      <span className="font-semibold text-stone-500 block text-[10px]">Country of Origin</span>
                      <span className="font-bold text-stone-900">India</span>
                    </div>
                  </div>
                </div>

                {/* Direct WhatsApp Ask Button */}
                <div className="pt-2">
                  <a
                    href={getWhatsAppUrl(`Namaste! I want to inquire about "${displayName}" (${currentVariant.unit}) on JD Bazar.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#0C831F] hover:underline bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-200/70"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Have questions or bulk requirement? Ask on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar / Recommended Products Rail (Blinkit Style) */}
        <div className="bg-white rounded-2xl md:rounded-3xl border border-stone-200/90 shadow-sm p-4 sm:p-6 md:p-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg sm:text-xl font-black text-stone-900 tracking-tight">
                Similar Products
              </h3>
              <p className="text-xs font-semibold text-stone-500 mt-0.5">
                Customers also viewed these essentials
              </p>
            </div>
          </div>

          {/* Horizontal scroll of recommended product cards */}
          <div className="flex items-stretch gap-3 overflow-x-auto no-scrollbar pb-2 -mx-2 px-2 sm:mx-0 sm:px-0">
            {recommendedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                cart={cart}
                onAdd={onAddToCart}
                onIncrement={onIncrement}
                onDecrement={onDecrement}
                onQuickView={() => navigate(`/product/${p.id}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}