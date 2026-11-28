import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  RotateCcw,
  CreditCard,
  Truck,
  FileText,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  Clock,
  HelpCircle,
  MessageCircle
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

export default function PolicyPage({ initialTab = 'return' }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'hi';
  const location = useLocation();

  const getTabFromPath = () => {
    if (location.pathname.includes('refund')) return 'refund';
    if (location.pathname.includes('shipping')) return 'shipping';
    if (location.pathname.includes('terms')) return 'terms';
    return initialTab || 'return';
  };

  const [activeTab, setActiveTab] = useState(getTabFromPath);

  useEffect(() => {
    setActiveTab(getTabFromPath());
  }, [location.pathname]);

  const TABS = [
    { id: 'return', label_hi: 'वापसी नीति (Returns)', label_en: 'Return Policy', icon: RotateCcw },
    { id: 'refund', label_hi: 'रिफंड नीति (Refunds)', label_en: 'Refund Policy', icon: CreditCard },
    { id: 'shipping', label_hi: 'डिलीवरी नीति (Shipping)', label_en: 'Shipping Policy', icon: Truck },
    { id: 'terms', label_hi: 'नियम व शर्तें (Terms)', label_en: 'Terms & Conditions', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-surface-off py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Navigation Breadcrumb */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-600 hover:text-brand-green transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{currentLang === 'hi' ? 'वापस बाज़ार जाएं' : 'Back to Store'}</span>
          </Link>
        </div>

        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-black uppercase tracking-wider text-brand-green bg-brand-green-light px-3 py-1 rounded-full">
            JD Bazar Legal & Guidelines
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight mt-2">
            {currentLang === 'hi' ? 'ग्राहक नीतियां एवं नियम' : 'Policies & Terms'}
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            {currentLang === 'hi'
              ? 'JD Bazar तारानागर (331304) में पारदर्शी एवं सुरक्षित सेवा के लिए हमारे नियम।'
              : 'Clear, customer-first terms for shopping groceries with JD Bazar Taranagar.'}
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-6 bg-white p-1.5 rounded-2xl border border-stone-200 shadow-2xs">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{currentLang === 'hi' ? tab.label_hi : tab.label_en}</span>
              </button>
            );
          })}
        </div>

        {/* Policy Content Body */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200/90 shadow-2xs space-y-6 text-stone-700 text-xs sm:text-sm leading-relaxed">
          {/* TAB 1: RETURN POLICY */}
          {activeTab === 'return' && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-stone-100">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
                  <RotateCcw className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-stone-900">
                    {currentLang === 'hi' ? 'वापसी नीति (Return Policy)' : 'Return Policy'}
                  </h2>
                  <p className="text-xs text-stone-500">
                    {currentLang === 'hi' ? 'आसान और त्वरित वापसी गारंटी' : 'Easy returns at your doorstep'}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 text-sm sm:text-base mb-2">
                  1. {currentLang === 'hi' ? 'ताज़ा फल, सब्ज़ियाँ और डेयरी उत्पाद' : 'Fresh Fruits, Vegetables & Dairy'}
                </h4>
                <p>
                  {currentLang === 'hi'
                    ? `दूध, ब्रेड, पनीर, फल और सब्ज़ियों जैसे ताज़ा उत्पादों की गुणवत्ता डिलीवरी पार्टनर के सामने ही जांच लें। यदि कोई सामान ताज़ा न हो या क्षतिग्रस्त हो, तो उसे मौके पर ही वापस कर दिया जाएगा (${SITE_CONFIG.policies.freshItemsReturnHours})।`
                    : `Please inspect fresh fruits, vegetables, milk, curd, and bakery items immediately upon delivery. Damaged or defective items can be returned on the spot with the delivery rider.`}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 text-sm sm:text-base mb-2">
                  2. {currentLang === 'hi' ? 'पैकेज्ड खाद्य सामग्री एवं किराना' : 'Packaged Groceries & Household'}
                </h4>
                <p>
                  {currentLang === 'hi'
                    ? `आटा, चावल, दालें, मसाले, बिस्कुट और सफाई उत्पादों को डिलीवरी के ${SITE_CONFIG.policies.packagedItemsReturnDays} दिनों के भीतर वापस या बदला जा सकता है, बशर्ते उनकी सील या ओरिजिनल पैकिंग खुली न हो।`
                    : `Packaged food items, staples (Atta, Rice, Dal), and cleaning essentials can be returned within ${SITE_CONFIG.policies.packagedItemsReturnDays} days of delivery, provided the original seal and packaging remain intact.`}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 text-sm sm:text-base mb-2">
                  3. {currentLang === 'hi' ? 'वापसी कैसे शुरू करें?' : 'How to Request a Return?'}
                </h4>
                <p>
                  {currentLang === 'hi'
                    ? `सीधे हमारे WhatsApp हेल्पलाइन (${SITE_CONFIG.whatsappDisplayNumber}) पर ऑर्डर आईडी और सामान की फोटो भेजकर रिटर्न दर्ज करवाएं। हमारा राइडर आपके घर आकर सामान पिक कर लेगा।`
                    : `Simply message our WhatsApp support (${SITE_CONFIG.whatsappDisplayNumber}) with your Order ID and photo of the item. Our delivery partner will collect it from your doorstep.`}
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: REFUND POLICY */}
          {activeTab === 'refund' && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-stone-100">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-stone-900">
                    {currentLang === 'hi' ? 'रिफंड नीति (Refund Policy)' : 'Refund Policy'}
                  </h2>
                  <p className="text-xs text-stone-500">
                    {currentLang === 'hi' ? 'पारदर्शी एवं त्वरित रिफंड प्रक्रिया' : 'Transparent, instant refunds'}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 text-sm sm:text-base mb-2">
                  1. {currentLang === 'hi' ? 'कैश ऑन डिलीवरी (COD) रिफंड' : 'Cash on Delivery (COD) Refunds'}
                </h4>
                <p>
                  {currentLang === 'hi'
                    ? 'यदि आपने डिलीवरी के समय नकद भुगतान किया था और सामान बाद में वापस किया, तो रिफंड सीधे आपके UPI (Google Pay / PhonePe / Paytm) पर अथवा नकद ट्रांसफर कर दिया जाएगा।'
                    : 'If you paid via Cash on Delivery and return an item, your refund will be transferred instantly to your preferred UPI ID (PhonePe, GPay, Paytm) or cash refund on pickup.'}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 text-sm sm:text-base mb-2">
                  2. {currentLang === 'hi' ? 'रिफंड समय सीमा' : 'Refund Timeline'}
                </h4>
                <p>
                  {currentLang === 'hi'
                    ? `रिटर्न सामान प्राप्त होने के 2 से 24 घंटों (${SITE_CONFIG.policies.refundProcessingDays}) के भीतर रिफंड प्रोसेस कर दिया जाता है।`
                    : `Refunds are initiated and completed within ${SITE_CONFIG.policies.refundProcessingDays} of picking up the returned items.`}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 text-sm sm:text-base mb-2">
                  3. {currentLang === 'hi' ? 'आउट ऑफ स्टॉक सामान' : 'Out of Stock Items'}
                </h4>
                <p>
                  {currentLang === 'hi'
                    ? 'यदि आपके द्वारा ऑर्डर किया गया कोई सामान स्टोर में उपलब्ध नहीं है, तो डिलीवरी के समय बिल से उस सामान की राशि स्वतः घटा दी जाएगी।'
                    : 'If an ordered item goes out of stock before dispatch, it will be automatically removed from the bill, and you only pay for items delivered.'}
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: SHIPPING POLICY */}
          {activeTab === 'shipping' && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-stone-100">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-stone-900">
                    {currentLang === 'hi' ? 'डिलीवरी एवं शिपिंग नीति' : 'Shipping & Delivery Policy'}
                  </h2>
                  <p className="text-xs text-stone-500">
                    {currentLang === 'hi' ? 'तारानागर में त्वरित डिलीवरी' : 'Quick commerce delivery across Taranagar'}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 text-sm sm:text-base mb-2">
                  1. {currentLang === 'hi' ? 'डिलीवरी क्षेत्र (Serviceable Areas)' : 'Delivery Coverage'}
                </h4>
                <p>
                  {currentLang === 'hi'
                    ? `वर्तमान में JD Bazar की सेवा तारानागर शहर (पिनकोड: ${SITE_CONFIG.serviceablePincodes.join(', ')}) एवं आसपास के प्रमुख वार्डों में उपलब्ध है। अन्य क्षेत्रों में विस्तार शीघ्र होगा।`
                    : `Currently, JD Bazar delivers across Taranagar town (Pincode: ${SITE_CONFIG.serviceablePincodes.join(', ')}) and surrounding wards. Other towns will be added soon.`}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 text-sm sm:text-base mb-2">
                  2. {currentLang === 'hi' ? 'डिलीवरी समय' : 'Estimated Delivery Time'}
                </h4>
                <p>
                  {currentLang === 'hi'
                    ? `अधिकांश ऑर्डर्स 10 से 25 मिनट के भीतर आपके घर पहुंचा दिए जाते हैं। अत्यधिक बारिश या त्योहारों के समय इसमें 5-10 मिनट का अतिरिक्त समय लग सकता है।`
                    : `Most orders are packed and delivered in ${SITE_CONFIG.delivery.estimatedMinutes} minutes. Extreme weather or peak rush hours may add 5-10 minutes.`}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 text-sm sm:text-base mb-2">
                  3. {currentLang === 'hi' ? 'डिलीवरी शुल्क' : 'Delivery Charges'}
                </h4>
                <p>
                  {currentLang === 'hi'
                    ? `₹${SITE_CONFIG.delivery.freeDeliveryThreshold} या उससे अधिक के ऑर्डर पर डिलीवरी सर्वथा मुफ़्त (FREE) है! इससे कम के ऑर्डर पर मात्र ₹${SITE_CONFIG.delivery.baseFee} का मामूली डिलीवरी शुल्क लगता है।`
                    : `Orders of ₹${SITE_CONFIG.delivery.freeDeliveryThreshold} or above qualify for FREE Delivery! A nominal fee of ₹${SITE_CONFIG.delivery.baseFee} applies to smaller orders.`}
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: TERMS & CONDITIONS */}
          {activeTab === 'terms' && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-stone-100">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-stone-900">
                    {currentLang === 'hi' ? 'नियम व शर्तें (Terms & Conditions)' : 'Terms & Conditions'}
                  </h2>
                  <p className="text-xs text-stone-500">
                    {currentLang === 'hi' ? 'JD Bazar उपयोग के नियम' : 'General terms of website and order usage'}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 text-sm sm:text-base mb-2">
                  1. {currentLang === 'hi' ? 'प्लेटफ़ॉर्म का उपयोग' : 'Use of the Platform'}
                </h4>
                <p>
                  {currentLang === 'hi'
                    ? `jdbazar.in पर प्रदर्शित सभी कीमतें, उत्पाद और डिस्काउंट केवल तारानागर स्थानीय हब के लिए मान्य हैं। ऑर्डर WhatsApp या हमारी वेबसाइट के माध्यम से दिए जा सकते हैं।`
                    : `Prices, discounts, and inventory on jdbazar.in apply to deliveries from our Taranagar hub. Orders are fulfilled via WhatsApp and local delivery dispatch.`}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 text-sm sm:text-base mb-2">
                  2. {currentLang === 'hi' ? 'भुगतान एवं बिलिंग' : 'Payment and Billing'}
                </h4>
                <p>
                  {currentLang === 'hi'
                    ? 'सभी ऑर्डर्स पर कैश ऑन डिलीवरी (COD) अथवा डिलीवरी के समय UPI से भुगतान की सुविधा उपलब्ध है। कोई भी अग्रिम ऑनलाइन भुगतान अनिवार्य नहीं है।'
                    : 'We offer Cash on Delivery (COD) and UPI upon arrival. No advance online payment is required, ensuring zero risk for customers.'}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 text-sm sm:text-base mb-2">
                  3. {currentLang === 'hi' ? 'संपर्क जानकारी' : 'Customer Support Contact'}
                </h4>
                <p>
                  {currentLang === 'hi'
                    ? `किसी भी विवाद या शिकायत के लिए ${SITE_CONFIG.supportEmail} अथवा WhatsApp ${SITE_CONFIG.whatsappDisplayNumber} पर संपर्क करें।`
                    : `For grievances, complaints, or inquiries, reach out to us at ${SITE_CONFIG.supportEmail} or via WhatsApp at ${SITE_CONFIG.whatsappDisplayNumber}.`}
                </p>
              </div>
            </div>
          )}

          {/* Bottom Help Callout */}
          <div className="pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-stone-50 -mx-6 -mb-6 sm:-mx-10 sm:-mb-10 p-6 rounded-b-3xl">
            <div>
              <p className="font-bold text-stone-900 text-xs sm:text-sm">
                {currentLang === 'hi' ? 'नीति के बारे में कोई प्रश्न है?' : 'Have questions about these policies?'}
              </p>
              <p className="text-[11px] text-stone-500">
                {currentLang === 'hi' ? 'हमारी स्थानीय टीम तुरंत सहायता के लिए तैयार है' : 'Our Taranagar support team is ready to clarify'}
              </p>
            </div>

            <a
              href={getWhatsAppUrl("Namaste, mujhe JD Bazar ki policy ke baare mein poochna hai.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors shadow-2xs"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white stroke-none" />
              <span>{currentLang === 'hi' ? 'WhatsApp पर पूछें' : 'Ask on WhatsApp'}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
