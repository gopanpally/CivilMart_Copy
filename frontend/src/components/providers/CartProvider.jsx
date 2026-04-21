'use client';

import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { fetchUserCart, saveUserCart } from '@/lib/supabaseCart';

const CartContext = createContext(null);
const GUEST_CART_KEY = 'civilmart-cart-guest';
const SAVE_DEBOUNCE_MS = 600;

function mergeCarts(primary = [], secondary = []) {
  const map = new Map();
  for (const item of primary) {
    map.set(item.id, { ...item });
  }
  for (const item of secondary) {
    const existing = map.get(item.id);
    if (existing) {
      const stock = Math.max(0, Number(item.specifications?.quantity) || 0);
      const summed = existing.quantity + item.quantity;
      existing.quantity = stock > 0 ? Math.min(summed, stock) : summed;
    } else {
      map.set(item.id, { ...item });
    }
  }
  return Array.from(map.values());
}

function readGuestCart() {
  try {
    const stored = window.localStorage.getItem(GUEST_CART_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function writeGuestCart(items) {
  try {
    window.localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

function removeGuestCart() {
  try {
    window.localStorage.removeItem(GUEST_CART_KEY);
  } catch {
    // ignore
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [userId, setUserId] = useState(null);
  const [hydrated, setHydrated] = useState(false);
  const itemsRef = useRef(items);
  const userIdRef = useRef(userId);
  const saveTimerRef = useRef(null);
  const skipNextSaveRef = useRef(true);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    userIdRef.current = userId;
  }, [userId]);

  useEffect(() => {
    let mounted = true;
    let initialized = false;

    async function loadInitial() {
      const { data } = await supabase.auth.getSession();
      if (!mounted) return;

      const uid = data.session?.user?.id || null;
      const guestItems = readGuestCart();

      if (uid) {
        try {
          const dbItems = await fetchUserCart(uid);
          if (!mounted) return;
          const merged = mergeCarts(dbItems, guestItems);
          skipNextSaveRef.current = true;
          setUserId(uid);
          setItems(merged);
          if (guestItems.length > 0) {
            await saveUserCart(uid, merged);
            removeGuestCart();
          }
        } catch (err) {
          console.warn('Cart load failed:', err);
          if (!mounted) return;
          skipNextSaveRef.current = true;
          setUserId(uid);
          setItems(guestItems);
        }
      } else {
        skipNextSaveRef.current = true;
        setUserId(null);
        setItems(guestItems);
      }

      if (!mounted) return;
      initialized = true;
      setHydrated(true);
    }

    loadInitial();

    const { data: listener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted || !initialized) return;
      const nextUid = session?.user?.id || null;

      if (event === 'SIGNED_IN' && nextUid && nextUid !== userIdRef.current) {
        const prevWasGuest = userIdRef.current === null;
        try {
          const dbItems = await fetchUserCart(nextUid);
          if (!mounted) return;
          const merged = prevWasGuest ? mergeCarts(dbItems, itemsRef.current) : dbItems;
          skipNextSaveRef.current = true;
          setUserId(nextUid);
          setItems(merged);
          if (prevWasGuest && itemsRef.current.length > 0) {
            await saveUserCart(nextUid, merged);
            removeGuestCart();
          }
        } catch (err) {
          console.warn('Cart merge on login failed:', err);
          if (!mounted) return;
          setUserId(nextUid);
        }
      } else if (event === 'SIGNED_OUT') {
        skipNextSaveRef.current = true;
        setUserId(null);
        setItems([]);
        removeGuestCart();
      }
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      return;
    }

    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }

    saveTimerRef.current = setTimeout(() => {
      if (userIdRef.current) {
        saveUserCart(userIdRef.current, itemsRef.current).catch((err) =>
          console.warn('Cart save failed:', err),
        );
      } else {
        writeGuestCart(itemsRef.current);
      }
    }, SAVE_DEBOUNCE_MS);

    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, [items, userId, hydrated]);

  const value = useMemo(() => ({
    items,
    addItem(product, quantity = 1) {
      const stock = Math.max(0, Number(product.specifications?.quantity) || 0);
      setItems((current) => {
        const existing = current.find((item) => item.id === product.id);
        if (existing) {
          const capped = stock > 0 ? Math.min(existing.quantity + quantity, stock) : existing.quantity + quantity;
          return current.map((item) =>
            item.id === product.id ? { ...item, quantity: capped } : item,
          );
        }
        const capped = stock > 0 ? Math.min(quantity, stock) : quantity;
        return [...current, { ...product, quantity: capped }];
      });
    },
    setItemQuantity(product, quantity) {
      const stock = Math.max(0, Number(product.specifications?.quantity) || 0);
      setItems((current) => {
        const nextQuantity = stock > 0 ? Math.min(Math.max(1, quantity), stock) : Math.max(1, quantity);
        const existing = current.find((item) => item.id === product.id);
        if (existing) {
          return current.map((item) =>
            item.id === product.id ? { ...item, ...product, quantity: nextQuantity } : item,
          );
        }
        return [...current, { ...product, quantity: nextQuantity }];
      });
    },
    updateItem(id, quantity) {
      setItems((current) =>
        current
          .map((item) => {
            if (item.id !== id) return item;
            const stock = Math.max(0, Number(item.specifications?.quantity) || 0);
            const next = Math.max(1, quantity);
            return { ...item, quantity: stock > 0 ? Math.min(next, stock) : next };
          })
          .filter((item) => item.quantity > 0),
      );
    },
    removeItem(id) {
      setItems((current) => current.filter((item) => item.id !== id));
    },
    clearCart() {
      setItems([]);
    },
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
