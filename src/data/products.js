// Product and Catalog Data for JD Bazar (jdbazar.in) - Taranagar (331304)
import { SITE_CONFIG } from '../config/siteConfig';

export const CATEGORIES = [
  {
    id: "fruits-veg",
    name: "Fruits & Vegetables",
    name_en: "Fruits & Vegetables",
    name_hi: "फल और सब्जियां",
    icon: "🍎",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&auto=format&fit=crop&q=80",
    itemCount: "120+ Items",
    bgColor: "#EEF8F1",
    color: "from-green-100 to-emerald-50",
    border: "border-emerald-200",
    keywords: ["fruits", "vegetables", "sabzi", "sabji", "phal", "fal", "फल", "सब्जियां", "सब्जी", "fresh"]
  },
  {
    id: "dairy-bread",
    name: "Dairy, Bread & Eggs",
    name_en: "Dairy, Bread & Eggs",
    name_hi: "दूध, ब्रेड और अंडे",
    icon: "🥛",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&auto=format&fit=crop&q=80",
    itemCount: "85+ Items",
    bgColor: "#EDF5FD",
    color: "from-blue-100 to-sky-50",
    border: "border-sky-200",
    keywords: ["dairy", "milk", "doodh", "dudh", "paneer", "bread", "eggs", "ande", "दूध", "दही", "पनीर", "अंडे"]
  },
  {
    id: "atta-rice",
    name: "Atta, Rice, Dal & Oil",
    name_en: "Atta, Rice, Dal & Oil",
    name_hi: "आटा, चावल, दाल और तेल",
    icon: "🌾",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&auto=format&fit=crop&q=80",
    itemCount: "95+ Items",
    bgColor: "#FCF6ED",
    color: "from-amber-100 to-yellow-50",
    border: "border-amber-200",
    keywords: ["atta", "aata", "wheat", "flour", "rice", "chawal", "chaawal", "dal", "daal", "oil", "tel", "ghee", "आटा", "चावल", "दाल", "तेल"]
  },
  {
    id: "snacks-munchies",
    name: "Snacks & Munchies",
    name_en: "Snacks & Munchies",
    name_hi: "नमकीन और चिप्स",
    icon: "🍟",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&auto=format&fit=crop&q=80",
    itemCount: "140+ Items",
    bgColor: "#FFF3EB",
    color: "from-orange-100 to-amber-50",
    border: "border-orange-200",
    keywords: ["snacks", "chips", "namkeen", "biscuits", "biskut", "kurkure", "lays", "bhujia", "नमकीन", "चिप्स", "बिस्कुट"]
  },
  {
    id: "sweets-mithai",
    name: "Sweets & Mithai",
    name_en: "Sweets & Mithai",
    name_hi: "मिठाई और लड्डू",
    icon: "🍬",
    image: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?w=400&auto=format&fit=crop&q=80",
    itemCount: "45+ Items",
    bgColor: "#FDF0F5",
    color: "from-pink-100 to-rose-50",
    border: "border-pink-200",
    keywords: ["sweets", "mithai", "meethai", "laddu", "ladoo", "rasgulla", "gulab jamun", "barfi", "मिठाई", "लड्डू", "गुलाब जामुन", "बर्फी"]
  },
  {
    id: "cold-drinks",
    name: "Cold Drinks & Juices",
    name_en: "Cold Drinks & Juices",
    name_hi: "कोल्ड ड्रिंक्स और जूस",
    icon: "🥤",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&auto=format&fit=crop&q=80",
    itemCount: "60+ Items",
    bgColor: "#FFF0F0",
    color: "from-red-100 to-rose-50",
    border: "border-rose-200",
    keywords: ["cold drinks", "juice", "soda", "coke", "pepsi", "maaza", "frooti", "sharbat", "कोल्ड ड्रिंक", "जूस", "शरबत"]
  },
  {
    id: "instant-food",
    name: "Instant & Packaged",
    name_en: "Instant & Packaged",
    name_hi: "मैगी, नूडल्स व पास्ता",
    icon: "🍜",
    image: "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=400&auto=format&fit=crop&q=80",
    itemCount: "75+ Items",
    bgColor: "#FFF8EA",
    color: "from-yellow-100 to-amber-50",
    border: "border-yellow-200",
    keywords: ["instant", "maggi", "noodles", "pasta", "soup", "ready to eat", "मैगी", "नूडल्स", "पास्ता"]
  },
  {
    id: "tea-coffee",
    name: "Tea, Coffee & Health",
    name_en: "Tea, Coffee & Health",
    name_hi: "चाय, कॉफी व बॉर्नविटा",
    icon: "☕",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&auto=format&fit=crop&q=80",
    itemCount: "50+ Items",
    bgColor: "#F7F2EC",
    color: "from-stone-100 to-orange-50",
    border: "border-stone-200",
    keywords: ["tea", "chai", "coffee", "bournvita", "horlicks", "green tea", "चाय", "कॉफ़ी", "काढ़ा"]
  },
  {
    id: "cleaning",
    name: "Cleaning & Household",
    name_en: "Cleaning & Household",
    name_hi: "सफाई और डिटर्जेंट",
    icon: "🧼",
    image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400&auto=format&fit=crop&q=80",
    itemCount: "80+ Items",
    bgColor: "#EDF8F9",
    color: "from-cyan-100 to-teal-50",
    border: "border-cyan-200",
    keywords: ["cleaning", "detergent", "soap", "surf", "vim", "harpic", "dishwash", "सफाई", "डिटर्जेंट", "साबुन"]
  },
  {
    id: "personal-care",
    name: "Personal Care",
    name_en: "Personal Care",
    name_hi: "साबुन, शैम्पू व पेस्ट",
    icon: "🧴",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&auto=format&fit=crop&q=80",
    itemCount: "90+ Items",
    bgColor: "#F6F0FA",
    color: "from-purple-100 to-fuchsia-50",
    border: "border-purple-200",
    keywords: ["personal care", "shampoo", "toothpaste", "soap", "facewash", "dettol", "शैम्पू", "साबुन", "टूथपेस्ट"]
  },
  {
    id: "baby-care",
    name: "Baby Care",
    name_en: "Baby Care",
    name_hi: "शिशु की देखभाल",
    icon: "👶",
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&auto=format&fit=crop&q=80",
    itemCount: "40+ Items",
    bgColor: "#F0F4FD",
    color: "from-indigo-100 to-blue-50",
    border: "border-indigo-200",
    keywords: ["baby care", "diaper", "baby food", "cerelac", "wipes", "डायपर", "शिशु आहार"]
  },
  {
    id: "pooja-needs",
    name: "Pooja Needs & Agarbatti",
    name_en: "Pooja Needs & Agarbatti",
    name_hi: "पूजा सामग्री व अगरबत्ती",
    icon: "🪔",
    image: "https://images.unsplash.com/photo-1605647540924-852290f6b0d5?w=400&auto=format&fit=crop&q=80",
    itemCount: "35+ Items",
    bgColor: "#FFF7EB",
    color: "from-yellow-100 to-orange-50",
    border: "border-orange-200",
    keywords: ["pooja", "agarbatti", "dhoop", "diya", "kapoor", "camphor", "पूजा", "अगरबत्ती", "धूप", "कपूर"]
  }
];

