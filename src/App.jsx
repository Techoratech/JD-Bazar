import React, { useState, useEffect, useMemo } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import DeliveryStrip from './components/DeliveryStrip';
import CategoryGrid from './components/CategoryGrid';
import PromoCarousel from './components/PromoCarousel';
import ProductSection from './components/ProductSection';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import HowItWorks from './components/HowItWorks';
import StatsCounter from './components/StatsCounter';
import AppDownloadAndTestimonials from './components/AppDownloadAndTestimonials';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';
import LocationModal from './components/LocationModal';
import OrderSuccessModal from './components/OrderSuccessModal';
import Toast from './components/Toast';
import ScrollProgress from './components/ScrollProgress';
import MobileBottomNav from './components/MobileBottomNav';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import useIsMobile from './hooks/useIsMobile';
import { PRODUCTS } from './data/products';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { SITE_CONFIG, formatPrice } from './config/siteConfig';

// Page Views
import TrackOrderPage from './pages/TrackOrderPage';
import MyOrdersPage from './pages/MyOrdersPage';
import AdminPage from './pages/AdminPage';
import ContactPage from './pages/ContactPage';
import PolicyPage from './pages/PolicyPage';
import ProductDetailPage from './pages/ProductDetailPage';

export default function App() {
  const routerLocation = useLocation();
  const navigate = useNavigate();

  const [showSplash, setShowSplash] = useState(() => {
    // Show splash only on root path on first entry
    return window.location.pathname === '/' || window.location.pathname === '';
  });
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderSuccessOpen, setIsOrderSuccessOpen] = useState(false);
  const [lastOrderData, setLastOrderData] = useState(null);
  const [toast, setToast] = useState(null);

  // Quick View PDP State
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // User state persisted to localStorage
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('jd_bazar_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Location state: Taranagar 331304 by default
  const [location, setLocation] = useState(() => {
    try {
      const saved = localStorage.getItem('jd_bazar_location');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Clean out legacy Connaught Place if present in localStorage
        if (parsed.name && parsed.name.includes("Connaught")) {
          return {
            name: SITE_CONFIG.defaultLocation.display,
            sub: `${SITE_CONFIG.defaultLocation.locality}, ${SITE_CONFIG.defaultLocation.pincode}`,
            time: "Express",
            city: SITE_CONFIG.defaultLocation.city,
            pincode: SITE_CONFIG.defaultLocation.pincode
          };
        }
        return parsed;
      }
      return {
        name: SITE_CONFIG.defaultLocation.display,
        sub: `${SITE_CONFIG.defaultLocation.locality}, ${SITE_CONFIG.defaultLocation.pincode}`,
        time: "Express",
        city: SITE_CONFIG.defaultLocation.city,
        pincode: SITE_CONFIG.defaultLocation.pincode
      };
    } catch {
      return {
        name: SITE_CONFIG.defaultLocation.display,
        sub: `${SITE_CONFIG.defaultLocation.locality}, ${SITE_CONFIG.defaultLocation.pincode}`,
        time: "Express",
        city: SITE_CONFIG.defaultLocation.city,
        pincode: SITE_CONFIG.defaultLocation.pincode
      };
    }
  });

  // Cart state persisted to localStorage (defensively sanitized)
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('jd_bazar_cart');
      if (!saved) return {};
      const parsed = JSON.parse(saved);
      const cleanCart = {};
      Object.entries(parsed).forEach(([key, item]) => {
        if (!item) return;
        const defaultVar = item.variants && item.variants.length > 0 ? item.variants[0] : {};
        const price = Number(item.price ?? defaultVar.price ?? 0);
        const mrp = Number(item.mrp ?? defaultVar.mrp ?? price);
        const qty = Number(item.quantity) || 0;
        if (qty > 0 && price > 0) {
          cleanCart[key] = {
            ...item,
            id: key,
            productId: item.productId || item.id,
            unit: item.unit || defaultVar.unit || "1 unit",
            price,
            mrp,
            quantity: qty,
          };
        }
      });
      return cleanCart;
    } catch {
      return {};
    }
  });

  // Applied Coupon code
  const [appliedCoupon, setAppliedCoupon] = useState('JDFIRST');

  // Filter or Category selection state
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  // Mobile app bottom-tab state
  const [activeTab, setActiveTab] = useState('home');
  const isMobile = useIsMobile();

  // Sync state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('jd_bazar_cart', JSON.stringify(cart));
    } catch (e) {}
  }, [cart]);

  useEffect(() => {
    if (user) {
      try {
        localStorage.setItem('jd_bazar_user', JSON.stringify(user));
      } catch (e) {}
    }
  }, [user]);

  useEffect(() => {
    if (location) {
      try {
        localStorage.setItem('jd_bazar_location', JSON.stringify(location));
      } catch (e) {}
    }
  }, [location]);

  // Scroll to top on route navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [routerLocation.pathname]);

  // Toast trigger helper
  const showToast = (title, message, type = 'general') => {
    const id = Date.now();
    setToast({ id, title, message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3000);
  };

  // Cart calculations with guaranteed numbers
  const cartItems = Object.values(cart).filter(item => (Number(item?.quantity) || 0) > 0);
  const cartCount = cartItems.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  const cartTotal = cartItems.reduce((sum, item) => {
    const p = Number(item.price ?? item.variants?.[0]?.price ?? 0);
    const q = Number(item.quantity) || 0;
    return sum + p * q;
  }, 0);

  // Cart handlers
  const handleAddToCart = (product) => {
    const defaultVariant = product.variants && product.variants.length > 0 ? product.variants[0] : {};
    const unit = product.unit || defaultVariant.unit || product.weight || "1 unit";
    const price = Number(product.price ?? defaultVariant.price ?? 0);
    const mrp = Number(product.mrp ?? defaultVariant.mrp ?? price);
    const key = product.cartKey || (unit ? `${product.id}_${unit}` : product.id);

    setCart((prev) => {
      const existing = prev[key];
      const prevQty = Number(existing?.quantity) || 0;
      return {
        ...prev,
        [key]: {
          ...product,
          id: key,
          productId: product.productId || product.id,
          unit,
          price,
          mrp,
          quantity: prevQty + 1,
        },
      };
    });

    if (!isMobile) {
      showToast(
        `Added to Cart!`,
        `${product.name_hi || product.name || product.name_en} (${formatPrice(price)})`,
        'cart'
      );
    }
  };

  const handleIncrement = (key) => {
    setCart((prev) => {
      const current = prev[key];
      if (!current) return prev;
      return {
        ...prev,
        [key]: {
          ...current,
          quantity: current.quantity + 1,
        },
      };
    });
  };

  const handleDecrement = (key) => {
    setCart((prev) => {
      const current = prev[key];
      if (!current) return prev;
      if (current.quantity <= 1) {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      }
      return {
        ...prev,
        [key]: {
          ...current,
          quantity: current.quantity - 1,
        },
      };
    });
  };

  const handleRemove = (key) => {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  const handleOrderSuccess = (order) => {
    setIsCartOpen(false);
    setLastOrderData(order);
    setIsOrderSuccessOpen(true);
  };

  const handleReorder = (pastOrder) => {
    if (!pastOrder?.items) return;
    const newCart = { ...cart };
    pastOrder.items.forEach((item) => {
      const key = item.cartKey || (item.unit ? `${item.id}_${item.unit}` : item.id);
      newCart[key] = {
        ...item,
        id: key,
        quantity: (newCart[key]?.quantity || 0) + (item.quantity || 1),
      };
    });
    setCart(newCart);
    setIsCartOpen(true);
    showToast("Items added to cart!", `Reordered #${pastOrder.orderId}`, 'cart');
  };

  const handleOpenQuickView = (product) => {
    navigate(`/product/${product.id}`);
  };

  // Scroll to element helper
  const scrollToElement = (element) => {
    const header = document.querySelector('header');
    const isPhone = window.matchMedia && window.matchMedia('(max-width: 767px)').matches;
    const headerHeight = header ? header.offsetHeight - (isPhone && window.scrollY <= 40 ? 64 : 0) : 120;
    const top = element.getBoundingClientRect().top + window.scrollY - headerHeight - 8;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  // Category select scroll
  const handleSelectCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    if (routerLocation.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        executeCategoryScroll(categoryId);
      }, 100);
      return;
    }
    executeCategoryScroll(categoryId);
  };

  const executeCategoryScroll = (categoryId) => {
    if (!categoryId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const SECTION_FOR = {
      'sweets-chocolates': 'snacks-munchies',
      'cold-drinks': 'instant-food',
      'tea-coffee': 'instant-food',
      'personal-care': 'cleaning',
      'baby-care': 'cleaning',
    };
    const element =
      document.getElementById(`section-${categoryId}`) ||
      document.getElementById(`section-${SECTION_FOR[categoryId]}`) ||
      document.getElementById('all-products');
    if (element) scrollToElement(element);
  };

  // Mobile bottom nav tab switch
  const handleTabChange = (tab) => {
    if (tab === 'cart') return setIsCartOpen(true);
    if (tab === 'track') {
      navigate('/track');
      return;
    }
    setActiveTab(tab);
    if (tab === 'home') {
      if (routerLocation.pathname !== '/') navigate('/');
      setSelectedCategory(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'categories') {
      if (routerLocation.pathname !== '/') navigate('/');
      const el = document.getElementById('categories');
      if (el) scrollToElement(el);
    } else if (tab === 'search') {
      if (routerLocation.pathname !== '/') navigate('/');
      document.getElementById('mobile-search-input')?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Select product from search dropdown -> OPENS PRODUCT DETAIL MODAL (like Blinkit, does NOT auto-open cart)
  const handleSelectProduct = (product) => {
    handleOpenQuickView(product);
  };

  // Filter products helper
  const filterList = (items) => {
    if (activeFilter === 'fast') {
      return items.filter(p => p.deliveryTime?.includes('7') || p.deliveryTime?.includes('8') || p.deliveryTime?.includes('10'));
    }
    if (activeFilter === 'discount') {
      return items.filter(p => p.discount && (p.discount.includes('1') || p.discount.includes('2') || p.discount.includes('3') || p.discount.includes('4')));
    }
    if (activeFilter === 'bestseller') {
      return items.filter(p => p.tag?.toLowerCase().includes('seller') || p.tag?.toLowerCase().includes('popular') || p.rating >= 4.8);
    }
    if (activeFilter === 'fresh') {
      return items.filter(p => p.category === 'fruits-veg' || p.category === 'dairy-bread');
    }
    return items;
  };

  // Group products for sections
  const bestSellers = useMemo(() => filterList(PRODUCTS.slice(0, 8)), [activeFilter]);
  const fruitsAndVeg = useMemo(() => filterList(PRODUCTS.filter((p) => p.category === 'fruits-veg')), [activeFilter]);
  const dairyAndBread = useMemo(() => filterList(PRODUCTS.filter((p) => p.category === 'dairy-bread')), [activeFilter]);
  const attaRice = useMemo(() => filterList(PRODUCTS.filter((p) => p.category === 'atta-rice')), [activeFilter]);
  const snacksAndMunchies = useMemo(() => filterList(PRODUCTS.filter((p) => p.category === 'snacks-munchies' || p.category === 'sweets-chocolates')), [activeFilter]);
  const instantAndDrinks = useMemo(() => filterList(PRODUCTS.filter((p) => p.category === 'instant-food' || p.category === 'cold-drinks' || p.category === 'tea-coffee')), [activeFilter]);
  const cleaningAndCare = useMemo(() => filterList(PRODUCTS.filter((p) => p.category === 'cleaning' || p.category === 'personal-care' || p.category === 'baby-care')), [activeFilter]);

  // Home Page View (Authentic Blinkit Store Layout)
  const HomePageContent = (
    <main className="flex-1 flex flex-col bg-[#F8F9FA]">
      {/* 1. Blinkit Promo Banners Carousel at the Top */}
      <div className="bg-white border-b border-stone-100">
        <PromoCarousel
          onApplyCoupon={(code) => {
            setAppliedCoupon(code);
            showToast("Coupon Applied!", `Code '${code}' is active on checkout`, 'general');
          }}
        />
      </div>

      {/* 2. Fast Delivery Trust Strip */}
      <div className="bg-white">
        <DeliveryStrip />
      </div>

      {/* 3. Blinkit Shop by Category Grid */}
      <div className="bg-white border-b border-stone-200/60">
        <CategoryGrid
          onSelectCategory={handleSelectCategory}
          selectedCategory={selectedCategory}
        />
      </div>

      {/* 4. Product Rows with authentic Blinkit Cards */}
      <div id="all-products" className="divide-y divide-stone-100 bg-white">
        <ProductSection
          sectionId="section-bestsellers"
          title="Best Sellers in Minutes"
          subtitle="Most ordered fresh groceries in Taranagar right now"
          icon="🔥"
          products={bestSellers}
          cart={cart}
          onAddToCart={handleAddToCart}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onQuickView={handleOpenQuickView}
        />

        <ProductSection
          sectionId="section-fruits-veg"
          title="Fresh Fruits & Vegetables (ताज़ा फल एवं सब्ज़ियाँ)"
          subtitle="Direct from local mandis every morning at 5 AM"
          icon="🥬"
          products={fruitsAndVeg}
          cart={cart}
          onAddToCart={handleAddToCart}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onQuickView={handleOpenQuickView}
        />

        <ProductSection
          sectionId="section-dairy-bread"
          title="Dairy, Bread & Eggs (दूध, दही, पनीर व ब्रेड)"
          subtitle="Fresh Amul milk, malai paneer, curd, and daily bakery bread"
          icon="🥛"
          products={dairyAndBread}
          cart={cart}
          onAddToCart={handleAddToCart}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onQuickView={handleOpenQuickView}
        />

        <ProductSection
          sectionId="section-atta-rice"
          title="Atta, Rice, Dal & Desi Ghee (आटा, चावल व दालें)"
          subtitle="Wholesale prices on Chakki Atta, Basmati Rice & Pure Ghee"
          icon="🌾"
          products={attaRice}
          cart={cart}
          onAddToCart={handleAddToCart}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onQuickView={handleOpenQuickView}
        />

        <ProductSection
          sectionId="section-snacks-munchies"
          title="Snacks, Sweets & Chocolates (नमकीन व मिठाई)"
          subtitle="Late night chips, Haldiram namkeen & fresh sweets"
          icon="🍟"
          products={snacksAndMunchies}
          cart={cart}
          onAddToCart={handleAddToCart}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onQuickView={handleOpenQuickView}
        />

        <ProductSection
          sectionId="section-instant-food"
          title="Cold Drinks, Tea & Instant Food (चाय व शीतल पेय)"
          subtitle="Chilled Coca-Cola, 2-minute Maggi, and Tata Tea Gold"
          icon="🥤"
          products={instantAndDrinks}
          cart={cart}
          onAddToCart={handleAddToCart}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onQuickView={handleOpenQuickView}
        />

        <ProductSection
          sectionId="section-cleaning"
          title="Cleaning, Household & Baby Care (सफ़ाई व देखभाल)"
          subtitle="Detergents, germ handwash, floor cleaners and diaper pants"
          icon="🧼"
          products={cleaningAndCare}
          cart={cart}
          onAddToCart={handleAddToCart}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onQuickView={handleOpenQuickView}
        />
      </div>
    </main>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-content-primary selection:bg-brand-yellow">
      {/* Top scroll progress indicator */}
      <ScrollProgress />

      {/* Splash Screen Intro on initial load */}
      <AnimatePresence>
        {showSplash && (
          <SplashScreen onFinish={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {/* Global Toast notifications */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Header */}
      <Header
        cartCount={cartCount}
        cartTotal={cartTotal}
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenLocation={() => setIsLocationOpen(true)}
        location={location}
        onSelectProduct={handleSelectProduct}
        onAddToCart={handleAddToCart}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onSelectCategory={handleSelectCategory}
      />

      {/* Router View Switching */}
      <Routes>
        <Route path="/" element={HomePageContent} />
        <Route
          path="/product/:id"
          element={
            <ProductDetailPage
              cart={cart}
              onAddToCart={handleAddToCart}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
            />
          }
        />
        <Route
          path="/prn/:slug/prid/:id"
          element={
            <ProductDetailPage
              cart={cart}
              onAddToCart={handleAddToCart}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
            />
          }
        />
        <Route path="/track" element={<TrackOrderPage />} />
        <Route path="/orders" element={<MyOrdersPage onReorder={handleReorder} />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/return-policy" element={<PolicyPage initialTab="return" />} />
        <Route path="/refund-policy" element={<PolicyPage initialTab="refund" />} />
        <Route path="/shipping-policy" element={<PolicyPage initialTab="shipping" />} />
        <Route path="/terms" element={<PolicyPage initialTab="terms" />} />
        <Route path="*" element={HomePageContent} />
      </Routes>

      {/* Footer */}
      <Footer onSelectCategory={handleSelectCategory} />

      {/* Phones: bottom spacer so content never hides behind floating elements */}
      <div
        aria-hidden="true"
        className={`md:hidden bg-surface-off flex-shrink-0 ${
          cartCount > 0
            ? 'h-[calc(140px+env(safe-area-inset-bottom))]'
            : 'h-[calc(68px+env(safe-area-inset-bottom))]'
        }`}
      />

      {/* Floating WhatsApp Quick Support Button */}
      <FloatingWhatsAppButton cartCount={cartCount} />

      {/* Floating Mobile Cart Bar: "3 items | ₹450 — View Cart" */}
      <AnimatePresence>
        {cartCount > 0 && !isCartOpen && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed inset-x-0 bottom-[calc(68px+env(safe-area-inset-bottom))] z-40 px-3 md:hidden"
          >
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full bg-brand-green text-white font-bold py-2.5 pl-3 pr-4 rounded-2xl shadow-floating flex items-center justify-between active:scale-[0.98] transition-transform"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  <ShoppingBag className="w-[18px] h-[18px]" />
                </div>
                <div className="text-left leading-tight">
                  <p className="text-xs font-black">{cartCount} {cartCount === 1 ? 'item' : 'items'}</p>
                  <p className="text-xs text-emerald-100 font-semibold">{formatPrice(cartTotal)}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-black">
                <span>View Cart</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile App Bottom Tab Bar */}
      <MobileBottomNav
        activeTab={isCartOpen ? 'cart' : activeTab}
        onTabChange={handleTabChange}
        cartCount={cartCount}
      />

      {/* Product Detail Modal (PDP) */}
      <ProductDetailModal
        product={quickViewProduct}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        cart={cart}
        quantity={quickViewProduct ? cart[quickViewProduct.id]?.quantity || 0 : 0}
        onAdd={handleAddToCart}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onSelectProduct={handleOpenQuickView}
      />

      {/* Cart Drawer with WhatsApp checkout */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemove={handleRemove}
        onOrderSuccess={handleOrderSuccess}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={(code) => setAppliedCoupon(code)}
        onRemoveCoupon={() => setAppliedCoupon('')}
        selectedLocation={location}
        onOpenLocation={() => setIsLocationOpen(true)}
      />

      {/* Location Selector Modal */}
      <LocationModal
        isOpen={isLocationOpen}
        onClose={() => setIsLocationOpen(false)}
        selectedLocation={location}
        onSelectLocation={(loc) => {
          setLocation(loc);
          showToast("Delivery Address Updated", loc.name || loc.display, 'general');
        }}
      />

      {/* Order Placed Success Modal */}
      <OrderSuccessModal
        isOpen={isOrderSuccessOpen}
        onClose={() => setIsOrderSuccessOpen(false)}
        orderData={lastOrderData}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
