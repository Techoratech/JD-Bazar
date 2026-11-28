// ==========================================
// JD BAZAR - GLOBAL SITE CONFIGURATION
// All contact numbers, locations, policies, and store details
// MUST be referenced from here. No hard-coding elsewhere.
// ==========================================

export const SITE_CONFIG = {
  // Brand details
  brandName: "JD Bazar",
  domain: "jdbazar.in",
  siteUrl: typeof window !== "undefined" ? window.location.origin : "https://jdbazar.in",
  tagline_en: "Aapka apna bazar, ab minutes mein.",
  tagline_hi: "आपका अपना बाज़ार, अब मिनट्स में।",

  // WhatsApp & Phone (Click-to-chat & Click-to-call)
  whatsappNumber: "919694996133", // Format for wa.me API (country code + number, no + or spaces)
  whatsappDisplayNumber: "+91 96949 96133",
  supportPhone: "+919694996133",
  supportPhoneDisplay: "+91 96949 96133",
  supportEmail: "support@jdbazar.in", // [EDITABLE PLACEHOLDER]
  
  // Store physical address & timings [EDITABLE PLACEHOLDERS]
  storeAddress: {
    line1: "Near Main Market / Bus Stand",
    landmark: "Ward No. 11",
    city: "Taranagar",
    district: "Churu",
    state: "Rajasthan",
    pincode: "331304",
    fullAddress: "Ward No. 11, Near Main Market, Taranagar, District Churu, Rajasthan - 331304",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14138.854261730035!2d75.02324976451642!3d28.679774577884174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3913955688a531cf%3A0xe54ef5f6b215da07!2sTaranagar%2C%20Rajasthan%20331304!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
  },
  storeTimings: {
    open: "07:00 AM",
    close: "10:00 PM",
    days: "All 7 Days (सोमवार - रविवार)",
    deliveryWindowMinutes: "Express (Doorstep)",
  },

  // Location System Defaults
  defaultLocation: {
    city: "Taranagar",
    district: "Churu",
    state: "Rajasthan",
    pincode: "331304",
    locality: "Taranagar Town",
    display: "Taranagar, 331304"
  },

  // Serviceable Pincodes List (add more as expansion happens)
  serviceablePincodes: ["331304"], // [EDITABLE] Add new pincodes here e.g. ["331304", "331001"]

  // Dropdown City Options
  availableCities: [
    { city: "Taranagar", district: "Churu", state: "Rajasthan", pincode: "331304", serviceable: true },
    { city: "Churu", district: "Churu", state: "Rajasthan", pincode: "331001", serviceable: false },
    { city: "Rajgarh (Sadulpur)", district: "Churu", state: "Rajasthan", pincode: "331023", serviceable: false },
    { city: "Sardarshahar", district: "Churu", state: "Rajasthan", pincode: "331403", serviceable: false },
  ],

  // Delivery & Charges
  delivery: {
    baseFee: 15,
    freeDeliveryThreshold: 199, // Free delivery above ₹199
    handlingFee: 4,
    estimatedMinutes: "Express",
  },

  // Admin access PIN [EDITABLE PLACEHOLDER]
  adminPin: "1304", // 4-digit PIN to access /admin

  // Order ID Prefix
  orderPrefix: "TN", // Produces format TN-YYMMDD-XXXX

  // Policy Placeholders [EDITABLE]
  policies: {
    freshItemsReturnHours: "at delivery time only (डिलीवरी के समय ही जांचें)",
    packagedItemsReturnDays: 3, // 3 days if seal unopened
    refundProcessingDays: "1-2 business days",
  }
};

// Helper: check if pincode is serviceable
export const isPincodeServiceable = (pincode) => {
  if (!pincode) return false;
  const cleanPin = String(pincode).trim();
  return SITE_CONFIG.serviceablePincodes.includes(cleanPin);
};

// Helper: generate WhatsApp click-to-chat URL with pre-filled message
export const getWhatsAppUrl = (messageText = "", customPhone = null) => {
  const phone = customPhone || SITE_CONFIG.whatsappNumber;
  return `https://wa.me/${phone}?text=${encodeURIComponent(messageText)}`;
};

// Helper: Indian currency formatting (e.g. ₹1,299)
export const formatPrice = (amount) => {
  const num = Number(amount) || 0;
  return `₹${num.toLocaleString('en-IN')}`;
};