export const PRODUCTS = [
  // 1. Tomato
  {
    id: "p1",
    name_en: "Fresh Hybrid Tomato",
    name_hi: "ताज़ा हाइब्रिड टमाटर",
    category: "fruits-veg",
    tag_en: "Fresh Farm",
    tag_hi: "खेत से ताज़ा",
    rating: 4.8,
    reviews: 1420,
    inStock: true,
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80",
    emoji: "🍅",
    variants: [
      { unit: "500 g", price: 24, mrp: 35 },
      { unit: "1 kg", price: 44, mrp: 70 }
    ],
    keywords: ["tomato", "tamatar", "tometo", "टमाटर", "sabji", "sabzi", "fresh veggies"]
  },

  // 2. Onion
  {
    id: "p2",
    name_en: "Fresh Red Onion",
    name_hi: "ताज़ा लाल प्याज",
    category: "fruits-veg",
    tag_en: "Kitchen Staple",
    tag_hi: "रसोई की ज़रूरत",
    rating: 4.7,
    reviews: 2100,
    inStock: true,
    image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=500&auto=format&fit=crop&q=80",
    emoji: "🧅",
    variants: [
      { unit: "1 kg", price: 38, mrp: 50 },
      { unit: "2 kg", price: 72, mrp: 100 },
      { unit: "5 kg", price: 175, mrp: 250 }
    ],
    keywords: ["onion", "pyaz", "pyaaz", "kanda", "प्याज", "कांदा", "sabzi"]
  },

  // 3. Banana
  {
    id: "p3",
    name_en: "Robusta Banana (Pake Kele)",
    name_hi: "पके रोबस्टा केले",
    category: "fruits-veg",
    tag_en: "Top Seller",
    tag_hi: "बेस्ट सेलर",
    rating: 4.9,
    reviews: 3200,
    inStock: true,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&auto=format&fit=crop&q=80",
    emoji: "🍌",
    variants: [
      { unit: "500 g (3-4 pcs)", price: 26, mrp: 35 },
      { unit: "1 kg (approx 6-8 pcs)", price: 49, mrp: 65 }
    ],
    keywords: ["banana", "kela", "kele", "केला", "केले", "fruits", "fal", "phal"]
  },

  // 4. Potato
  {
    id: "p4",
    name_en: "Farm Fresh Potato (Aaloo)",
    name_hi: "देसी नया आलू",
    category: "fruits-veg",
    tag_en: "Daily Essential",
    tag_hi: "दैनिक आहार",
    rating: 4.8,
    reviews: 1850,
    inStock: true,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500&auto=format&fit=crop&q=80",
    emoji: "🥔",
    variants: [
      { unit: "1 kg", price: 28, mrp: 38 },
      { unit: "2 kg", price: 54, mrp: 76 },
      { unit: "5 kg", price: 130, mrp: 190 }
    ],
    keywords: ["potato", "aaloo", "aalu", "alu", "आलू", "sabzi", "sabji"]
  },

  // 5. Apple
  {
    id: "p5",
    name_en: "Shimla Royal Delicious Apple",
    name_hi: "शिमला सेब",
    category: "fruits-veg",
    tag_en: "Sweet & Crisp",
    tag_hi: "मीठा व कुरकुरा",
    rating: 4.6,
    reviews: 980,
    inStock: true,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&auto=format&fit=crop&q=80",
    emoji: "🍎",
    variants: [
      { unit: "500 g (2-3 pcs)", price: 75, mrp: 95 },
      { unit: "1 kg (4-5 pcs)", price: 139, mrp: 180 }
    ],
    keywords: ["apple", "seb", "saeb", "सेब", "fruits", "phal", "fal"]
  },

  // 6. Coriander
  {
    id: "p6",
    name_en: "Fresh Green Coriander (Dhaniya)",
    name_hi: "ताज़ा हरा धनिया पत्ती",
    category: "fruits-veg",
    tag_en: "Garden Fresh",
    tag_hi: "ताज़ी पत्ती",
    rating: 4.9,
    reviews: 840,
    inStock: true,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=80",
    emoji: "🌿",
    variants: [
      { unit: "100 g bunch", price: 12, mrp: 20 },
      { unit: "250 g bunch", price: 28, mrp: 45 }
    ],
    keywords: ["coriander", "dhaniya", "dhanya", "हरा धनिया", "धनिया", "sabzi", "greens"]
  },

  // 7. Amul Milk
  {
    id: "p7",
    name_en: "Amul Taaza Toned Milk",
    name_hi: "अमूल ताज़ा टोन्ड दूध",
    category: "dairy-bread",
    tag_en: "Super Hit",
    tag_hi: "सुपर हिट",
    rating: 4.9,
    reviews: 5800,
    inStock: true,
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=80",
    emoji: "🥛",
    variants: [
      { unit: "500 ml pouch", price: 27, mrp: 28 },
      { unit: "1 Litre (2 x 500ml)", price: 54, mrp: 56 }
    ],
    keywords: ["milk", "doodh", "dudh", "amul", "taaza", "दूध", "अमूल दूध", "toned milk", "dairy"]
  },

  // 8. Amul Malai Paneer
  {
    id: "p8",
    name_en: "Amul Malai Fresh Paneer",
    name_hi: "अमूल मलाई ताज़ा पनीर",
    category: "dairy-bread",
    tag_en: "Soft & Fresh",
    tag_hi: "नरम व ताज़ा",
    rating: 4.8,
    reviews: 2430,
    inStock: true,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&auto=format&fit=crop&q=80",
    emoji: "🧀",
    variants: [
      { unit: "200 g pack", price: 92, mrp: 98 },
      { unit: "500 g pack", price: 220, mrp: 240 }
    ],
    keywords: ["paneer", "panir", "amul paneer", "पनीर", "cottage cheese", "dairy"]
  },

  // 9. Harvest Gold Bread
  {
    id: "p9",
    name_en: "Harvest Gold White Bread",
    name_hi: "हार्वेस्ट गोल्ड वाइट ब्रेड",
    category: "dairy-bread",
    tag_en: "Breakfast",
    tag_hi: "नाश्ता",
    rating: 4.7,
    reviews: 1980,
    inStock: true,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=80",
    emoji: "🍞",
    variants: [
      { unit: "400 g pack", price: 45, mrp: 50 },
      { unit: "700 g family pack", price: 75, mrp: 85 }
    ],
    keywords: ["bread", "bred", "white bread", "ब्रेड", "पावरोटी", "breakfast", "toast"]
  },

  // 10. Farm Fresh Eggs
  {
    id: "p10",
    name_en: "Farm Fresh White Eggs",
    name_hi: "फार्म फ्रेश ताज़े अंडे",
    category: "dairy-bread",
    tag_en: "High Protein",
    tag_hi: "प्रोटीन युक्त",
    rating: 4.9,
    reviews: 4100,
    inStock: true,
    image: "https://images.unsplash.com/photo-1516448620398-c5f44bf9f441?w=500&auto=format&fit=crop&q=80",
    emoji: "🥚",
    variants: [
      { unit: "6 pcs pack", price: 48, mrp: 60 },
      { unit: "12 pcs crate", price: 92, mrp: 115 },
      { unit: "30 pcs tray", price: 220, mrp: 270 }
    ],
    keywords: ["eggs", "egg", "ande", "anda", "अंडे", "अंडा", "protein"]
  },

  // 11. Amul Salted Butter
  {
    id: "p11",
    name_en: "Amul Pasteurised Butter",
    name_hi: "अमूल मक्खन",
    category: "dairy-bread",
    tag_en: "Utterly Butterly",
    tag_hi: "अमूल बटर",
    rating: 4.9,
    reviews: 3500,
    inStock: true,
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500&auto=format&fit=crop&q=80",
    emoji: "🧈",
    variants: [
      { unit: "100 g", price: 56, mrp: 60 },
      { unit: "500 g", price: 270, mrp: 285 }
    ],
    keywords: ["butter", "makhan", "makkhan", "amul butter", "मक्खन", "बटर", "dairy"]
  },

  // 12. Dahi / Curd
  {
    id: "p12",
    name_en: "Fresh Thick Curd (Dahi)",
    name_hi: "ताज़ा गाढ़ा दही",
    category: "dairy-bread",
    tag_en: "Probiotic",
    tag_hi: "ताज़ा दही",
    rating: 4.8,
    reviews: 1120,
    inStock: true,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&auto=format&fit=crop&q=80",
    emoji: "🥣",
    variants: [
      { unit: "400 g tub", price: 48, mrp: 55 },
      { unit: "1 kg bucket", price: 110, mrp: 130 }
    ],
    keywords: ["curd", "dahi", "dhaee", "yogurt", "दही", "मट्ठा", "chaas", "dairy"]
  },

  // 13. Aashirvaad Atta
  {
    id: "p13",
    name_en: "Aashirvaad Shudh Chakki Atta",
    name_hi: "आशीर्वाद शुद्ध चक्की आटा",
    category: "atta-rice",
    tag_en: "100% Whole Wheat",
    tag_hi: "100% साबुत गेहूं",
    rating: 4.9,
    reviews: 7300,
    inStock: true,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=80",
    emoji: "🌾",
    variants: [
      { unit: "5 kg", price: 245, mrp: 290 },
      { unit: "10 kg", price: 475, mrp: 560 }
    ],
    keywords: ["atta", "aata", "flour", "wheat flour", "aashirvaad", "आटा", "गेहूं का आटा", "चक्की आटा", "roti"]
  },

  // 14. Fortune Sunflower Oil
  {
    id: "p14",
    name_en: "Fortune Sunlite Refined Sunflower Oil",
    name_hi: "फॉर्च्यून सनलाइट रिफाइंड तेल",
    category: "atta-rice",
    tag_en: "Heart Healthy",
    tag_hi: "हार्ट हेल्दी",
    rating: 4.8,
    reviews: 3800,
    inStock: true,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&auto=format&fit=crop&q=80",
    emoji: "🌻",
    variants: [
      { unit: "1 Litre pouch", price: 135, mrp: 170 },
      { unit: "5 Litre can", price: 650, mrp: 820 }
    ],
    keywords: ["oil", "tel", "cooking oil", "sunflower oil", "refined oil", "तेल", "रिफाइंड तेल", "fortune"]
  },

  // 15. Tata Salt
  {
    id: "p15",
    name_en: "Tata Salt Vacuum Evaporated",
    name_hi: "टाटा नमक (देश का नमक)",
    category: "atta-rice",
    tag_en: "Desh Ka Namak",
    tag_hi: "देश का नमक",
    rating: 4.9,
    reviews: 9100,
    inStock: true,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&auto=format&fit=crop&q=80",
    emoji: "🧂",
    variants: [
      { unit: "1 kg", price: 27, mrp: 30 },
      { unit: "2 kg (combo pack)", price: 52, mrp: 60 }
    ],
    keywords: ["salt", "namak", "tata salt", "नमक", "टाटा नमक", "iodised salt"]
  },

  // 16. Basmati Rice
  {
    id: "p16",
    name_en: "India Gate Super Basmati Rice",
    name_hi: "इंडिया गेट सुपर बासमती चावल",
    category: "atta-rice",
    tag_en: "Aromatic Grains",
    tag_hi: "खुशबूदार बासमती",
    rating: 4.8,
    reviews: 2150,
    inStock: true,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&auto=format&fit=crop&q=80",
    emoji: "🍚",
    variants: [
      { unit: "1 kg", price: 149, mrp: 195 },
      { unit: "5 kg bag", price: 699, mrp: 890 }
    ],
    keywords: ["rice", "chawal", "chaawal", "basmati", "चावल", "बासमती", "pulao", "biryani"]
  },

  // 17. Toor Dal
  {
    id: "p17",
    name_en: "Tata Sampann Unpolished Toor Dal",
    name_hi: "टाटा सम्पन्न तुअर (अरहर) दाल",
    category: "atta-rice",
    tag_en: "Unpolished",
    tag_hi: "बिना पॉलिश",
    rating: 4.8,
    reviews: 1650,
    inStock: true,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=80",
    emoji: "🍲",
    variants: [
      { unit: "500 g", price: 88, mrp: 110 },
      { unit: "1 kg", price: 168, mrp: 210 }
    ],
    keywords: ["dal", "daal", "toor dal", "arhar", "दाल", "अरहर दाल", "तुअर दाल", "pulses"]
  },

  // 18. Lay's Chips
  {
    id: "p18",
    name_en: "Lay's India's Magic Masala Potato Chips",
    name_hi: "लेज़ इंडिया मैजिक मसाला चिप्स",
    category: "snacks-munchies",
    tag_en: "Spicy & Crunchy",
    tag_hi: "मसालेदार चिप्स",
    rating: 4.9,
    reviews: 6400,
    inStock: true,
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&auto=format&fit=crop&q=80",
    emoji: "🥔",
    variants: [
      { unit: "50 g pack", price: 20, mrp: 20 },
      { unit: "115 g party pack", price: 45, mrp: 50 }
    ],
    keywords: ["chips", "lays", "masala chips", "namkeen", "चिप्स", "लेज़", "snacks", "kurkure"]
  },

  // 19. Haldiram Bhujia
  {
    id: "p19",
    name_en: "Haldiram's Bikaneri Bhujia Sev",
    name_hi: "हल्दीराम बीकानेरी भुजिया सेव",
    category: "snacks-munchies",
    tag_en: "Chai Partner",
    tag_hi: "चाय के साथ",
    rating: 4.8,
    reviews: 3900,
    inStock: true,
    image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=500&auto=format&fit=crop&q=80",
    emoji: "🥨",
    variants: [
      { unit: "200 g pack", price: 52, mrp: 60 },
      { unit: "400 g pack", price: 99, mrp: 120 },
      { unit: "1 kg pack", price: 235, mrp: 280 }
    ],
    keywords: ["bhujia", "bikaneri bhujia", "sev", "namkeen", "haldiram", "भुजिया", "सेव", "नमकीन", "चाय"]
  },

  // 20. Parle-G
  {
    id: "p20",
    name_en: "Parle-G Original Glucose Biscuits",
    name_hi: "पारले-जी ग्लूकोज़ बिस्कुट",
    category: "snacks-munchies",
    tag_en: "All Time Fav",
    tag_hi: "सदाबहार",
    rating: 4.9,
    reviews: 8200,
    inStock: true,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500&auto=format&fit=crop&q=80",
    emoji: "🍪",
    variants: [
      { unit: "250 g pack", price: 25, mrp: 30 },
      { unit: "800 g family pack", price: 75, mrp: 90 }
    ],
    keywords: ["biscuit", "biscuits", "parle-g", "parle g", "glucose", "बिस्कुट", "पारले जी", "chai biscuit"]
  },

  // 21. Dairy Milk Silk
  {
    id: "p21",
    name_en: "Cadbury Dairy Milk Silk Chocolate",
    name_hi: "कैडबरी डेयरी मिल्क सिल्क चॉकलेट",
    category: "sweets-mithai",
    tag_en: "Silky Smooth",
    tag_hi: "सिल्क चॉकलेट",
    rating: 4.9,
    reviews: 5100,
    inStock: true,
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=500&auto=format&fit=crop&q=80",
    emoji: "🍫",
    variants: [
      { unit: "60 g bar", price: 75, mrp: 85 },
      { unit: "150 g large bar", price: 165, mrp: 190 }
    ],
    keywords: ["chocolate", "dairy milk", "silk", "cadbury", "mithai", "चॉकलेट", "डेयरी मिल्क", "sweets"]
  },

  // 22. Desi Ghee Besan Laddu (Taranagar Special Sweet)
  {
    id: "p22",
    name_en: "Desi Ghee Besan Laddu (Mithai)",
    name_hi: "शुद्ध देसी घी बेसन लड्डू (मिठाई)",
    category: "sweets-mithai",
    tag_en: "Shudh Desi Ghee",
    tag_hi: "शुद्ध देसी घी",
    rating: 4.9,
    reviews: 1450,
    inStock: true,
    image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=500&auto=format&fit=crop&q=80",
    emoji: "🟡",
    variants: [
      { unit: "250 g box", price: 110, mrp: 130 },
      { unit: "500 g box", price: 210, mrp: 250 },
      { unit: "1 kg box", price: 410, mrp: 490 }
    ],
    keywords: ["sweets", "mithai", "meethai", "laddu", "ladoo", "besan laddu", "मिठाई", "लड्डू", "बेसन के लड्डू", "देसी घी"]
  },

  // 23. Maggi Noodles
  {
    id: "p23",
    name_en: "Maggi 2-Minute Masala Noodles",
    name_hi: "मैगी 2-मिनट मसाला नूडल्स",
    category: "instant-food",
    tag_en: "Meri Maggi",
    tag_hi: "मेरी मैगी",
    rating: 4.9,
    reviews: 9800,
    inStock: true,
    image: "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=500&auto=format&fit=crop&q=80",
    emoji: "🍜",
    variants: [
      { unit: "4-Pack (280 g)", price: 56, mrp: 64 },
      { unit: "8-Pack (560 g)", price: 108, mrp: 125 }
    ],
    keywords: ["maggi", "noodles", "instant food", "masala noodles", "मैगी", "नूडल्स", "2 minute"]
  },

  // 24. Coca-Cola
  {
    id: "p24",
    name_en: "Coca-Cola Original Taste Chilled",
    name_hi: "कोका कोला चिल्ड बोतल",
    category: "cold-drinks",
    tag_en: "Chilled Delivery",
    tag_hi: "ठंडी बोतल",
    rating: 4.8,
    reviews: 4200,
    inStock: true,
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500&auto=format&fit=crop&q=80",
    emoji: "🥤",
    variants: [
      { unit: "750 ml bottle", price: 40, mrp: 45 },
      { unit: "1.25 Litre bottle", price: 65, mrp: 75 }
    ],
    keywords: ["coca cola", "coke", "cold drink", "soda", "कोका कोला", "कोक", "कोल्ड ड्रिंक"]
  },

  // 25. Tata Tea Gold
  {
    id: "p25",
    name_en: "Tata Tea Gold Leaf & Dust Blend",
    name_hi: "टाटा टी गोल्ड चायपत्ती",
    category: "tea-coffee",
    tag_en: "Rich Aroma",
    tag_hi: "कड़क खुशबू",
    rating: 4.9,
    reviews: 3100,
    inStock: true,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=80",
    emoji: "☕",
    variants: [
      { unit: "250 g pouch", price: 155, mrp: 180 },
      { unit: "500 g pouch", price: 295, mrp: 350 },
      { unit: "1 kg pouch", price: 580, mrp: 690 }
    ],
    keywords: ["tea", "chai", "chaipatti", "tata tea", "tata gold", "चाय", "चायपत्ती", "टाटा टी"]
  },

  // 26. Nescafe Coffee
  {
    id: "p26",
    name_en: "Nescafé Classic Instant Coffee Powder",
    name_hi: "नेस्कैफे क्लासिक कॉफ़ी",
    category: "tea-coffee",
    tag_en: "Pure Coffee",
    tag_hi: "शुद्ध कॉफ़ी",
    rating: 4.8,
    reviews: 1950,
    inStock: true,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80",
    emoji: "☕",
    variants: [
      { unit: "50 g glass jar", price: 185, mrp: 215 },
      { unit: "100 g glass jar", price: 345, mrp: 395 }
    ],
    keywords: ["coffee", "nescafe", "cold coffee", "instant coffee", "कॉफ़ी", "नेस्कैफे"]
  },

  // 27. Surf Excel
  {
    id: "p27",
    name_en: "Surf Excel Easy Wash Detergent Powder",
    name_hi: "सर्फ एक्सेल ईज़ी वॉश डिटर्जेंट",
    category: "cleaning",
    tag_en: "Daag Acche Hain",
    tag_hi: "दाग अच्छे हैं",
    rating: 4.9,
    reviews: 4500,
    inStock: true,
    image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=500&auto=format&fit=crop&q=80",
    emoji: "🧺",
    variants: [
      { unit: "1 kg pack", price: 139, mrp: 165 },
      { unit: "3 kg value pack", price: 399, mrp: 480 }
    ],
    keywords: ["surf", "surf excel", "detergent", "washing powder", "soap", "सर्फ", "डिटर्जेंट", "सफाई"]
  },

  // 28. Vim Liquid
  {
    id: "p28",
    name_en: "Vim Lemon Dishwash Liquid Gel",
    name_hi: "विम लेमन डिशवॉश जेल",
    category: "cleaning",
    tag_en: "Tough Grease",
    tag_hi: "बर्तन बार",
    rating: 4.8,
    reviews: 2800,
    inStock: true,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80",
    emoji: "🍋",
    variants: [
      { unit: "250 ml pouch", price: 55, mrp: 65 },
      { unit: "500 ml bottle", price: 105, mrp: 125 }
    ],
    keywords: ["vim", "dishwash", "bartan bar", "lemon gel", "विम", "बर्तन धोने का साबुन", "सफाई"]
  },

  // 29. Dettol Handwash
  {
    id: "p29",
    name_en: "Dettol Original Germ Protection Handwash",
    name_hi: "डेटॉल ओरिजिनल हैंडवॉश",
    category: "personal-care",
    tag_en: "100% Protection",
    tag_hi: "कीटाणुओं से सुरक्षा",
    rating: 4.9,
    reviews: 5200,
    inStock: true,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80",
    emoji: "🧼",
    variants: [
      { unit: "200 ml pump bottle", price: 89, mrp: 105 },
      { unit: "675 ml refill pouch", price: 99, mrp: 125 }
    ],
    keywords: ["dettol", "handwash", "soap", "sanitizer", "डेटॉल", "हैंडवॉश", "साबुन", "सुरक्षा"]
  },

  // 30. Gulab Jamun (Mithai)
  {
    id: "p30",
    name_en: "Bikaji Gulab Jamun Tin (Mithai)",
    name_hi: "बीकाजी गुलाब जामुन टिन (मिठाई)",
    category: "sweets-mithai",
    tag_en: "Festive Sweet",
    tag_hi: "त्योहारी मिठास",
    rating: 4.9,
    reviews: 2300,
    inStock: true,
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=500&auto=format&fit=crop&q=80",
    emoji: "🟤",
    variants: [
      { unit: "500 g tin", price: 125, mrp: 150 },
      { unit: "1 kg tin", price: 235, mrp: 280 }
    ],
    keywords: ["gulab jamun", "sweets", "mithai", "meethai", "गुलाब जामुन", "मिठाई", "bikaji", "sweet"]
  }
];

