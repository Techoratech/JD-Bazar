import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Navigation,
  X,
  Check,
  Plus,
  Home,
  Briefcase,
  Tag,
  Trash2,
  Edit2,
  Building2,
  Phone,
  User,
  Search,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG, isPincodeServiceable, formatPrice } from '../config/siteConfig';
import { INDIAN_STATES_AND_CITIES, ALL_INDIAN_STATES, getCitiesForState } from '../data/indiaLocations';
import useIsMobile from '../hooks/useIsMobile';

export default function LocationModal({
  isOpen,
  onClose,
  selectedLocation,
  onSelectLocation
}) {
  const isMobile = useIsMobile();
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'en';

  // Active View Mode: 'list' (saved addresses & quick pick) or 'form' (add/edit address)
  const [viewMode, setViewMode] = useState('form');
  const [isDetecting, setIsDetecting] = useState(false);
  const [gpsStatus, setGpsStatus] = useState({ state: 'idle', message: '', data: null });
  const [editingAddressId, setEditingAddressId] = useState(null);

  // Address form fields with Pan-India state & city dropdowns
  const [selectedState, setSelectedState] = useState('Rajasthan');
  const [selectedCity, setSelectedCity] = useState('Taranagar');
  const [isCustomCity, setIsCustomCity] = useState(false);
  const [customCityText, setCustomCityText] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    houseNo: '',
    street: '',
    landmark: '',
    pincode: '331304',
    type: 'Home',
    isDefault: true
  });
  const [formErrors, setFormErrors] = useState({});
  const [isLookingUpPincode, setIsLookingUpPincode] = useState(false);

  // Saved addresses from localStorage
  const [savedAddresses, setSavedAddresses] = useState(() => {
    try {
      const saved = localStorage.getItem('jd_bazar_addresses');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return [
      {
        id: 'addr_default_1',
        name: 'Guest Customer',
        phone: '9694996133',
        houseNo: 'Ward No. 11',
        street: 'Near Main Market',
        landmark: 'Bus Stand',
        city: 'Taranagar',
        state: 'Rajasthan',
        pincode: '331304',
        type: 'Home',
        isDefault: true
      }
    ];
  });

  // Keep localStorage updated
  useEffect(() => {
    try {
      localStorage.setItem('jd_bazar_addresses', JSON.stringify(savedAddresses));
    } catch (e) {
      console.error(e);
    }
  }, [savedAddresses]);

  // When state changes, update city list and default city
  const citiesInState = getCitiesForState(selectedState);

  const handleStateChange = (newState) => {
    setSelectedState(newState);
    const newCities = getCitiesForState(newState);
    if (newCities.length > 0) {
      setSelectedCity(newCities[0]);
      setIsCustomCity(false);
    } else {
      setSelectedCity('Other');
      setIsCustomCity(true);
    }
  };

  if (!isOpen) return null;

  // Real-time GPS Detection with BigDataCloud Reverse Geocoding (CORS-friendly, accurate in India)
  const handleDetectGPS = () => {
    setIsDetecting(true);
    setGpsStatus({ state: 'detecting', message: currentLang === 'hi' ? 'लाइव GPS स्थान खोज रहे हैं...' : 'Detecting your live GPS location...' });

    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          try {
            // Call BigDataCloud reverse geocode client (free, client-side, CORS enabled)
            const res = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
            );
            const data = await res.json();

            const detectedCity = data.city || data.locality || data.principalSubdivision || 'Detected City';
            let detectedState = data.principalSubdivision || 'Rajasthan';
            const detectedPincode = data.postcode?.replace(/\D/g, '') || '';
            const detectedRoad = data.locality || data.plusCode || 'Current Location';

            // Match state in list
            const matchedState = ALL_INDIAN_STATES.find(
              (s) => s.toLowerCase() === detectedState.toLowerCase() || detectedState.toLowerCase().includes(s.toLowerCase())
            ) || ALL_INDIAN_STATES[0];

            setSelectedState(matchedState);

            // Check if detected city matches state cities
            const stateCities = getCitiesForState(matchedState);
            const matchedCity = stateCities.find(
              (c) => c.toLowerCase() === detectedCity.toLowerCase()
            );

            if (matchedCity) {
              setSelectedCity(matchedCity);
              setIsCustomCity(false);
            } else {
              setSelectedCity('Other');
              setIsCustomCity(true);
              setCustomCityText(detectedCity);
            }

            if (detectedPincode && detectedPincode.length === 6) {
              setFormData((prev) => ({ ...prev, pincode: detectedPincode }));
            }

            // Create location object
            const locationName = `${detectedCity}${detectedPincode ? `, ${detectedPincode}` : ''}`;
            const fullAddress = `${detectedRoad}, ${detectedCity}, ${matchedState}${detectedPincode ? ' - ' + detectedPincode : ''}`;

            const newLoc = {
              name: locationName,
              sub: `${detectedRoad}, ${detectedCity}`,
              fullAddress,
              addressDetails: {
                name: formData.name || 'Guest Customer',
                phone: formData.phone || '',
                houseNo: '',
                street: detectedRoad,
                landmark: 'Detected via GPS',
                city: detectedCity,
                state: matchedState,
                pincode: detectedPincode || '331304',
                type: 'Home'
              },
              city: detectedCity,
              state: matchedState,
              pincode: detectedPincode || '331304',
              time: 'Express',
              latitude: lat,
              longitude: lon
            };

            setIsDetecting(false);
            setGpsStatus({
              state: 'success',
              message: `✓ ${detectedCity}, ${matchedState} (${detectedPincode || 'GPS'})`,
              data: newLoc
            });

            // Automatically apply location
            onSelectLocation(newLoc);
          } catch (e) {
            console.warn("Reverse geocode failed:", e);
            setIsDetecting(false);
            setGpsStatus({
              state: 'error',
              message: currentLang === 'hi' ? 'GPS पता नहीं लगा सका। कृपया नीचे राज्य व शहर चुनें।' : 'Could not resolve address. Please select State & City below.'
            });
          }
        },
        (err) => {
          console.warn("GPS Permission or Device Error:", err);
          setIsDetecting(false);
          let errMsg = currentLang === 'hi' ? 'GPS अनुमति अस्वीकार कर दी गई।' : 'Location permission denied by browser.';
          if (err.code === 2) errMsg = currentLang === 'hi' ? 'GPS सिग्नल नहीं मिला।' : 'GPS signal unavailable.';
          if (err.code === 3) errMsg = currentLang === 'hi' ? 'GPS का समय समाप्त हो गया।' : 'Location request timed out.';
          setGpsStatus({ state: 'error', message: errMsg });
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    } else {
      setIsDetecting(false);
      setGpsStatus({
        state: 'error',
        message: currentLang === 'hi' ? 'आपके डिवाइस में GPS समर्थित नहीं है।' : 'Geolocation not supported by device.'
      });
    }
  };

  // Pincode lookup via India Post Postal API
  const handlePincodeChange = async (e) => {
    const val = e.target.value.replace(/\D/g, '');
    setFormData((prev) => ({ ...prev, pincode: val }));

    if (val.length === 6 && /^[1-9][0-9]{5}$/.test(val)) {
      setIsLookingUpPincode(true);
      try {
        const res = await fetch(`https://api.postalpincode.in/pincode/${val}`);
        const data = await res.json();
        setIsLookingUpPincode(false);

        if (Array.isArray(data) && data[0]?.Status === 'Success' && data[0]?.PostOffice?.length > 0) {
          const po = data[0].PostOffice[0];
          const postState = po.State;
          const postDistrict = po.District || po.Name;

          // Match state
          const matchedSt = ALL_INDIAN_STATES.find(
            (s) => s.toLowerCase() === postState?.toLowerCase() || postState?.toLowerCase().includes(s.toLowerCase())
          );

          if (matchedSt) {
            setSelectedState(matchedSt);
            const stateCities = getCitiesForState(matchedSt);
            const matchedC = stateCities.find(
              (c) => c.toLowerCase() === postDistrict?.toLowerCase()
            );

            if (matchedC) {
              setSelectedCity(matchedC);
              setIsCustomCity(false);
            } else {
              setSelectedCity('Other');
              setIsCustomCity(true);
              setCustomCityText(postDistrict);
            }
          }
        }
      } catch (err) {
        console.warn("Pincode API lookup error:", err);
        setIsLookingUpPincode(false);
      }
    }
  };

  // Save / Update Address Form Submission
  const handleSaveAddress = (e) => {
    e.preventDefault();
    const finalCity = isCustomCity ? customCityText.trim() : selectedCity;
    const errors = {};

    if (!formData.name.trim()) errors.name = currentLang === 'hi' ? 'पूरा नाम लिखें' : 'Full Name is required';
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length !== 10) {
      errors.phone = currentLang === 'hi' ? '10 अंकों का वैध मोबाइल नंबर दर्ज करें' : 'Valid 10-digit mobile number required';
    }
    if (!formData.street.trim()) errors.street = currentLang === 'hi' ? 'गली / मोहल्ला / सड़क दर्ज करें' : 'Street / Area is required';
    if (!finalCity) errors.city = currentLang === 'hi' ? 'शहर का नाम चुनें या दर्ज करें' : 'City is required';
    if (!selectedState) errors.state = currentLang === 'hi' ? 'राज्य चुनें' : 'State is required';
    if (!formData.pincode.trim() || !/^[1-9][0-9]{5}$/.test(formData.pincode.trim())) {
      errors.pincode = currentLang === 'hi' ? '6-अंकों का भारतीय पिनकोड दर्ज करें' : 'Valid 6-digit Indian pincode required';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const savedAddrObj = {
      id: editingAddressId || `addr_${Date.now()}`,
      name: formData.name.trim(),
      phone: cleanPhone,
      houseNo: formData.houseNo.trim(),
      street: formData.street.trim(),
      landmark: formData.landmark.trim(),
      city: finalCity,
      state: selectedState,
      pincode: formData.pincode.trim(),
      type: formData.type || 'Home',
      isDefault: Boolean(formData.isDefault)
    };

    let updatedList;
    if (editingAddressId) {
      updatedList = savedAddresses.map((a) =>
        a.id === editingAddressId ? savedAddrObj : formData.isDefault ? { ...a, isDefault: false } : a
      );
    } else {
      updatedList = formData.isDefault
        ? savedAddresses.map((a) => ({ ...a, isDefault: false }))
        : [...savedAddresses];
      updatedList.unshift(savedAddrObj);
    }

    setSavedAddresses(updatedList);

    // Build standard readable full address string
    const housePart = savedAddrObj.houseNo ? `${savedAddrObj.houseNo}, ` : '';
    const landmarkPart = savedAddrObj.landmark ? `, Near ${savedAddrObj.landmark}` : '';
    const fullAddress = `${savedAddrObj.name} | 📞 ${savedAddrObj.phone} | ${housePart}${savedAddrObj.street}${landmarkPart}, ${savedAddrObj.city}, ${savedAddrObj.state} - ${savedAddrObj.pincode}`;

    onSelectLocation({
      name: `${savedAddrObj.city}, ${savedAddrObj.pincode}`,
      sub: `${housePart}${savedAddrObj.street}`,
      fullAddress,
      addressDetails: savedAddrObj,
      city: savedAddrObj.city,
      state: savedAddrObj.state,
      pincode: savedAddrObj.pincode,
      time: 'Express'
    });

    onClose();
  };

  // Select a saved address with 1 tap
  const handleSelectSavedAddress = (addr) => {
    const updated = savedAddresses.map((a) => ({
      ...a,
      isDefault: a.id === addr.id
    }));
    setSavedAddresses(updated);

    const housePart = addr.houseNo ? `${addr.houseNo}, ` : '';
    const landmarkPart = addr.landmark ? `, Near ${addr.landmark}` : '';
    const fullAddress = `${addr.name || 'Customer'} | 📞 ${addr.phone || ''} | ${housePart}${addr.street || ''}${landmarkPart}, ${addr.city}, ${addr.state || ''} - ${addr.pincode}`;

    onSelectLocation({
      name: `${addr.city}, ${addr.pincode}`,
      sub: `${housePart}${addr.street || ''}`,
      fullAddress,
      addressDetails: addr,
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
      time: 'Express'
    });
    onClose();
  };

  // Open Edit Form for an existing address
  const handleOpenEdit = (addr, e) => {
    e.stopPropagation();
    setEditingAddressId(addr.id);

    // Match state and city
    setSelectedState(addr.state || 'Rajasthan');
    const stateCities = getCitiesForState(addr.state || 'Rajasthan');
    if (stateCities.includes(addr.city)) {
      setSelectedCity(addr.city);
      setIsCustomCity(false);
    } else {
      setSelectedCity('Other');
      setIsCustomCity(true);
      setCustomCityText(addr.city || '');
    }

    setFormData({
      name: addr.name || '',
      phone: addr.phone || '',
      houseNo: addr.houseNo || '',
      street: addr.street || '',
      landmark: addr.landmark || '',
      pincode: addr.pincode || '331304',
      type: addr.type || 'Home',
      isDefault: Boolean(addr.isDefault)
    });
    setFormErrors({});
    setViewMode('form');
  };

  // Delete saved address
  const handleDeleteAddress = (id, e) => {
    e.stopPropagation();
    if (savedAddresses.length <= 1) return;
    setSavedAddresses(savedAddresses.filter((a) => a.id !== id));
  };

  return (
    <AnimatePresence>
      <div
        onClick={(e) => e.target === e.currentTarget && onClose()}
        className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 bg-black/60 backdrop-blur-sm"
      >
        <motion.div
          initial={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.95, y: 20 }}
          transition={isMobile ? { type: 'spring', damping: 30, stiffness: 320 } : { duration: 0.2 }}
          className="bg-white rounded-t-3xl md:rounded-3xl relative max-h-[92vh] overflow-y-auto pb-[env(safe-area-inset-bottom)] md:pb-0 max-w-lg w-full shadow-2xl border border-stone-100"
        >
          {/* Mobile Handle Pill */}
          <div className="md:hidden absolute top-2.5 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-stone-300 z-30" />

          {/* Modal Header */}
          <div className="p-4 sm:p-5 border-b border-stone-100 bg-surface-off sticky top-0 z-20 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-stone-900 tracking-tight">
                  {currentLang === 'hi' ? 'डिलीवरी का पता चुनें' : 'Delivery Address'}
                </h3>
                <span className="text-[10px] font-black uppercase tracking-wider bg-brand-green text-white px-2 py-0.5 rounded-full">
                  All Over India
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-stone-500 font-medium mt-0.5">
                {currentLang === 'hi'
                  ? 'पूरे भारत में डिलीवरी — राज्य, शहर व पिनकोड चुनें'
                  : 'Delivering Across India — Select State, City & Pincode'}
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white hover:bg-stone-200 border border-stone-200 flex items-center justify-center text-stone-600 transition-colors"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          <div className="p-4 sm:p-5 space-y-4">
            {/* 1. Live GPS Auto-Detection Button (High Priority) */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={handleDetectGPS}
                disabled={isDetecting}
                className="w-full flex items-center justify-between p-3.5 rounded-2xl border-2 border-brand-green/30 bg-brand-green-light hover:bg-brand-green/10 transition-all text-left group shadow-xs active:scale-98"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-green text-white flex items-center justify-center shadow-xs flex-shrink-0">
                    <Navigation className={`w-5 h-5 ${isDetecting ? 'animate-spin' : 'group-hover:rotate-12 transition-transform'}`} />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-brand-green flex items-center gap-1.5">
                      <span>{isDetecting ? (currentLang === 'hi' ? 'लाइव GPS स्थान खोज रहे हैं...' : 'Detecting your live location...') : (currentLang === 'hi' ? 'मेरा वर्तमान स्थान चुनें (GPS)' : 'Detect my exact location (GPS)')}</span>
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 inline" />
                    </h4>
                    <p className="text-[10px] sm:text-[11px] text-stone-600 font-medium">
                      {currentLang === 'hi' ? '1-क्लिक में सटीक शहर, राज्य व पिनकोड पाएं' : '1-click auto-detect exact City, State & Pincode'}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-black text-brand-green bg-white px-2 py-1 rounded-md shadow-2xs flex-shrink-0">
                  ⚡ GPS
                </span>
              </button>

              {/* GPS Result Message */}
              {gpsStatus.state === 'success' && (
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-brand-green flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 stroke-[3] text-brand-green flex-shrink-0" />
                    <span>{gpsStatus.message}</span>
                  </div>
                  <button
                    onClick={onClose}
                    className="text-[10px] font-black uppercase underline text-brand-green"
                  >
                    Done
                  </button>
                </div>
              )}

              {gpsStatus.state === 'error' && (
                <p className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-medium text-amber-800">
                  ⚠️ {gpsStatus.message}
                </p>
              )}
            </div>

            {/* View Mode Switcher: [Enter Full Address] vs [Saved Addresses (N)] */}
            <div className="flex rounded-xl bg-stone-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setViewMode('form');
                  setEditingAddressId(null);
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-black transition-all ${
                  viewMode === 'form' ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                {editingAddressId ? (currentLang === 'hi' ? 'पता बदलें' : 'Edit Address') : (currentLang === 'hi' ? 'नया पता दर्ज करें (All India)' : 'Enter Address (All India)')}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-black transition-all ${
                  viewMode === 'list' ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                {currentLang === 'hi' ? `सहेजे गए पते (${savedAddresses.length})` : `Saved Addresses (${savedAddresses.length})`}
              </button>
            </div>

            {viewMode === 'form' ? (
              /* ===== FULL ADDRESS FORM (All Over India) ===== */
              <form onSubmit={handleSaveAddress} className="space-y-3">
                {/* 1. STATE & CITY DROPDOWNS (ALL OVER INDIA) */}
                <div className="bg-surface-off p-3 rounded-2xl border border-stone-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-900">
                      📍 {currentLang === 'hi' ? 'राज्य व शहर चुनें (पूरा भारत)' : 'Select State & City (All Over India)'}
                    </span>
                    <span className="text-[10px] text-brand-green font-bold bg-brand-green-light px-2 py-0.5 rounded-md">
                      Pan-India
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {/* STATE DROPDOWN (All 36 Indian States/UTs) */}
                    <div>
                      <label className="text-[11px] font-bold text-stone-700 block mb-1">
                        {currentLang === 'hi' ? 'राज्य (State) *' : 'State *'}
                      </label>
                      <div className="relative">
                        <select
                          value={selectedState}
                          onChange={(e) => handleStateChange(e.target.value)}
                          className="w-full text-xs font-bold p-2.5 bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green appearance-none pr-8 cursor-pointer"
                        >
                          {ALL_INDIAN_STATES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-stone-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    {/* CITY DROPDOWN (All cities of that state) */}
                    <div>
                      <label className="text-[11px] font-bold text-stone-700 block mb-1">
                        {currentLang === 'hi' ? 'शहर / कस्बा (City) *' : 'City / Town *'}
                      </label>
                      <div className="relative">
                        <select
                          value={isCustomCity ? 'Other' : selectedCity}
                          onChange={(e) => {
                            if (e.target.value === 'Other') {
                              setIsCustomCity(true);
                              setSelectedCity('Other');
                            } else {
                              setIsCustomCity(false);
                              setSelectedCity(e.target.value);
                            }
                          }}
                          className="w-full text-xs font-bold p-2.5 bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green appearance-none pr-8 cursor-pointer"
                        >
                          {citiesInState.map((ct) => (
                            <option key={ct} value={ct}>
                              {ct}
                            </option>
                          ))}
                          <option value="Other">+ {currentLang === 'hi' ? 'अन्य शहर / कस्बा टाइप करें' : 'Other / Enter Custom City'}</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-stone-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Custom City Text Input (If chosen Other or not in list) */}
                  {isCustomCity && (
                    <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
                      <label className="text-[11px] font-bold text-stone-700 block mb-1">
                        {currentLang === 'hi' ? 'अपना शहर / कस्बा / गाँव लिखें *' : 'Enter your City / Town / Village *'}
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Taranagar, Ratangarh, Muzaffarpur, Noida"
                        value={customCityText}
                        onChange={(e) => setCustomCityText(e.target.value)}
                        className="w-full text-xs font-semibold px-3 py-2 bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                      />
                    </motion.div>
                  )}
                </div>

                {/* 2. PINCODE (6-Digit Indian Pincode) */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-bold text-stone-800">
                      {t('location.pincode')} (6 Digits) *
                    </label>
                    <span className="text-[10px] text-stone-500 font-medium">
                      {isLookingUpPincode ? 'Auto-detecting city...' : 'Auto-fills City & State'}
                    </span>
                  </div>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="e.g. 331304, 110001, 800001"
                    value={formData.pincode}
                    onChange={handlePincodeChange}
                    className="w-full text-xs font-bold px-3 py-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green font-mono"
                  />
                  {formErrors.pincode && <p className="text-[10px] text-red-500 font-medium mt-0.5">{formErrors.pincode}</p>}
                </div>

                {/* 3. RECIPIENT NAME & 10-DIGIT MOBILE */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[11px] font-bold text-stone-800 block mb-1">
                      {t('location.fullName')} *
                    </label>
                    <div className="relative">
                      <User className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="e.g. Rahul Kumar"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full text-xs font-semibold pl-8 pr-3 py-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                      />
                    </div>
                    {formErrors.name && <p className="text-[10px] text-red-500 font-medium mt-0.5">{formErrors.name}</p>}
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-stone-800 block mb-1">
                      {t('location.mobileNumber')} *
                    </label>
                    <div className="relative">
                      <Phone className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="10 digit mobile"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                        className="w-full text-xs font-semibold pl-8 pr-3 py-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green font-mono"
                      />
                    </div>
                    {formErrors.phone && <p className="text-[10px] text-red-500 font-medium mt-0.5">{formErrors.phone}</p>}
                  </div>
                </div>

                {/* 4. HOUSE NO & STREET */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[11px] font-bold text-stone-800 block mb-1">
                      {t('location.houseNo')}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ward No. 11, Flat 3B"
                      value={formData.houseNo}
                      onChange={(e) => setFormData({ ...formData, houseNo: e.target.value })}
                      className="w-full text-xs font-semibold px-3 py-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-stone-800 block mb-1">
                      {t('location.street')} *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Near Bus Stand, Main Market"
                      value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                      className="w-full text-xs font-semibold px-3 py-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                    />
                    {formErrors.street && <p className="text-[10px] text-red-500 font-medium mt-0.5">{formErrors.street}</p>}
                  </div>
                </div>

                {/* 5. LANDMARK */}
                <div>
                  <label className="text-[11px] font-bold text-stone-800 block mb-1">
                    {t('location.landmark')}
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Near Government School / Shiv Mandir"
                    value={formData.landmark}
                    onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                    className="w-full text-xs font-semibold px-3 py-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                  />
                </div>

                {/* 6. ADDRESS TYPE TAG */}
                <div>
                  <label className="text-[11px] font-bold text-stone-800 block mb-1">
                    {t('location.addressType')}
                  </label>
                  <div className="flex gap-2">
                    {[
                      { key: 'Home', label: t('location.home') || 'Home', icon: Home },
                      { key: 'Work', label: t('location.shop') || 'Work / Shop', icon: Briefcase },
                      { key: 'Other', label: t('location.other') || 'Other', icon: Tag }
                    ].map((item) => {
                      const Icon = item.icon;
                      const active = formData.type === item.key;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => setFormData({ ...formData, type: item.key })}
                          className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                            active
                              ? 'bg-brand-green text-white border-brand-green shadow-xs'
                              : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submit Buttons */}
                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 py-3 rounded-2xl border border-stone-200 text-xs font-bold text-stone-600 hover:bg-stone-50 transition-colors"
                  >
                    {t('common.cancel')}
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-2xl bg-brand-green hover:bg-brand-green-hover text-white text-xs font-black shadow-sm transition-all active:scale-98"
                  >
                    {editingAddressId ? (currentLang === 'hi' ? 'पता अपडेट करें' : 'Update Address') : (currentLang === 'hi' ? 'सहेजें व डिलीवर करें' : 'Save & Deliver Here')}
                  </button>
                </div>
              </form>
            ) : (
              /* ===== SAVED ADDRESSES LIST ===== */
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black uppercase tracking-wider text-stone-900">
                    {currentLang === 'hi' ? 'सहेजे गए पते' : 'Your Saved Addresses'}
                  </h4>
                  <button
                    onClick={() => {
                      setEditingAddressId(null);
                      setViewMode('form');
                    }}
                    className="text-xs font-black text-brand-green hover:underline flex items-center gap-1 bg-brand-green-light px-2.5 py-1 rounded-lg"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[3]" />
                    <span>{t('location.addNewAddress')}</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {savedAddresses.map((addr) => {
                    const isSelected =
                      selectedLocation?.pincode === addr.pincode &&
                      (selectedLocation?.sub?.includes(addr.street) ||
                        selectedLocation?.name?.includes(addr.city));

                    return (
                      <div
                        key={addr.id}
                        onClick={() => handleSelectSavedAddress(addr)}
                        className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all flex items-start justify-between gap-3 ${
                          isSelected
                            ? 'border-brand-green bg-brand-green-light/40 shadow-xs ring-1 ring-brand-green/30'
                            : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                        }`}
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-xl bg-white border border-stone-200 flex items-center justify-center flex-shrink-0 mt-0.5 text-stone-700">
                            {addr.type === 'Work' || addr.type === 'Shop' ? (
                              <Briefcase className="w-4 h-4 text-stone-700" />
                            ) : (
                              <Home className="w-4 h-4 text-brand-green" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-xs font-black text-stone-900">
                                {addr.type || 'Home'}
                              </span>
                              {addr.name && (
                                <span className="text-[11px] text-stone-600 font-bold">
                                  • {addr.name}
                                </span>
                              )}
                              {addr.isDefault && (
                                <span className="text-[9px] font-black uppercase text-brand-green bg-white px-1.5 py-0.5 rounded border border-brand-green/30">
                                  Default
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-stone-600 line-clamp-2 mt-1 leading-snug">
                              {addr.houseNo ? addr.houseNo + ', ' : ''}
                              {addr.street}
                              {addr.landmark ? `, Near ${addr.landmark}` : ''}, {addr.city}, {addr.state} - {addr.pincode}
                            </p>
                            {addr.phone && (
                              <p className="text-[11px] text-stone-500 font-mono mt-1 flex items-center gap-1">
                                <Phone className="w-3 h-3 text-stone-400" />
                                <span>+91 {addr.phone}</span>
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 flex-shrink-0">
                          <button
                            onClick={(e) => handleOpenEdit(addr, e)}
                            className="p-1.5 text-stone-500 hover:text-stone-900 hover:bg-white rounded-lg border border-transparent hover:border-stone-200 transition-all"
                            title="Edit address"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          {savedAddresses.length > 1 && (
                            <button
                              onClick={(e) => handleDeleteAddress(addr.id, e)}
                              className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                              title="Delete address"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {isSelected && (
                            <span className="w-6 h-6 rounded-full bg-brand-green text-white flex items-center justify-center shadow-xs">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
