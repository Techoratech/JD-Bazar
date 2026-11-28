import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

export default function ContactPage() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'hi';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Order Enquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Namaste JD Bazar Taranagar!\n\nName: ${name}\nPhone: ${phone}\nTopic: ${subject}\nMessage: ${message}`;
    const url = getWhatsAppUrl(text);
    window.open(url, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-surface-off py-8 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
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
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-black uppercase tracking-wider text-brand-green bg-brand-green-light px-3 py-1 rounded-full">
            {currentLang === 'hi' ? 'संपर्क एवं सहायता' : 'Contact & Support'}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-stone-900 tracking-tight mt-3">
            {currentLang === 'hi' ? 'हमसे संपर्क करें' : 'Get in Touch with JD Bazar'}
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-2">
            {currentLang === 'hi'
              ? `तारानागर (राजस्थान) में 10-25 मिनट में त्वरित किराना डिलीवरी। किसी भी पूछताछ के लिए हम सदैव तत्पर हैं।`
              : `Instant 10-25 minute grocery delivery in Taranagar, Rajasthan. We're here to assist you 7 days a week.`}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details & Info (Left 5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Store Hub Card */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-2xs space-y-5">
              <h3 className="text-base font-black text-stone-900 border-b border-stone-100 pb-3">
                {currentLang === 'hi' ? 'स्टोर एवं हब का पता' : 'Taranagar Store Hub'}
              </h3>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-brand-green" />
                </div>
                <div className="text-xs sm:text-sm">
                  <p className="font-bold text-stone-900">{SITE_CONFIG.brandName} Dark Store</p>
                  <p className="text-stone-600 mt-0.5 leading-relaxed">
                    {SITE_CONFIG.storeAddress.fullAddress}
                  </p>
                  <p className="text-[11px] font-semibold text-brand-green mt-1">
                    Pincode: {SITE_CONFIG.storeAddress.pincode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="text-xs sm:text-sm">
                  <p className="font-bold text-stone-900">
                    {currentLang === 'hi' ? 'खुलने का समय' : 'Store Timings'}
                  </p>
                  <p className="text-stone-600 mt-0.5">
                    {SITE_CONFIG.storeTimings.open} – {SITE_CONFIG.storeTimings.close}
                  </p>
                  <p className="text-[11px] text-stone-500 font-medium">
                    {SITE_CONFIG.storeTimings.days}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-green-50 text-green-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MessageCircle className="w-5 h-5 text-[#25D366] fill-[#25D366] stroke-none" />
                </div>
                <div className="text-xs sm:text-sm">
                  <p className="font-bold text-stone-900">WhatsApp & Phone</p>
                  <a
                    href={`tel:${SITE_CONFIG.supportPhone}`}
                    className="text-stone-700 hover:text-brand-green font-semibold block mt-0.5"
                  >
                    {SITE_CONFIG.whatsappDisplayNumber}
                  </a>
                  <p className="text-[11px] text-stone-500">
                    {currentLang === 'hi' ? 'कॉल या WhatsApp पर चैट करें' : 'Call or WhatsApp message directly'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-xs sm:text-sm">
                  <p className="font-bold text-stone-900">Email Support</p>
                  <a
                    href={`mailto:${SITE_CONFIG.supportEmail}`}
                    className="text-stone-700 hover:text-brand-green font-semibold block mt-0.5"
                  >
                    {SITE_CONFIG.supportEmail}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Quick WhatsApp Action */}
            <a
              href={getWhatsAppUrl("Namaste, mujhe JD Bazar Taranagar se baat karni hai.")}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3.5 px-4 rounded-2xl shadow-sm flex items-center justify-center gap-2 text-sm transition-all"
            >
              <MessageCircle className="w-5 h-5 fill-white stroke-none" />
              <span>{currentLang === 'hi' ? 'सीधे WhatsApp पर चैट करें' : 'Chat Directly on WhatsApp'}</span>
            </a>
          </div>

          {/* Form & Map (Right 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs">
              <h3 className="text-base sm:text-lg font-black text-stone-900 mb-1">
                {currentLang === 'hi' ? 'संदेश भेजें' : 'Send Us a Message'}
              </h3>
              <p className="text-xs text-stone-500 mb-6">
                {currentLang === 'hi'
                  ? 'अपना विवरण भरें, संदेश सीधे हमारे WhatsApp सपोर्ट पर भेजा जाएगा।'
                  : 'Fill in your details to connect instantly with our store team via WhatsApp.'}
              </p>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl p-6 text-center">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                  <h4 className="font-bold text-base">
                    {currentLang === 'hi' ? 'धन्यवाद! WhatsApp खुल रहा है' : 'Thank You! WhatsApp Opening'}
                  </h4>
                  <p className="text-xs mt-1 text-emerald-700">
                    {currentLang === 'hi'
                      ? 'यदि WhatsApp स्वतः नहीं खुला, तो नीचे दिए बटन पर क्लिक करें।'
                      : 'If WhatsApp did not launch automatically, tap the button below.'}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-bold text-brand-green underline"
                  >
                    {currentLang === 'hi' ? 'दूसरा संदेश भेजें' : 'Send Another Message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        {currentLang === 'hi' ? 'आपका नाम' : 'Your Name'} *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Rahul Sharma"
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 focus:border-brand-green focus:bg-white rounded-xl text-xs sm:text-sm font-semibold outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        {currentLang === 'hi' ? 'मोबाइल नंबर (10 अंक)' : 'Mobile Number'} *
                      </label>
                      <input
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="9876543210"
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 focus:border-brand-green focus:bg-white rounded-xl text-xs sm:text-sm font-semibold outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      {currentLang === 'hi' ? 'विषय' : 'Topic'}
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 focus:border-brand-green focus:bg-white rounded-xl text-xs sm:text-sm font-semibold outline-none"
                    >
                      <option value="Order Enquiry">ऑर्डर की स्थिति / पूछताछ (Order Status)</option>
                      <option value="Delivery Question">तारानागर डिलीवरी क्षेत्र (Delivery Area)</option>
                      <option value="Product Request">नया सामान जोड़ें (Request an Item)</option>
                      <option value="Feedback / Complaint">सुझाव या शिकायत (Feedback / Complaint)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      {currentLang === 'hi' ? 'संदेश' : 'Your Message'} *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={currentLang === 'hi' ? 'अपनी बात यहां लिखें...' : 'Type your query or item request here...'}
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 focus:border-brand-green focus:bg-white rounded-xl text-xs sm:text-sm font-semibold outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-green hover:bg-brand-green-hover text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm shadow-sm flex items-center justify-center gap-2 transition-all active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                    <span>{currentLang === 'hi' ? 'संदेश WhatsApp पर भेजें' : 'Send via WhatsApp'}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Embedded Google Map */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200/90 shadow-2xs overflow-hidden">
              <h4 className="text-xs font-black uppercase tracking-wider text-stone-700 mb-3 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand-green" />
                <span>{currentLang === 'hi' ? 'तारानागर मैप लोकेशन' : 'Taranagar Map Location'}</span>
              </h4>
              <div className="w-full h-56 sm:h-64 rounded-2xl overflow-hidden border border-stone-200">
                <iframe
                  title="JD Bazar Taranagar Map"
                  src={SITE_CONFIG.storeAddress.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