// Helper to get product price, mrp and discount for a specific selected variant index
export const getProductPricing = (product, variantIndex = 0) => {
  const variant = product.variants?.[variantIndex] || product.variants?.[0] || {
    unit: product.weight || "1 unit",
    price: product.price || 0,
    mrp: product.mrp || product.price || 0
  };
  const price = variant.price;
  const mrp = variant.mrp || price;
  const discountPercent = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  return {
    unit: variant.unit,
    price,
    mrp,
    discountPercent,
    discountLabel: discountPercent > 0 ? `${discountPercent}% OFF` : ""
  };
};

export const PROMO_BANNERS = [
  {
    id: "b1",
    tag: "TARANAGAR SPECIAL ⚡",
    title_en: "Fast Doorstep Grocery Delivery",
    title_hi: "घर बैठे ताज़ा राशन डिलीवरी",
    subtitle_en: "Fresh groceries delivered directly to your doorstep via WhatsApp",
    subtitle_hi: "व्हाट्सएप ऑर्डर से सीधा आपके घर तक ताज़ा सामान डिलीवरी",
    code: "JDFIRST",
    offer_en: "Flat ₹50 OFF on your first 3 orders",
    offer_hi: "पहले 3 ऑर्डर्स पर फ्लैट ₹50 की छूट",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80",
    bgGradient: "from-amber-400 via-yellow-400 to-amber-300",
    textColor: "text-stone-900",
    badgeBg: "bg-stone-900 text-yellow-300",
    illustration: "⚡🛵",
    cta_en: "Order Now",
    cta_hi: "अभी ऑर्डर करें"
  },
  {
    id: "b2",
    tag: "FARM TO FORK 🌱",
    title_en: "Mandi Se Sidha Aapke Ghar",
    title_hi: "मंडी से सीधा आपके घर",
    subtitle_en: "Crisp vegetables & juicy fresh fruits delivered daily at your doorstep",
    subtitle_hi: "ताज़ी सब्जियां और मौसमी फल रोज़ाना आपके दरवाज़े पर",
    code: "FRESH50",
    offer_en: "Up to 30% OFF on Fruits & Green Veggies",
    offer_hi: "फलों और हरी सब्जियों पर 30% तक छूट",
    image: "https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=800&auto=format&fit=crop&q=80",
    bgGradient: "from-emerald-700 via-green-600 to-emerald-500",
    textColor: "text-white",
    badgeBg: "bg-yellow-400 text-stone-900",
    illustration: "🥑🥦",
    cta_en: "Shop Greens",
    cta_hi: "सब्जियां देखें"
  },
  {
    id: "b3",
    tag: "CHAI & MITHAI ☕",
    title_en: "Chai, Namkeen aur Desi Mithai",
    title_hi: "चाय, भुजिया और देसी मिठाई",
    subtitle_en: "Stock up on Bikaneri Bhujia, Parle-G, Maggi & Desi Ghee Laddu",
    subtitle_hi: "बीकानेरी भुजिया, पारले-जी, मैगी और देसी घी लड्डू घर मंगवाएं",
    code: "SNACKFEST",
    offer_en: "Special Prices on Tea-Time Snacks",
    offer_hi: "चाय-नाश्ते पर खास बचत",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80",
    bgGradient: "from-amber-600 via-orange-500 to-amber-500",
    textColor: "text-white",
    badgeBg: "bg-white text-orange-600",
    illustration: "🥨☕",
    cta_en: "Explore Snacks",
    cta_hi: "नाश्ता देखें"
  }
];

