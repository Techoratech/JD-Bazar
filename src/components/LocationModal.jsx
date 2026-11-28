import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, X, Check, Plus, AlertTriangle, MessageCircle, Home, Briefcase, Tag, Trash2 } from 'lucide-react';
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
  const { t } = useTranslation();

  // Mode: 'list' (pick/check pincode) or 'form' (add new detailed address)
  const [viewMode, setViewMode] = useState('list');
  const [isDetecting, setIsDetecting] = useState(false);

  // Pincode checker state
  const [inputPincode, setInputPincode] = useState('');
  const [pincodeCheckResult, setPincodeCheckResult] = useState(null); // { serviceable: boolean } | null

  // Address form fields
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    houseNo: '',
    street: '',
    landmark: '',
    city: SITE_CONFIG.defaultLocation.city,
    pincode: SITE_CONFIG.defaultLocation.pincode,
    type: 'Home',
    isDefault: true
  });
  const [formErrors, setFormErrors] = useState({});

  // Saved addresses from localStorage
  const [savedAddresses, setSavedAddresses] = useState(() => {
    try {
      const saved = localStorage.getItem('jd_bazar_addresses');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    // Default initial Taranagar address
    return [
      {
        id: 'addr_default_1',
        name: 'Guest Customer',
        phone: '',
        houseNo: 'Ward No. 11',
        street: 'Near Main Market',
        landmark: 'Bus Stand',
        city: SITE_CONFIG.defaultLocation.city,
        district: SITE_CONFIG.defaultLocation.district,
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

  // Handle GPS location
  const handleDetectGPS = () => {
    setIsDetecting(true);
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setIsDetecting(false);
          const taranagarLoc = {
            name: `${SITE_CONFIG.defaultLocation.city}, ${SITE_CONFIG.defaultLocation.pincode}`,
            sub: `${SITE_CONFIG.defaultLocation.locality}, ${SITE_CONFIG.defaultLocation.state}`,
            city: SITE_CONFIG.defaultLocation.city,
            pincode: SITE_CONFIG.defaultLocation.pincode,
            time: SITE_CONFIG.delivery.estimatedMinutes + " mins",
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude
          };
          onSelectLocation(taranagarLoc);
          onClose();
        },
        (err) => {
          // Silently fall back to manual entry
          console.warn("GPS detection failed or denied:", err);
          setIsDetecting(false);
          setInputPincode(SITE_CONFIG.defaultLocation.pincode);
        },
        { timeout: 8000 }
      );
    } else {
      setIsDetecting(false);
    }
  };

  // Check pincode serviceability
  const handleCheckPincode = (e) => {
    e?.preventDefault();
    const pin = inputPincode.trim();
    if (pin.length !== 6 || !/^\d{6}$/.test(pin)) {
      setPincodeCheckResult({ serviceable: false, invalidFormat: true });
      return;
    }
    const serviceable = isPincodeServiceable(pin);
    setPincodeCheckResult({ serviceable, invalidFormat: false });

    if (serviceable) {
      // Auto-select and set
      const matchingCity = SITE_CONFIG.availableCities.find(c => c.pincode === pin) || SITE_CONFIG.defaultLocation;
      const newLoc = {
        name: `${matchingCity.city}, ${pin}`,
        sub: `${matchingCity.district}, ${matchingCity.state}`,
        city: matchingCity.city,
        pincode: pin,
        time: SITE_CONFIG.delivery.estimatedMinutes + " mins"
      };
      onSelectLocation(newLoc);
    }
  };

  // Save new address
  const handleSaveAddress = (e) => {
    e.preventDefault();
    const errors = {};
    if (!formData.name.trim()) errors.name = t('location.nameRequired');
    if (!formData.phone.trim() || !/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      errors.phone = t('location.mobileInvalid');
    }
    if (!formData.street.trim()) errors.street = t('location.addressRequired');
    if (!formData.pincode.trim() || !/^\d{6}$/.test(formData.pincode)) {
      errors.pincode = t('location.pincodeInvalid');
    } else if (!isPincodeServiceable(formData.pincode)) {
      errors.pincode = t('location.notServiceable');
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const newAddress = {
      id: `addr_${Date.now()}`,
      ...formData,
      district: SITE_CONFIG.defaultLocation.district,
      state: SITE_CONFIG.defaultLocation.state
    };

    let updatedList = [...savedAddresses];
    if (newAddress.isDefault) {
      updatedList = updatedList.map(a => ({ ...a, isDefault: false }));
    }
    updatedList.unshift(newAddress);
    setSavedAddresses(updatedList);

    // Apply this address
    onSelectLocation({
      name: `${newAddress.city}, ${newAddress.pincode}`,
      sub: `${newAddress.houseNo}, ${newAddress.street}, ${newAddress.landmark}`,
      fullAddress: `${newAddress.name} | ${newAddress.phone} | ${newAddress.houseNo}, ${newAddress.street}, ${newAddress.landmark}, ${newAddress.city} - ${newAddress.pincode}`,
      addressDetails: newAddress,
      city: newAddress.city,
      pincode: newAddress.pincode,
      time: SITE_CONFIG.delivery.estimatedMinutes + " mins"
    });

    setViewMode('list');
    onClose();
  };

  const handleSelectSavedAddress = (addr) => {
    const updated = savedAddresses.map(a => ({
      ...a,
      isDefault: a.id === addr.id
    }));
    setSavedAddresses(updated);

    onSelectLocation({
      name: `${addr.city}, ${addr.pincode}`,
      sub: `${addr.houseNo ? addr.houseNo + ', ' : ''}${addr.street}`,
      fullAddress: `${addr.name || ''} ${addr.phone ? `(${addr.phone})` : ''} - ${addr.houseNo ? addr.houseNo + ', ' : ''}${addr.street}, ${addr.landmark ? addr.landmark + ', ' : ''}${addr.city} - ${addr.pincode}`.trim(),
      addressDetails: addr,
      city: addr.city,
      pincode: addr.pincode,
      time: SITE_CONFIG.delivery.estimatedMinutes + " mins"
    });
    onClose();
  };

  const handleDeleteAddress = (id, e) => {
    e.stopPropagation();
    if (savedAddresses.length <= 1) return;
    setSavedAddresses(savedAddresses.filter(a => a.id !== id));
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
              <h3 className="text-base sm:text-lg font-bold text-content-primary">
                {viewMode === 'form' ? t('location.addNewAddress') : t('location.title')}
              </h3>
              <p className="text-[11px] sm:text-xs text-content-secondary mt-0.5">
                {t('location.subtitle')}
              </p>
            </div>
            <button
              onClick={() => {
                if (viewMode === 'form') setViewMode('list');
                else onClose();
              }}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white hover:bg-stone-200 border border-stone-200 flex items-center justify-center text-content-secondary transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 sm:p-5 space-y-4">
            {viewMode === 'list' ? (
              <>
                {/* 1. Use My Current Location Button */}
                <button
                  onClick={handleDetectGPS}
                  disabled={isDetecting}
                  className="w-full flex items-center justify-between p-3.5 rounded-2xl border-2 border-brand-green/30 bg-brand-green-light hover:bg-brand-green/10 transition-all text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-green text-white flex items-center justify-center shadow-xs">
                      <Navigation className={`w-5 h-5 ${isDetecting ? 'animate-spin' : 'group-hover:rotate-12 transition-transform'}`} />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-brand-green">
                        {isDetecting ? t('location.detecting') : t('location.useGps')}
                      </h4>
                      <p className="text-[10px] sm:text-[11px] text-stone-600">
                        {SITE_CONFIG.defaultLocation.display}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-brand-green bg-white px-2 py-1 rounded-md shadow-2xs">
                    ⚡ {SITE_CONFIG.delivery.estimatedMinutes} {t('common.minutes')}
                  </span>
                </button>

                {/* 2. City Selector Dropdown & Pincode Checker */}
                <div className="bg-surface-off p-3.5 rounded-2xl border border-stone-200 space-y-3">
                  <div>
                    <label className="text-xs font-bold text-content-primary block mb-1">
                      {t('location.selectCity')}
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) => {
                        const cityName = e.target.value;
                        const match = SITE_CONFIG.availableCities.find(c => c.city === cityName);
                        setFormData({
                          ...formData,
                          city: cityName,
                          pincode: match?.pincode || formData.pincode
                        });
                        setInputPincode(match?.pincode || '');
                        setPincodeCheckResult(match ? { serviceable: match.serviceable } : null);
                      }}
                      className="w-full text-xs font-semibold p-2.5 bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                    >
                      {SITE_CONFIG.availableCities.map((c) => (
                        <option key={c.city} value={c.city}>
                          {c.city} ({c.pincode}) — {c.serviceable ? `✓ Deliverable` : `Coming Soon`}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-content-primary block mb-1">
                      {t('location.enterPincode')}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        maxLength={6}
                        placeholder="e.g. 331304"
                        value={inputPincode}
                        onChange={(e) => {
                          setInputPincode(e.target.value.replace(/\D/g, ''));
                          setPincodeCheckResult(null);
                        }}
                        className="flex-1 text-xs font-semibold px-3 py-2 bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                      />
                      <button
                        onClick={handleCheckPincode}
                        className="bg-stone-900 text-white font-bold text-xs px-4 py-2 rounded-xl hover:bg-black transition-all"
                      >
                        {t('location.check')}
                      </button>
                    </div>
                  </div>

                  {/* Pincode Check Feedback */}
                  {pincodeCheckResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-3 rounded-xl text-xs ${
                        pincodeCheckResult.serviceable
                          ? 'bg-emerald-50 text-brand-green border border-emerald-200'
                          : 'bg-amber-50 text-stone-800 border border-amber-200'
                      }`}
                    >
                      {pincodeCheckResult.serviceable ? (
                        <div className="flex items-center gap-2 font-bold">
                          <Check className="w-4 h-4 text-brand-green flex-shrink-0" />
                          <span>{t('location.serviceable')}</span>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="font-bold text-stone-900">{t('location.notServiceable')}</p>
                              <p className="text-[11px] text-stone-600 mt-0.5">{t('location.notServiceableDesc')}</p>
                            </div>
                          </div>
                          <a
                            href={getWhatsAppUrl(`Namaste! I would like to request delivery at Pincode: ${inputPincode || 'my area'}`)}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-green bg-white px-3 py-1.5 rounded-lg border border-brand-green shadow-2xs hover:bg-brand-green hover:text-white transition-all"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>{t('location.askWhatsAppService')}</span>
                          </a>
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>

                {/* 3. Saved Addresses Section */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black uppercase tracking-wider text-content-primary">
                      {t('location.savedAddresses')}
                    </h4>
                    <button
                      onClick={() => setViewMode('form')}
                      className="text-xs font-bold text-brand-green hover:underline flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{t('location.addNewAddress')}</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    {savedAddresses.map((addr) => {
                      const isSelected = selectedLocation?.pincode === addr.pincode &&
                        (selectedLocation?.sub?.includes(addr.street) || selectedLocation?.name?.includes(addr.city));
                      return (
                        <div
                          key={addr.id}
                          onClick={() => handleSelectSavedAddress(addr)}
                          className={`p-3 rounded-2xl border text-left cursor-pointer transition-all flex items-start justify-between gap-3 ${
                            isSelected
                              ? 'border-brand-green bg-brand-green-light/40 shadow-xs ring-1 ring-brand-green/30'
                              : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <div className="w-7 h-7 rounded-xl bg-white border border-stone-200 flex items-center justify-center flex-shrink-0 mt-0.5 text-stone-700">
                              {addr.type === 'Shop' ? <Briefcase className="w-3.5 h-3.5" /> : <Home className="w-3.5 h-3.5" />}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-content-primary">
                                  {addr.type || 'Home'}
                                </span>
                                {addr.name && (
                                  <span className="text-[10px] text-stone-500 font-medium truncate">
                                    • {addr.name}
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-content-secondary line-clamp-2 mt-0.5">
                                {addr.houseNo ? addr.houseNo + ', ' : ''}{addr.street}{addr.landmark ? `, ${addr.landmark}` : ''}, {addr.city} ({addr.pincode})
                              </p>
                              {addr.phone && (
                                <p className="text-[10px] text-stone-500 font-mono mt-0.5">
                                  📞 {addr.phone}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            {isSelected && (
                              <span className="w-5 h-5 rounded-full bg-brand-green text-white flex items-center justify-center">
                                <Check className="w-3 h-3 stroke-[3]" />
                              </span>
                            )}
                            {savedAddresses.length > 1 && (
                              <button
                                onClick={(e) => handleDeleteAddress(addr.id, e)}
                                className="p-1 text-stone-400 hover:text-rose-500 transition-colors"
                                title="Delete address"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              /* Address Form */
              <form onSubmit={handleSaveAddress} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-bold text-content-primary block mb-1">
                      {t('location.fullName')} *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full text-xs p-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                    />
                    {formErrors.name && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.name}</p>}
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-content-primary block mb-1">
                      {t('location.mobileNumber')} *
                    </label>
                    <input
                      type="tel"
                      maxLength={10}
                      placeholder="10 digit mobile"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                      className="w-full text-xs p-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                    />
                    {formErrors.phone && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-bold text-content-primary block mb-1">
                      {t('location.houseNo')}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ward No. 11"
                      value={formData.houseNo}
                      onChange={(e) => setFormData({ ...formData, houseNo: e.target.value })}
                      className="w-full text-xs p-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-content-primary block mb-1">
                      {t('location.street')} *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Near Bus Stand"
                      value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                      className="w-full text-xs p-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                    />
                    {formErrors.street && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.street}</p>}
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-content-primary block mb-1">
                    {t('location.landmark')}
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Near Government School / Temple"
                    value={formData.landmark}
                    onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                    className="w-full text-xs p-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-bold text-content-primary block mb-1">
                      {t('location.city')}
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full text-xs p-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                    >
                      {SITE_CONFIG.availableCities.map((c) => (
                        <option key={c.city} value={c.city}>{c.city}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-content-primary block mb-1">
                      {t('location.pincode')} *
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={formData.pincode}
                      onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '') })}
                      className="w-full text-xs p-2.5 bg-surface-off border border-stone-200 rounded-xl focus:outline-none focus:border-brand-green"
                    />
                    {formErrors.pincode && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.pincode}</p>}
                  </div>
                </div>

                {/* Address Tag Selector */}
                <div>
                  <label className="text-[11px] font-bold text-content-primary block mb-1">
                    {t('location.addressType')}
                  </label>
                  <div className="flex gap-2">
                    {['Home', 'Shop', 'Other'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData({ ...formData, type })}
                        className={`flex-1 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                          formData.type === type
                            ? 'bg-brand-green text-white border-brand-green'
                            : 'bg-white text-stone-700 border-stone-200'
                        }`}
                      >
                        {type === 'Home' ? t('location.home') : type === 'Shop' ? t('location.shop') : t('location.other')}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className="flex-1 py-2.5 rounded-xl border border-stone-200 text-xs font-bold text-stone-600 hover:bg-stone-50"
                  >
                    {t('common.cancel')}
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-brand-green hover:bg-brand-green-hover text-white text-xs font-bold shadow-sm"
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
