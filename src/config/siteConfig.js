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

  // Coverage: Pan-India Delivery (All Over India)
  coverage: "Pan-India (All Over India)",

  // All 28 Indian States & 8 Union Territories
  indianStates: [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi NCR",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry"
  ],

  // Popular Quick-Select Cities across India
  popularCities: [
    { city: "Taranagar", state: "Rajasthan", pincode: "331304" },
    { city: "Jaipur", state: "Rajasthan", pincode: "302001" },
    { city: "Churu", state: "Rajasthan", pincode: "331001" },
    { city: "Delhi", state: "Delhi NCR", pincode: "110001" },
    { city: "Noida", state: "Uttar Pradesh", pincode: "201301" },
    { city: "Gurugram", state: "Haryana", pincode: "122001" },
    { city: "Mumbai", state: "Maharashtra", pincode: "400001" },
    { city: "Pune", state: "Maharashtra", pincode: "411001" },
    { city: "Bengaluru", state: "Karnataka", pincode: "560001" },
    { city: "Kolkata", state: "West Bengal", pincode: "700001" },
    { city: "Lucknow", state: "Uttar Pradesh", pincode: "226001" },
    { city: "Patna", state: "Bihar", pincode: "800001" },
    { city: "Chandigarh", state: "Chandigarh", pincode: "160017" },
    { city: "Ahmedabad", state: "Gujarat", pincode: "380001" },
    { city: "Hyderabad", state: "Telangana", pincode: "500001" }
  ],

  // Serviceable Pincodes List (empty means all valid Indian pincodes are serviceable)
  serviceablePincodes: [], 

  // Available Cities List for backward compatibility
  availableCities: [
    { city: "Taranagar", district: "Churu", state: "Rajasthan", pincode: "331304", serviceable: true },
    { city: "Jaipur", district: "Jaipur", state: "Rajasthan", pincode: "302001", serviceable: true },
    { city: "Churu", district: "Churu", state: "Rajasthan", pincode: "331001", serviceable: true },
    { city: "Delhi NCR", district: "Central Delhi", state: "Delhi NCR", pincode: "110001", serviceable: true },
    { city: "Mumbai", district: "Mumbai City", state: "Maharashtra", pincode: "400001", serviceable: true },
    { city: "Bengaluru", district: "Bengaluru Urban", state: "Karnataka", pincode: "560001", serviceable: true },
    { city: "Patna", district: "Patna", state: "Bihar", pincode: "800001", serviceable: true },
    { city: "Lucknow", district: "Lucknow", state: "Uttar Pradesh", pincode: "226001", serviceable: true }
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

// Helper: check if pincode is serviceable (Any valid 6-digit Indian pincode is serviceable across India)
export const isPincodeServiceable = (pincode) => {
  if (!pincode) return false;
  const cleanPin = String(pincode).trim();
  // Valid Indian 6-digit pincode starts with digits 1-9
  return /^[1-9][0-9]{5}$/.test(cleanPin);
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