export const TESTIMONIALS = [
  {
    id: "t1",
    name: "Sunita Sharma",
    role: "Ward No. 7, Taranagar",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
    comment: "तारानगर में ऐसी सेवा पहली बार देखी है! सुबह चाय का दूध खत्म हो गया था, JD Bazar से मंगाया और 12 मिनट में अमूल दूध घर पर आ गया। बहुत बढ़िया सर्विस।",
    rating: 5,
    time: "2 days ago",
    badge: "सत्यापित ग्राहक (Verified)"
  },
  {
    id: "t2",
    name: "Vikram Rathore",
    role: "Near Bus Stand, Taranagar",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
    comment: "मंडी जाने का झंझट खत्म। ताज़ा टमाटर, प्याज और फल सीधे घर पर उचित दामों में मिल जाते हैं। WhatsApp पर आसानी से ऑर्डर हो जाता है।",
    rating: 5,
    time: "Yesterday",
    badge: "नियमित ग्राहक"
  },
  {
    id: "t3",
    name: "Pooja Soni",
    role: "Sahawa Road, Taranagar",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80",
    comment: "त्योहार पर बीकाजी रसगुल्ले और देसी घी के लड्डू मंगाए थे। पैकिंग बहुत साफ-सुथरी थी और कैश ऑन डिलीवरी की सुविधा बहुत मददगार है।",
    rating: 5,
    time: "4 days ago",
    badge: "सत्यापित ग्राहक"
  }
];

// Popular search query chips when search box is empty
export const POPULAR_SEARCH_CHIPS = [
  { query: "दूध", label: "दूध" },
  { query: "आटा", label: "आटा" },
  { query: "चावल", label: "चावल" },
  { query: "मिठाई", label: "मिठाई" },
  { query: "फल", label: "फल" }
];
