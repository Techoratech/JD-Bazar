// ========================================================
// JD BAZAR ORDER SERVICE
// Supports Firebase Firestore (if .env keys configured)
// with seamless, automatic fallback to localStorage.
// All Firebase code is kept strictly inside this service.
// ========================================================

import { initializeApp, getApps } from 'firebase/app';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  updateDoc
} from 'firebase/firestore';
import { SITE_CONFIG } from '../config/siteConfig';

// Check if Firebase env keys are provided
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const hasFirebaseKeys = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  !firebaseConfig.apiKey.includes('placeholder')
);

let db = null;
if (hasFirebaseKeys) {
  try {
    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
    db = getFirestore(app);
  } catch (err) {
    console.warn("Firebase initialization skipped, falling back to localStorage:", err);
  }
}

// ----------------------------------------------------
// LocalStorage Order Helpers (Reliable offline fallback)
// ----------------------------------------------------
const LOCAL_STORAGE_KEY = 'jd_bazar_all_orders';
const CUSTOMER_ORDERS_KEY = 'jd_bazar_customer_orders';

const getLocalOrders = () => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveLocalOrders = (orders) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(orders));
  } catch (e) {
    console.error("LocalStorage save failed:", e);
  }
};

// ----------------------------------------------------
// 1. Order ID Generator (format: TN-YYMMDD-XXXX)
// ----------------------------------------------------
export const generateOrderId = () => {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `${SITE_CONFIG.orderPrefix}-${yy}${mm}${dd}-${randomDigits}`;
};

// ----------------------------------------------------
// 2. Create Order
// ----------------------------------------------------
export const createOrder = async (orderData) => {
  const orderId = orderData.orderId || generateOrderId();
  const timestamp = new Date().toISOString();

  const formattedOrder = {
    orderId,
    status: 'Confirmed',
    createdAt: timestamp,
    updatedAt: timestamp,
    timeline: {
      confirmedAt: timestamp,
      packedAt: null,
      dispatchedAt: null,
      deliveredAt: null
    },
    ...orderData
  };

  // Always save to localStorage so the customer can view on their device
  const localOrders = getLocalOrders();
  const existingIdx = localOrders.findIndex(o => o.orderId === orderId);
  if (existingIdx >= 0) {
    localOrders[existingIdx] = formattedOrder;
  } else {
    localOrders.unshift(formattedOrder);
  }
  saveLocalOrders(localOrders);

  // Save to customer's personal device history
  try {
    const myOrdersRaw = localStorage.getItem(CUSTOMER_ORDERS_KEY);
    const myOrders = myOrdersRaw ? JSON.parse(myOrdersRaw) : [];
    if (!myOrders.some(o => o.orderId === orderId)) {
      myOrders.unshift({
        orderId,
        date: timestamp,
        grandTotal: formattedOrder.grandTotal,
        itemsCount: formattedOrder.items?.length || 0,
        status: 'Confirmed'
      });
      localStorage.setItem(CUSTOMER_ORDERS_KEY, JSON.stringify(myOrders));
    }
  } catch (e) {
    console.error("Customer orders save failed:", e);
  }

  // If Firebase Firestore is active, save to Firestore collection 'orders'
  if (db) {
    try {
      await setDoc(doc(db, 'orders', orderId), formattedOrder);
    } catch (err) {
      console.warn("Firestore write failed, saved to localStorage only:", err);
    }
  }

  return formattedOrder;
};

// ----------------------------------------------------
// 3. Get Order by Order ID or Mobile Number
// ----------------------------------------------------
export const getOrder = async (orderIdOrPhone) => {
  if (!orderIdOrPhone) return null;
  const cleanInput = String(orderIdOrPhone).trim().toUpperCase();
  const digitsOnly = cleanInput.replace(/\D/g, '');

  // Try Firebase first if available
  if (db) {
    try {
      const docRef = doc(db, 'orders', cleanInput);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data();
      }
    } catch (err) {
      console.warn("Firestore read failed, checking localStorage:", err);
    }
  }

  // Check localStorage
  const localOrders = getLocalOrders();
  const found = localOrders.find(o =>
    o.orderId?.toUpperCase() === cleanInput ||
    (digitsOnly.length === 10 && o.customerPhone?.replace(/\D/g, '') === digitsOnly) ||
    (digitsOnly.length === 10 && o.address?.phone?.replace(/\D/g, '') === digitsOnly)
  );

  return found || null;
};

