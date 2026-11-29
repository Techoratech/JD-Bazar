import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Navigation,
  X,
  Check,
  Plus,
  AlertTriangle,
  MessageCircle,
  Home,
  Briefcase,
  Tag,
  Trash2,
  Edit2,
  Building2,
  Phone,
  User,
  Search,
  Sparkles
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG, isPincodeServiceable, getWhatsAppUrl } from '../config/siteConfig';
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

  // Mode: 'list' (pick/check pincode) or 'form' (add/edit address)
  const [viewMode, setViewMode] = useState('list');
  const [isDetecting, setIsDetecting] = useState(false);
  const [gpsError, setGpsError] = useState('');
  const [editingAddressId, setEditingAddressId] = useState(null);

  // Quick Pincode checker state
  const [inputPincode, setInputPincode] = useState('');
  const [pincodeCheckResult, setPincodeCheckResult] = useState(null);
  const [isLookingUpPincode, setIsLookingUpPincode] = useState(false);

  // Address form fields
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    houseNo: '',
    street: '',
    landmark: '',
    city: SITE_CONFIG.defaultLocation.city,
    state: SITE_CONFIG.defaultLocation.state,
    pincode: SITE_CONFIG.defaultLocation.pincode,
    type: 'Home',
    isDefault: true
  });
  const [formErrors, setFormErrors] = useState({});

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
    // Default initial Taranagar address
    return [
      {
        id: 'addr_default_1',
        name: 'Guest Customer',
        phone: '9694996133',
        houseNo: 'Ward No. 11',
        street: 'Near Main Market',
        landmark: 'Bus Stand',
        city: SITE_CONFIG.defaultLocation.city,
        state: SITE_CONFIG.defaultLocation.state,
        pincode: SITE_CONFIG.defaultLocation.pincode,
        type: 'Home',
        isDefault: true
      }
    ];
  });

  // Persist addresses
  useEffect(() => {
    try {
      localStorage.setItem('jd_bazar_addresses', JSON.stringify(savedAddresses));
    } catch (e) {
      console.error(e);
    }
  }, [savedAddresses]);

  if (!isOpen) return null;

  // Auto-lookup city & state from 6-digit Indian Pincode via India Post Postal API
  const lookupPincodeInfo = async (pin, updateForm = false) => {
    if (!/^[1-9][0-9]{5}$/.test(pin)) return null;
    setIsLookingUpPincode(true);
    try {
      const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const data = await response.json();
      setIsLookingUpPincode(false);
      if (Array.isArray(data) && data[0]?.Status === 'Success' && data[0].PostOffice?.length > 0) {
        const po = data[0].PostOffice[0];
        const cityFound = po.District || po.Block || po.Circle || po.Name;
        const stateFound = po.State || '';

        if (updateForm) {
          setFormData((prev) => ({
            ...prev,
            city: cityFound || prev.city,
            state: stateFound || prev.state
          }));
        }
        return { city: cityFound, state: stateFound, district: po.District };
      }
    } catch (err) {
      console.warn("Pincode lookup error:", err);
      setIsLookingUpPincode(false);
    }
    return null;
  };

  // Handle GPS location with reverse geocoding
  const handleDetectGPS = () => {
    setIsDetecting(true);
    setGpsError('');

    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;

          try {
            // Attempt reverse geocoding using OpenStreetMap Nominatim
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`
            );
            const data = await res.json();
            const addr = data?.address || {};

            const detectedCity = addr.city || addr.town || addr.village || addr.suburb || addr.county || SITE_CONFIG.defaultLocation.city;
            const detectedState = addr.state || SITE_CONFIG.defaultLocation.state;
            const detectedPincode = addr.postcode?.replace(/\D/g, '') || SITE_CONFIG.defaultLocation.pincode;
            const detectedRoad = addr.road || addr.neighbourhood || addr.suburb || 'Near Current Location';

            const newLoc = {
              name: `${detectedCity}, ${detectedPincode}`,
              sub: `${detectedRoad}, ${detectedCity}`,
              fullAddress: `${detectedRoad}, ${detectedCity}, ${detectedState} - ${detectedPincode}`,
              city: detectedCity,
              state: detectedState,
              pincode: detectedPincode,
              time: "Express",
              latitude: lat,
              longitude: lon
            };

            setIsDetecting(false);
            onSelectLocation(newLoc);
            onClose();
          } catch (e) {
            // Fallback gracefully
            setIsDetecting(false);
            const defaultLoc = {
              name: `${SITE_CONFIG.defaultLocation.city}, ${SITE_CONFIG.defaultLocation.pincode}`,
              sub: `${SITE_CONFIG.defaultLocation.locality}, ${SITE_CONFIG.defaultLocation.state}`,
              fullAddress: `${SITE_CONFIG.defaultLocation.locality}, ${SITE_CONFIG.defaultLocation.city}, ${SITE_CONFIG.defaultLocation.state} - ${SITE_CONFIG.defaultLocation.pincode}`,
              city: SITE_CONFIG.defaultLocation.city,
              state: SITE_CONFIG.defaultLocation.state,
              pincode: SITE_CONFIG.defaultLocation.pincode,
              time: "Express",
              latitude: lat,
              longitude: lon
            };
            onSelectLocation(defaultLoc);
            onClose();
          }
        },
        (err) => {
          console.warn("GPS detection failed or denied:", err);
          setIsDetecting(false);
          setGpsError(currentLang === 'hi' ? 'GPS अनुमति नहीं मिली। कृपया नीचे अपना पता दर्ज करें।' : 'Location access denied. Please enter your address below.');
        },
        { timeout: 8000, enableHighAccuracy: true }
      );
    } else {
      setIsDetecting(false);
      setGpsError(currentLang === 'hi' ? 'आपके डिवाइस में GPS उपलब्ध नहीं है।' : 'Geolocation not supported by device.');
    }
  };

  // Check pincode serviceability
  const handleCheckPincode = async (e) => {
    e?.preventDefault();
    const pin = inputPincode.trim();
    if (pin.length !== 6 || !/^[1-9][0-9]{5}$/.test(pin)) {
      setPincodeCheckResult({
        serviceable: false,
        invalidFormat: true,
        message: currentLang === 'hi' ? 'कृपया सही 6 अंकों का भारतीय पिनकोड दर्ज करें' : 'Please enter a valid 6-digit Indian pincode'
      });
      return;
    }

    const serviceable = isPincodeServiceable(pin);
    const lookup = await lookupPincodeInfo(pin);

    setPincodeCheckResult({
      serviceable,
      invalidFormat: false,
      city: lookup?.city || '',
      state: lookup?.state || '',
      pincode: pin
    });
  };

  // Quick apply pincode from check result
  const handleApplyCheckedPincode = () => {
    if (!pincodeCheckResult?.pincode) return;
    const pin = pincodeCheckResult.pincode;
    const cityName = pincodeCheckResult.city || 'India';
    const stateName = pincodeCheckResult.state || '';

    const newLoc = {
      name: `${cityName}, ${pin}`,
      sub: stateName ? `${stateName}, India` : 'All Over India Delivery',
      fullAddress: `${cityName}, ${stateName} - ${pin}`,
      city: cityName,
      state: stateName,
      pincode: pin,
      time: "Express"
    };

    onSelectLocation(newLoc);
    onClose();
  };

  // Quick pick from Popular Cities chip
  const handleSelectPopularCity = (cityObj) => {
    const newLoc = {
      name: `${cityObj.city}, ${cityObj.pincode}`,
      sub: `${cityObj.state}, India`,
      fullAddress: `${cityObj.city}, ${cityObj.state} - ${cityObj.pincode}`,
      city: cityObj.city,
      state: cityObj.state,
      pincode: cityObj.pincode,
      time: "Express"
    };
    onSelectLocation(newLoc);
    onClose();
  };

  // Open Form to Add New Address
  const handleOpenAddForm = () => {
    setEditingAddressId(null);
    setFormData({
      name: '',
      phone: '',
      houseNo: '',
      street: '',
      landmark: '',
      city: SITE_CONFIG.defaultLocation.city,
      state: SITE_CONFIG.defaultLocation.state,
      pincode: SITE_CONFIG.defaultLocation.pincode,
      type: 'Home',
      isDefault: true
    });
    setFormErrors({});
    setViewMode('form');
  };

  // Open Form to Edit an Existing Address
  const handleOpenEditForm = (addr, e) => {
    e.stopPropagation();
    setEditingAddressId(addr.id);
    setFormData({
      name: addr.name || '',
      phone: addr.phone || '',
      houseNo: addr.houseNo || '',
      street: addr.street || '',
      landmark: addr.landmark || '',
      city: addr.city || SITE_CONFIG.defaultLocation.city,
      state: addr.state || SITE_CONFIG.defaultLocation.state,
      pincode: addr.pincode || SITE_CONFIG.defaultLocation.pincode,
      type: addr.type || 'Home',
      isDefault: Boolean(addr.isDefault)
    });
    setFormErrors({});
    setViewMode('form');
  };

  // Save or Update Address
  const handleSaveAddress = (e) => {
    e.preventDefault();
    const errors = {};
    if (!formData.name.trim()) errors.name = currentLang === 'hi' ? 'पूरा नाम दर्ज करें' : 'Full Name is required';
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length !== 10) {
      errors.phone = currentLang === 'hi' ? '10 अंकों का सही मोबाइल नंबर दर्ज करें' : 'Valid 10-digit mobile number required';
    }
    if (!formData.street.trim()) errors.street = currentLang === 'hi' ? 'गली, मोहल्ला या सड़क का नाम दर्ज करें' : 'Street / Area is required';
    if (!formData.city.trim()) errors.city = currentLang === 'hi' ? 'शहर का नाम दर्ज करें' : 'City is required';
    if (!formData.state.trim()) errors.state = currentLang === 'hi' ? 'राज्य चुनें' : 'State is required';
    if (!formData.pincode.trim() || !/^[1-9][0-9]{5}$/.test(formData.pincode.trim())) {
      errors.pincode = currentLang === 'hi' ? 'सही 6 अंकों का भारतीय पिनकोड दर्ज करें' : 'Valid 6-digit Indian pincode required';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    let updatedList;
    let savedAddrObj;

    if (editingAddressId) {
      // Update existing address
      savedAddrObj = {
        id: editingAddressId,
        ...formData
      };
      updatedList = savedAddresses.map((a) =>
        a.id === editingAddressId ? savedAddrObj : formData.isDefault ? { ...a, isDefault: false } : a
      );
    } else {
      // Create new address
      savedAddrObj = {
        id: `addr_${Date.now()}`,
        ...formData
      };
      updatedList = formData.isDefault
        ? savedAddresses.map((a) => ({ ...a, isDefault: false }))
        : [...savedAddresses];
      updatedList.unshift(savedAddrObj);
    }

    setSavedAddresses(updatedList);

    // Format readable full address string for invoice & WhatsApp
    const landmarkPart = savedAddrObj.landmark ? `, Near ${savedAddrObj.landmark}` : '';
    const housePart = savedAddrObj.houseNo ? `${savedAddrObj.houseNo}, ` : '';
    const fullAddrString = `${savedAddrObj.name} | 📞 ${savedAddrObj.phone} | ${housePart}${savedAddrObj.street}${landmarkPart}, ${savedAddrObj.city}, ${savedAddrObj.state} - ${savedAddrObj.pincode}`;

    // Apply as active delivery location
    onSelectLocation({
      name: `${savedAddrObj.city}, ${savedAddrObj.pincode}`,
      sub: `${housePart}${savedAddrObj.street}`,
      fullAddress: fullAddrString,
      addressDetails: savedAddrObj,
      city: savedAddrObj.city,
      state: savedAddrObj.state,
      pincode: savedAddrObj.pincode,
      time: "Express"
    });

    setViewMode('list');
    onClose();
  };

  // Select an existing saved address
  const handleSelectSavedAddress = (addr) => {
    const updated = savedAddresses.map((a) => ({
      ...a,
      isDefault: a.id === addr.id
    }));
    setSavedAddresses(updated);

    const landmarkPart = addr.landmark ? `, Near ${addr.landmark}` : '';
    const housePart = addr.houseNo ? `${addr.houseNo}, ` : '';
    const fullAddrString = `${addr.name || 'Customer'} | 📞 ${addr.phone || ''} | ${housePart}${addr.street || ''}${landmarkPart}, ${addr.city}, ${addr.state || ''} - ${addr.pincode}`;

    onSelectLocation({
      name: `${addr.city}, ${addr.pincode}`,
      sub: `${housePart}${addr.street || ''}`,
      fullAddress: fullAddrString,
      addressDetails: addr,
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
      time: "Express"
    });
    onClose();
  };

  // Delete an address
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
          <div className="flex items-center justify-between p-4 sm:p-5 border-b border-stone-100 bg-surface-off sticky top-0 z-20">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-stone-900 tracking-tight">
                  {viewMode === 'form'
                    ? editingAddressId
                      ? (currentLang === 'hi' ? 'पता संपादित करें' : 'Edit Delivery Address')
                      : (currentLang === 'hi' ? 'नया पता जोड़ें' : 'Add New Address')
                    : (currentLang === 'hi' ? 'डिलीवरी का पता चुनें' : 'Select Delivery Location')}
                </h3>
                <span className="text-[10px] font-black uppercase tracking-wider bg-brand-green text-white px-2 py-0.5 rounded-full">
                  All India
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-stone-500 font-medium mt-0.5">
                {currentLang === 'hi'
                  ? 'पूरे भारत में एक्सप्रेस डिलीवरी — कोई भी शहर व पिनकोड दर्ज करें'
                  : 'Pan-India Express Delivery — Enter your address anywhere in India'}
              </p>
            </div>
            <button
              onClick={() => {
                if (viewMode === 'form') setViewMode('list');
                else onClose();
              }}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white hover:bg-stone-200 border border-stone-200 flex items-center justify-center text-stone-600 transition-colors"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          <div className="p-4 sm:p-5 space-y-4">
            {viewMode === 'list' ? (
              <>
                {/* 1. Use My Current Location (GPS) */}
                <button
                  onClick={handleDetectGPS}
                  disabled={isDetecting}
                  className="w-full flex items-center justify-between p-3.5 rounded-2xl border-2 border-brand-green/30 bg-brand-green-light hover:bg-brand-green/10 transition-all text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-green text-white flex items-center justify-center shadow-xs flex-shrink-0">
                      <Navigation className={`w-5 h-5 ${isDetecting ? 'animate-spin' : 'group-hover:rotate-12 transition-transform'}`} />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-brand-green flex items-center gap-1.5">
                        <span>{isDetecting ? t('location.detecting') : t('location.useGps')}</span>
                        <Sparkles className="w-3.5 h-3.5 text-amber-500 inline" />
                      </h4>
                      <p className="text-[10px] sm:text-[11px] text-stone-600 font-medium">
                        {currentLang === 'hi' ? 'ऑटोमैटिक पिनकोड व शहर का पता लगाएं' : 'Auto-detect exact pincode & city via GPS'}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black text-brand-green bg-white px-2 py-1 rounded-md shadow-2xs flex-shrink-0">
                    ⚡ {t('common.express') || 'EXPRESS'}
                  </span>
                </button>

                {gpsError && (
                  <p className="text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 p-2.5 rounded-xl">
                    ⚠️ {gpsError}
                  </p>
                )}

                {/* 2. Quick Indian Pincode Check & Auto-Fill */}
                <div className="bg-surface-off p-3.5 rounded-2xl border border-stone-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-stone-900 block">
                      {currentLang === 'hi' ? '6-अंकों का पिनकोड जांचें' : 'Check Any Indian Pincode'}
                    </label>
                    <span className="text-[10px] text-brand-green font-bold bg-brand-green-light px-2 py-0.5 rounded-md">
                      ✓ All Over India
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        maxLength={6}
                        placeholder={currentLang === 'hi' ? 'उदा. 331304 या 110001' : 'e.g. 331304, 110001, 400001'}
                        value={inputPincode}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '');
                          setInputPincode(val);
                          setPincodeCheckResult(null);
                          if (val.length === 6) {
                            lookupPincodeInfo(val);
                          }
                        }}
                        className="w-full text-xs font-semibold px-3 py-2.5 bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                      />
                      {isLookingUpPincode && (
                        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-stone-400 font-medium">
                          Finding...
                        </div>
                      )}
                    </div>
                    <button
                      onClick={handleCheckPincode}
                      className="bg-stone-900 text-white font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-black transition-all flex-shrink-0"
                    >
                      {t('location.check')}
                    </button>
                  </div>

                  {/* Feedback on Pincode */}
                  {pincodeCheckResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-3 rounded-xl text-xs space-y-2 ${
                        pincodeCheckResult.serviceable
                          ? 'bg-emerald-50 text-brand-green border border-emerald-200'
                          : 'bg-amber-50 text-stone-800 border border-amber-200'
                      }`}
                    >
                      {pincodeCheckResult.serviceable ? (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 font-bold text-stone-900">
                            <Check className="w-4 h-4 text-brand-green flex-shrink-0 stroke-[3]" />
                            <span>
                              {pincodeCheckResult.city ? `${pincodeCheckResult.city}, ` : ''}
                              {pincodeCheckResult.state ? `${pincodeCheckResult.state} ` : ''}
                              ({pincodeCheckResult.pincode}) — Deliverable!
                            </span>
                          </div>
                          <button
                            onClick={handleApplyCheckedPincode}
                            className="w-full py-1.5 rounded-lg bg-brand-green text-white font-bold text-xs hover:bg-brand-green-hover transition-colors"
                          >
                            {currentLang === 'hi' ? 'इस पिनकोड पर डिलीवर करें' : 'Deliver to this Pincode'}
                          </button>
                        </div>
                      ) : (
                        <p className="font-semibold text-amber-800">
                          {pincodeCheckResult.message || t('location.notServiceable')}
                        </p>
                      )}
                    </motion.div>
                  )}
                </div>

                {/* 3. Popular City Quick Chips */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-stone-600 block">
                    {currentLang === 'hi' ? '⚡ लोकप्रिय शहर (1-Tap Select):' : '⚡ Popular Cities (1-Tap Select):'}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {SITE_CONFIG.popularCities.slice(0, 8).map((cityItem) => (
                      <button
                        key={cityItem.city}
                        onClick={() => handleSelectPopularCity(cityItem)}
                        className="text-[11px] font-bold px-2.5 py-1 rounded-lg border border-stone-200 bg-surface-off hover:border-brand-green hover:bg-brand-green-light hover:text-brand-green transition-all"
                      >
                        {cityItem.city} ({cityItem.pincode})
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Saved Addresses List */}
                <div className="space-y-2.5 pt-2 border-t border-stone-100">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black uppercase tracking-wider text-stone-900">
                      {t('location.savedAddresses')}
                    </h4>
                    <button
                      onClick={handleOpenAddForm}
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
                              onClick={(e) => handleOpenEditForm(addr, e)}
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
              </>
            ) : (
              /* ===== FULL ADDRESS FORM (All Over India) ===== */
              <form onSubmit={handleSaveAddress} className="space-y-3">
                <div className="bg-brand-green-light/50 border border-brand-green/20 p-2.5 rounded-xl text-xs flex items-center gap-2 text-brand-green font-bold">
                  <Sparkles className="w-4 h-4 flex-shrink-0" />
                  <span>
                    {currentLang === 'hi'
                      ? 'पूरे भारत में डिलीवरी — अपना पिनकोड, शहर व पूरा पता दर्ज करें'
                      : 'Delivering All Over India — Enter your exact doorstep address'}
                  </span>
                </div>

                {/* Recipient Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[11px] font-bold text-stone-800 block mb-1">
                      {t('location.fullName')} *
                    </label>
                    <div className="relative">
                      <User className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="e.g. Ramesh Sharma"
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

                {/* House No & Street */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[11px] font-bold text-stone-800 block mb-1">
                      {t('location.houseNo')}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Flat 402, House No. 12"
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
                      placeholder="e.g. MG Road, Ward 11, Sector 4"
                      value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                      className="w-full text-xs font-semibold px-3 py-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                    />
                    {formErrors.street && <p className="text-[10px] text-red-500 font-medium mt-0.5">{formErrors.street}</p>}
                  </div>
                </div>

                {/* Landmark */}
                <div>
                  <label className="text-[11px] font-bold text-stone-800 block mb-1">
                    {t('location.landmark')}
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Near Government Hospital / City Mall / Main Market"
                    value={formData.landmark}
                    onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                    className="w-full text-xs font-semibold px-3 py-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                  />
                </div>

                {/* Pincode, City & State (All Over India) */}
                <div className="grid grid-cols-3 gap-2">
                  {/* Pincode */}
                  <div>
                    <label className="text-[11px] font-bold text-stone-800 block mb-1">
                      {t('location.pincode')} *
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="6 digits"
                      value={formData.pincode}
                      onChange={(e) => {
                        const pin = e.target.value.replace(/\D/g, '');
                        setFormData({ ...formData, pincode: pin });
                        if (pin.length === 6) {
                          lookupPincodeInfo(pin, true);
                        }
                      }}
                      className="w-full text-xs font-bold px-3 py-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green font-mono"
                    />
                    {formErrors.pincode && <p className="text-[10px] text-red-500 font-medium mt-0.5">{formErrors.pincode}</p>}
                  </div>

                  {/* City (Free text for any Indian City) */}
                  <div>
                    <label className="text-[11px] font-bold text-stone-800 block mb-1">
                      {t('location.city')} *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Taranagar, Jaipur"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full text-xs font-semibold px-3 py-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                    />
                    {formErrors.city && <p className="text-[10px] text-red-500 font-medium mt-0.5">{formErrors.city}</p>}
                  </div>

                  {/* State (All 36 Indian States/UTs) */}
                  <div>
                    <label className="text-[11px] font-bold text-stone-800 block mb-1">
                      {t('location.state') || 'State'} *
                    </label>
                    <select
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full text-xs font-semibold px-2 py-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                    >
                      {SITE_CONFIG.indianStates.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    {formErrors.state && <p className="text-[10px] text-red-500 font-medium mt-0.5">{formErrors.state}</p>}
                  </div>
                </div>

                {/* Address Type Tag Selector */}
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

                {/* Buttons */}
                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className="flex-1 py-3 rounded-2xl border border-stone-200 text-xs font-bold text-stone-600 hover:bg-stone-50 transition-colors"
                  >
                    {t('common.cancel')}
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-2xl bg-brand-green hover:bg-brand-green-hover text-white text-xs font-black shadow-sm transition-all active:scale-98"
                  >
                    {t('location.saveAndDeliver')}
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
