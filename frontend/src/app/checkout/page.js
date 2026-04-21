'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/components/providers/CartProvider';
import { supabase } from '@/lib/supabase';
import { createSupabaseOrder } from '@/lib/supabaseOrders';
import { emitCustomProductsUpdated } from '@/lib/customProducts';
import { sendOrderNotification } from '@/lib/orderNotifications';
import { decrementSupabaseProductQuantity, incrementSupabaseProductSales } from '@/lib/supabaseProducts';
import { fetchSavedAddresses, saveUserAddress } from '@/lib/userAddresses';
import { hasValidationErrors, validateAddressForm } from '@/lib/validation';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCart();
  const [session, setSession] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [placed, setPlaced] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [orderId, setOrderId] = useState('');
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [saveAddressForLater, setSaveAddressForLater] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    addressLine: '',
    city: '',
    pincode: '',
    gstNumber: '',
  });
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  useEffect(() => {
    let mounted = true;

    async function loadSessionAndAddresses() {
      const { data } = await supabase.auth.getSession();
      if (!mounted) {
        return;
      }

      if (!data.session?.user?.id) {
        router.replace('/account?next=/checkout');
        return;
      }

      setSession(data.session);
      setSessionLoading(false);

      try {
        const addresses = await fetchSavedAddresses(data.session.user.id);
        if (mounted) {
          setSavedAddresses(addresses);
        }
      } catch (err) {
        if (mounted) {
          setSavedAddresses([]);
          setError(err.message || 'Unable to load saved addresses.');
        }
      }
    }

    loadSessionAndAddresses();

    return () => {
      mounted = false;
    };
  }, [router]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFieldErrors((current) => ({ ...current, [name]: '' }));
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleUseSavedAddress(address) {
    setSelectedAddressId(address.id);
    setFieldErrors({});
    setForm({
      fullName: address.fullName || '',
      phone: address.phone || '',
      addressLine: address.addressLine || '',
      city: address.city || '',
      pincode: address.pincode || '',
      gstNumber: address.gstNumber || '',
    });
  }

  async function handlePlaceOrder() {
    if (items.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    const nextFieldErrors = validateAddressForm(form);
    if (hasValidationErrors(nextFieldErrors)) {
      setFieldErrors(nextFieldErrors);
      setError('Please correct the highlighted delivery details.');
      return;
    }

    setSubmitting(true);
    setError('');
    setFieldErrors({});

    try {
      if (!session?.user) {
        setError('Please login before placing an order.');
        setSubmitting(false);
        return;
      }

      const created = await createSupabaseOrder({
        user_id: session.user.id,
        user_email: session.user.email,
        order_status: 'Placed',
        total_amount: subtotal,
        item_count: items.reduce((total, item) => total + item.quantity, 0),
        items,
        shipping_address: {
          fullName: form.fullName,
          phone: form.phone,
          addressLine: form.addressLine,
          city: form.city,
          pincode: form.pincode,
          gstNumber: form.gstNumber,
        },
      });

      if (saveAddressForLater && session.user.id) {
        const savedAddress = await saveUserAddress(session.user.id, {
          id: selectedAddressId || undefined,
          label: selectedAddressId ? savedAddresses.find((item) => item.id === selectedAddressId)?.label || 'Saved address' : 'Saved address',
          ...form,
        });
        setSavedAddresses((current) => {
          const withoutCurrent = current.filter((item) => item.id !== savedAddress.id);
          return [savedAddress, ...withoutCurrent];
        });
      }

      await decrementSupabaseProductQuantity(items);
      await incrementSupabaseProductSales(items);
      try {
        await sendOrderNotification({
          order: {
            ...created,
            items,
          },
          customer: {
            email: session.user.email,
            fullName: form.fullName,
            phone: form.phone,
          },
        });
      } catch (notificationError) {
        console.warn('Order notification failed:', notificationError);
      }
      emitCustomProductsUpdated();
      setOrderId(created.id);
      clearCart();
      setPlaced(true);
    } catch (err) {
      setError(err.message || 'Unable to place order.');
    } finally {
      setSubmitting(false);
    }
  }

  if (sessionLoading) {
    return (
      <div className="page-shell py-16">
        <div className="surface-card mx-auto max-w-2xl p-10 text-center text-slate-600">
          Checking your session...
        </div>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="page-shell py-16">
        <div className="surface-card mx-auto max-w-2xl p-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">Order placed</h1>
          <p className="mt-4 text-slate-600">Your order is confirmed and saved to your account.</p>
          <p className="mt-2 text-sm font-semibold text-slate-500">Order ID: {orderId}</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/account" className="rounded-full bg-sky-200 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300">
              View in profile
            </Link>
            <Link href="/shop" className="rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell py-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <section className="surface-card p-6">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">Checkout</h1>
          {savedAddresses.length > 0 ? (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Saved addresses</p>
              <p className="mt-2 text-sm text-slate-600">Use an existing address for this order or enter a new one below.</p>
              <div className="mt-4 space-y-3">
                {savedAddresses.map((address) => (
                  <button
                    key={address.id}
                    type="button"
                    onClick={() => handleUseSavedAddress(address)}
                    className={`block w-full rounded-2xl border px-4 py-3 text-left ${
                      selectedAddressId === address.id ? 'border-slate-950 bg-white' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <p className="font-semibold text-slate-950">{address.label}</p>
                    <p className="mt-1 text-sm text-slate-600">{address.fullName} · {address.phone}</p>
                    <p className="mt-1 text-sm text-slate-600">{address.addressLine}, {address.city} - {address.pincode}</p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <input name="fullName" value={form.fullName} onChange={handleChange} className={`w-full rounded-2xl border px-4 py-3 ${fieldErrors.fullName ? 'border-rose-400' : 'border-slate-200'}`} placeholder="Full name" />
              {fieldErrors.fullName ? <p className="mt-2 text-sm font-medium text-rose-600">{fieldErrors.fullName}</p> : null}
            </div>
            <div>
              <input name="phone" value={form.phone} onChange={handleChange} inputMode="numeric" className={`w-full rounded-2xl border px-4 py-3 ${fieldErrors.phone ? 'border-rose-400' : 'border-slate-200'}`} placeholder="Phone number" />
              {fieldErrors.phone ? <p className="mt-2 text-sm font-medium text-rose-600">{fieldErrors.phone}</p> : null}
            </div>
            <div className="md:col-span-2">
              <input name="addressLine" value={form.addressLine} onChange={handleChange} className={`w-full rounded-2xl border px-4 py-3 ${fieldErrors.addressLine ? 'border-rose-400' : 'border-slate-200'}`} placeholder="Address line" />
              {fieldErrors.addressLine ? <p className="mt-2 text-sm font-medium text-rose-600">{fieldErrors.addressLine}</p> : null}
            </div>
            <div>
              <input name="city" value={form.city} onChange={handleChange} className={`w-full rounded-2xl border px-4 py-3 ${fieldErrors.city ? 'border-rose-400' : 'border-slate-200'}`} placeholder="City" />
              {fieldErrors.city ? <p className="mt-2 text-sm font-medium text-rose-600">{fieldErrors.city}</p> : null}
            </div>
            <div>
              <input name="pincode" value={form.pincode} onChange={handleChange} inputMode="numeric" className={`w-full rounded-2xl border px-4 py-3 ${fieldErrors.pincode ? 'border-rose-400' : 'border-slate-200'}`} placeholder="Pincode" />
              {fieldErrors.pincode ? <p className="mt-2 text-sm font-medium text-rose-600">{fieldErrors.pincode}</p> : null}
            </div>
            <div className="md:col-span-2">
              <input name="gstNumber" value={form.gstNumber} onChange={handleChange} className={`w-full rounded-2xl border px-4 py-3 ${fieldErrors.gstNumber ? 'border-rose-400' : 'border-slate-200'}`} placeholder="GST number (optional)" />
              {fieldErrors.gstNumber ? <p className="mt-2 text-sm font-medium text-rose-600">{fieldErrors.gstNumber}</p> : null}
            </div>
          </div>
          <label className="mt-4 inline-flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={saveAddressForLater}
              onChange={(event) => setSaveAddressForLater(event.target.checked)}
            />
            Save this address for future orders
          </label>

          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Payment placeholder</p>
            <p className="mt-2 text-slate-600">Razorpay / UPI integration block goes here.</p>
          </div>
          {error ? <p className="mt-4 text-sm font-medium text-rose-600">{error}</p> : null}
        </section>

        <aside className="surface-card h-fit p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Order summary</p>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between gap-4">
                <span>{item.name} x {item.quantity}</span>
                <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
            <div className="border-t border-slate-200 pt-3 text-base font-bold text-slate-950">
              Total: ₹{subtotal.toLocaleString('en-IN')}
            </div>
          </div>
          <button
            onClick={handlePlaceOrder}
            disabled={submitting}
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-5 py-3 font-semibold text-white disabled:opacity-60"
          >
            {submitting ? 'Placing order...' : 'Place order'}
          </button>
        </aside>
      </div>
    </div>
  );
}