// ----------------------------------------------------
// 4. Update Order Status (Confirmed -> Packed -> Dispatched -> Delivered)
// ----------------------------------------------------
export const updateOrderStatus = async (orderId, newStatus) => {
  const timestamp = new Date().toISOString();
  const timelineKey = newStatus === 'Packed'
    ? 'packedAt'
    : newStatus === 'Dispatched'
    ? 'dispatchedAt'
    : newStatus === 'Delivered'
    ? 'deliveredAt'
    : 'confirmedAt';

  // Update in localStorage
  const localOrders = getLocalOrders();
  let updatedOrder = null;
  const updatedList = localOrders.map(order => {
    if (order.orderId === orderId) {
      updatedOrder = {
        ...order,
        status: newStatus,
        updatedAt: timestamp,
        timeline: {
          ...order.timeline,
          [timelineKey]: timestamp
        }
      };
      return updatedOrder;
    }
    return order;
  });

  saveLocalOrders(updatedList);

  // Update customer device history
  try {
    const myOrdersRaw = localStorage.getItem(CUSTOMER_ORDERS_KEY);
    if (myOrdersRaw) {
      const myOrders = JSON.parse(myOrdersRaw);
      const updatedMy = myOrders.map(o => o.orderId === orderId ? { ...o, status: newStatus } : o);
      localStorage.setItem(CUSTOMER_ORDERS_KEY, JSON.stringify(updatedMy));
    }
  } catch (e) {
    console.error(e);
  }

  // Update in Firestore
  if (db) {
    try {
      const docRef = doc(db, 'orders', orderId);
      await updateDoc(docRef, {
        status: newStatus,
        updatedAt: timestamp,
        [`timeline.${timelineKey}`]: timestamp
      });
    } catch (err) {
      console.warn("Firestore update failed:", err);
    }
  }

  return updatedOrder;
};

// ----------------------------------------------------
// 5. List All Orders (For Dark Store Admin Panel)
// ----------------------------------------------------
export const listAllOrders = async () => {
  if (db) {
    try {
      const colRef = collection(db, 'orders');
      const snap = await getDocs(colRef);
      const orders = [];
      snap.forEach(d => orders.push(d.data()));
      if (orders.length > 0) {
        return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
    } catch (err) {
      console.warn("Firestore list failed, fallback to local:", err);
    }
  }

  return getLocalOrders().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

// ----------------------------------------------------
// 6. Get Customer Orders (Device history)
// ----------------------------------------------------
export const getCustomerOrders = () => {
  try {
    const raw = localStorage.getItem(CUSTOMER_ORDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

// ----------------------------------------------------
// 7. Format WhatsApp Order Message
// ----------------------------------------------------
export const formatWhatsAppOrderMessage = ({
  orderId,
  customerName,
  customerPhone,
  fullAddress,
  items,
  itemTotal,
  deliveryFee,
  handlingFee,
  couponDiscount = 0,
  tipAmount = 0,
  grandTotal,
  note = ''
}) => {
  const siteUrl = SITE_CONFIG.siteUrl;
  const itemsText = items.map((item, idx) => {
    const name = item.name_hi || item.name_en || item.name;
    const unit = item.unit ? ` (${item.unit})` : '';
    return `${idx + 1}. ${name}${unit} × ${item.quantity} = ₹${item.price * item.quantity}`;
  }).join('\n');

  const lines = [
    `🛒 *New Order — #${orderId}*`,
    `--------------------------`,
    `👤 *Name / Mobile:* ${customerName || 'Customer'} / ${customerPhone || 'N/A'}`,
    `📍 *Address:* ${fullAddress || 'Taranagar, Rajasthan - 331304'}`,
    `--------------------------`,
    `📦 *Items:*`,
    itemsText,
    `--------------------------`,
    `💰 *Subtotal (MRP):* ₹${itemTotal}`,
    couponDiscount > 0 ? `🏷️ *Coupon Savings:* -₹${couponDiscount}` : null,
    `🚚 *Delivery Charge:* ${deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}`,
    handlingFee > 0 ? `📦 *Handling Fee:* ₹${handlingFee}` : null,
    tipAmount > 0 ? `❤️ *Rider Tip:* ₹${tipAmount}` : null,
    `💵 *Total Amount:* ₹${grandTotal}`,
    `💳 *Payment:* Cash on Delivery / UPI on Delivery (COD)`,
    note ? `📝 *Note:* ${note}` : null,
    `--------------------------`,
    `🔍 *Track Order:* ${siteUrl}/track?id=${orderId}`
  ].filter(Boolean);

  return lines.join('\n');
};
