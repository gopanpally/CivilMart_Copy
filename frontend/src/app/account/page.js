'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import CustomerOrderTrackerCard from '@/components/ui/CustomerOrderTrackerCard';
import { supabase } from '@/lib/supabase';
import { formatOrderStatusLabel } from '@/lib/orderStatus';
import { fetchUserOrders } from '@/lib/supabaseOrders';
import { ensureUserProfile, fetchUserRole } from '@/lib/userRoles';
import { deleteUserAddress, fetchSavedAddresses, saveUserAddress } from '@/lib/userAddresses';
import {
  hasValidationErrors,
  validateAddressForm,
  validateEmail,
  validatePassword,
} from '@/lib/validation';

const TABS = ['Dashboard', 'Orders', 'Wishlist', 'Addresses', 'RFQ Requests'];

function AccountPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next');
  const [session, setSession] = useState(null);
  const [loadingSession, setLoadingSession] = useState(true);
  const [mode, setMode] = useState('login');
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [authErrors, setAuthErrors] = useState({});
  const [addressErrors, setAddressErrors] = useState({});
  const [role, setRole] = useState('user');
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [showPreviousOrders, setShowPreviousOrders] = useState(false);
  const [addresses, setAddresses] = useState([]);
  const [addressForm, setAddressForm] = useState({
    id: '',
    label: '',
    fullName: '',
    phone: '',
    addressLine: '',
    city: '',
    pincode: '',
    gstNumber: '',
  });
  const [savingAddress, setSavingAddress] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function syncUserMeta(nextSession) {
      if (!nextSession?.user) {
        setRole('user');
        return;
      }
      await ensureUserProfile(nextSession.user);
      const userRole = await fetchUserRole(nextSession.user.id);
      setRole(userRole);
    }

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      if (data.session && nextPath) {
        router.replace(nextPath);
        return;
      }
      setSession(data.session);
      syncUserMeta(data.session);
      setLoadingSession(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setSession(nextSession);
      syncUserMeta(nextSession);
      if (event === 'SIGNED_IN' && nextSession && nextPath) {
        router.replace(nextPath);
      }
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [nextPath, router]);

  useEffect(() => {
    let mounted = true;

    async function loadOrders() {
      if (!session?.user?.id) {
        setOrders([]);
        return;
      }

      setLoadingOrders(true);
      try {
        const data = await fetchUserOrders(session.user.id);
        if (mounted) {
          setOrders(data);
        }
      } catch {
        if (mounted) {
          setOrders([]);
        }
      } finally {
        if (mounted) {
          setLoadingOrders(false);
        }
      }
    }

    loadOrders();
    return () => {
      mounted = false;
    };
  }, [session]);

  useEffect(() => {
    let mounted = true;

    async function loadAddresses() {
      if (!session?.user?.id) {
        setAddresses([]);
        return;
      }

      try {
        const data = await fetchSavedAddresses(session.user.id);
        if (mounted) {
          setAddresses(data);
        }
      } catch (err) {
        if (mounted) {
          setAddresses([]);
          setError(err.message || 'Unable to load saved addresses.');
        }
      }
    }

    loadAddresses();

    return () => {
      mounted = false;
    };
  }, [session]);

  const userEmail = session?.user?.email || '';
  const userInitial = useMemo(() => userEmail.charAt(0).toUpperCase() || 'U', [userEmail]);
  const displayName = useMemo(() => {
    const localPart = userEmail.split('@')[0] || 'User';
    return localPart
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  }, [userEmail]);
  const roleLabel = useMemo(() => role.charAt(0).toUpperCase() + role.slice(1), [role]);
  const totalSpent = useMemo(() => orders.reduce((sum, order) => sum + Number(order.total_amount || 0), 0), [orders]);
  const totalItems = useMemo(() => orders.reduce((sum, order) => sum + Number(order.item_count || 0), 0), [orders]);
  const recentOrders = useMemo(() => orders.slice(0, 2), [orders]);
  const previousOrders = useMemo(() => orders.slice(2), [orders]);

  async function handleAuthSubmit(event) {
    event.preventDefault();
    const nextAuthErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };
    if (hasValidationErrors(nextAuthErrors)) {
      setAuthErrors(nextAuthErrors);
      setError('Please correct the login details and try again.');
      setMessage('');
      return;
    }

    setBusy(true);
    setError('');
    setMessage('');
    setAuthErrors({});

    try {
      if (mode === 'login') {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInError) throw signInError;
      } else {
        const { error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });
        if (signUpError) throw signUpError;
        setMessage('Signup successful. Check your email for verification if enabled.');
      }
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setBusy(true);
    setError('');
    setMessage('');
    const { error: signOutError } = await supabase.auth.signOut();
    if (signOutError) {
      setError(signOutError.message || 'Unable to sign out.');
    }
    setBusy(false);
  }

  function resetAddressForm() {
    setAddressForm({
      id: '',
      label: '',
      fullName: '',
      phone: '',
      addressLine: '',
      city: '',
      pincode: '',
      gstNumber: '',
    });
  }

  function handleAddressChange(event) {
    const { name, value } = event.target;
    setAddressErrors((current) => ({ ...current, [name]: '' }));
    setAddressForm((current) => ({ ...current, [name]: value }));
  }

  function handleAddressEdit(address) {
    setAddressForm(address);
    setAddressErrors({});
    setActiveTab('Addresses');
    setMessage('');
    setError('');
  }

  async function handleAddressDelete(addressId) {
    if (!session?.user?.id) {
      return;
    }

    try {
      setError('');
      setMessage('');
      await deleteUserAddress(session.user.id, addressId);
      setAddresses((current) => current.filter((item) => item.id !== addressId));
      setMessage('Address deleted successfully.');
      if (addressForm.id === addressId) {
        resetAddressForm();
      }
    } catch (err) {
      setError(err.message || 'Unable to delete address.');
    }
  }

  async function handleAddressSubmit(event) {
    event.preventDefault();
    if (!session?.user?.id) {
      return;
    }

    const nextAddressErrors = validateAddressForm(addressForm, { requireLabel: true });
    if (hasValidationErrors(nextAddressErrors)) {
      setAddressErrors(nextAddressErrors);
      setError('Please correct the highlighted address details.');
      return;
    }

    setSavingAddress(true);
    setError('');
    setMessage('');
    setAddressErrors({});

    try {
      const savedAddress = await saveUserAddress(session.user.id, addressForm);
      setAddresses((current) => {
        const withoutCurrent = current.filter((item) => item.id !== savedAddress.id);
        return [savedAddress, ...withoutCurrent];
      });
      setMessage(addressForm.id ? 'Address updated successfully.' : 'Address saved successfully.');
      resetAddressForm();
    } catch (err) {
      setError(err.message || 'Unable to save address.');
    } finally {
      setSavingAddress(false);
    }
  }

  if (loadingSession) {
    return (
      <div className="page-shell py-10">
        <div className="surface-card p-8 text-center text-slate-600">Loading account...</div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="page-shell py-10">
        <div className="mx-auto max-w-md surface-card p-7">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">User account</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            {mode === 'login' ? 'Login' : 'Create account'}
          </h1>
          {nextPath === '/checkout' ? (
            <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3">
              <p className="text-sm font-bold text-amber-800">
                Please login or create an account to complete your order.
              </p>
            </div>
          ) : (
            <p className="mt-2 text-sm text-slate-600">
              {mode === 'login'
                ? 'Sign in to access orders and account details.'
                : 'Register with email and password.'}
            </p>
          )}

          <form className="mt-6 space-y-4" onSubmit={handleAuthSubmit}>
            <input
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setAuthErrors((current) => ({ ...current, email: '' }));
              }}
              placeholder="Email"
              required
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${authErrors.email ? 'border-rose-400' : 'border-slate-200'}`}
            />
            {authErrors.email ? <p className="text-sm font-medium text-rose-600">{authErrors.email}</p> : null}
            <input
              type="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setAuthErrors((current) => ({ ...current, password: '' }));
              }}
              placeholder="Password"
              minLength={6}
              required
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${authErrors.password ? 'border-rose-400' : 'border-slate-200'}`}
            />
            {authErrors.password ? <p className="text-sm font-medium text-rose-600">{authErrors.password}</p> : null}
            {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}
            {message ? <p className="text-sm font-medium text-emerald-600">{message}</p> : null}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
            >
              {busy ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create account'}
            </button>
          </form>

          <button
            onClick={() => {
              setMode((current) => (current === 'login' ? 'signup' : 'login'));
              setError('');
              setMessage('');
            }}
            className="mt-4 text-sm font-semibold text-slate-700 hover:text-slate-950"
          >
            {mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Login'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell py-8">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="surface-card h-fit p-6">
          <div className="mb-5 flex items-center gap-3 border-b border-slate-200 pb-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-lg font-bold text-white">
              {userInitial}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">{displayName}</p>
              <p className="text-xs text-slate-500">{userEmail}</p>
              <p className="text-xs font-semibold tracking-[0.08em] text-slate-400">{roleLabel}</p>
            </div>
          </div>
          <div className="space-y-2">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full rounded-xl px-3 py-2 text-left text-sm font-medium ${
                  activeTab === tab ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <button
            onClick={handleLogout}
            disabled={busy}
            className="mt-5 w-full rounded-full bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 disabled:opacity-60"
          >
            Sign out
          </button>
        </aside>

        <section className="surface-card p-6">
          {activeTab === 'Dashboard' ? (
            <>
              <h2 className="text-2xl font-bold text-slate-950">Welcome back, {displayName}</h2>
              <p className="mt-1 text-sm text-slate-600">Your account is active. Orders, saved addresses and requests will appear here as you use CivilMart.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Total Orders</p>
                  <p className="mt-1 text-2xl font-bold text-slate-950">{orders.length}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Total Spent</p>
                  <p className="mt-1 text-2xl font-bold text-slate-950">₹{totalSpent.toLocaleString('en-IN')}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Items Ordered</p>
                  <p className="mt-1 text-2xl font-bold text-slate-950">{totalItems}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Latest Status</p>
                  <p className="mt-1 text-2xl font-bold text-slate-950">
                    {orders[0]?.order_status ? formatOrderStatusLabel(orders[0].order_status) : 'None'}
                  </p>
                </div>
              </div>
              <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-semibold text-slate-700">{orders.length === 0 ? 'No activity yet' : 'Recent order activity'}</p>
                <p className="mt-1 text-sm text-slate-600">
                  {orders.length === 0
                    ? 'Once you place orders or save products, your account summary will update here automatically.'
                    : `Your latest order ${orders[0].id} is currently ${formatOrderStatusLabel(orders[0].order_status)}.`}
                </p>
              </div>
            </>
          ) : null}

          {activeTab === 'Orders' ? (
            <>
              <h2 className="text-2xl font-bold text-slate-950">My Orders</h2>
              {loadingOrders ? (
                <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-semibold text-slate-700">Loading orders...</p>
                </div>
              ) : orders.length === 0 ? (
                <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-semibold text-slate-700">No orders yet</p>
                  <p className="mt-1 text-sm text-slate-600">Your completed and active orders will appear here after your first purchase.</p>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {recentOrders.map((order) => (
                    <CustomerOrderTrackerCard key={order.id} order={order} />
                  ))}

                  {previousOrders.length > 0 ? (
                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">History</p>
                          <h3 className="mt-2 text-xl font-bold text-slate-950">Previous orders</h3>
                          <p className="mt-1 text-sm text-slate-600">
                            {previousOrders.length} older order{previousOrders.length > 1 ? 's' : ''} hidden here.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowPreviousOrders((current) => !current)}
                          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
                        >
                          {showPreviousOrders ? 'Hide previous orders' : 'View previous orders'}
                        </button>
                      </div>

                      {showPreviousOrders ? (
                        <div className="mt-4 space-y-3">
                          {previousOrders.map((order) => (
                            <CustomerOrderTrackerCard key={order.id} order={order} />
                          ))}
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              )}
            </>
          ) : null}

          {activeTab !== 'Dashboard' && activeTab !== 'Orders' ? (
            activeTab === 'Addresses' ? (
              <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
                <div>
                  <h2 className="text-2xl font-bold text-slate-950">Saved Addresses</h2>
                  {addresses.length === 0 ? (
                    <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-5">
                      <p className="text-sm font-semibold text-slate-700">No saved addresses yet</p>
                      <p className="mt-1 text-sm text-slate-600">Add an address here and you can reuse it during checkout.</p>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {addresses.map((address) => (
                        <div key={address.id} className="rounded-2xl border border-slate-200 p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="font-semibold text-slate-950">{address.label}</p>
                              <p className="mt-1 text-sm text-slate-600">{address.fullName} · {address.phone}</p>
                              <p className="mt-1 text-sm text-slate-600">{address.addressLine}, {address.city} - {address.pincode}</p>
                              {address.gstNumber ? <p className="mt-1 text-sm text-slate-500">GST: {address.gstNumber}</p> : null}
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => handleAddressEdit(address)} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                                Edit
                              </button>
                              <button onClick={() => handleAddressDelete(address.id)} className="rounded-full bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-600">
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <form onSubmit={handleAddressSubmit} className="rounded-2xl border border-slate-200 p-5">
                  <h3 className="text-lg font-bold text-slate-950">{addressForm.id ? 'Edit Address' : 'Add Address'}</h3>
                  <div className="mt-4 space-y-3">
                    <input name="label" value={addressForm.label} onChange={handleAddressChange} placeholder="Address label (Home / Site / Office)" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400" />
                    {addressErrors.label ? <p className="-mt-1 text-sm font-medium text-rose-600">{addressErrors.label}</p> : null}
                    <input name="fullName" value={addressForm.fullName} onChange={handleAddressChange} placeholder="Full name" className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${addressErrors.fullName ? 'border-rose-400' : 'border-slate-200'}`} />
                    {addressErrors.fullName ? <p className="-mt-1 text-sm font-medium text-rose-600">{addressErrors.fullName}</p> : null}
                    <input name="phone" value={addressForm.phone} onChange={handleAddressChange} inputMode="numeric" placeholder="Phone number" className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${addressErrors.phone ? 'border-rose-400' : 'border-slate-200'}`} />
                    {addressErrors.phone ? <p className="-mt-1 text-sm font-medium text-rose-600">{addressErrors.phone}</p> : null}
                    <input name="addressLine" value={addressForm.addressLine} onChange={handleAddressChange} placeholder="Address line" className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${addressErrors.addressLine ? 'border-rose-400' : 'border-slate-200'}`} />
                    {addressErrors.addressLine ? <p className="-mt-1 text-sm font-medium text-rose-600">{addressErrors.addressLine}</p> : null}
                    <input name="city" value={addressForm.city} onChange={handleAddressChange} placeholder="City" className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${addressErrors.city ? 'border-rose-400' : 'border-slate-200'}`} />
                    {addressErrors.city ? <p className="-mt-1 text-sm font-medium text-rose-600">{addressErrors.city}</p> : null}
                    <input name="pincode" value={addressForm.pincode} onChange={handleAddressChange} inputMode="numeric" placeholder="Pincode" className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${addressErrors.pincode ? 'border-rose-400' : 'border-slate-200'}`} />
                    {addressErrors.pincode ? <p className="-mt-1 text-sm font-medium text-rose-600">{addressErrors.pincode}</p> : null}
                    <input name="gstNumber" value={addressForm.gstNumber} onChange={handleAddressChange} placeholder="GST number (optional)" className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${addressErrors.gstNumber ? 'border-rose-400' : 'border-slate-200'}`} />
                    {addressErrors.gstNumber ? <p className="-mt-1 text-sm font-medium text-rose-600">{addressErrors.gstNumber}</p> : null}
                  </div>
                  {error ? <p className="mt-4 text-sm font-medium text-rose-600">{error}</p> : null}
                  {message ? <p className="mt-4 text-sm font-medium text-emerald-600">{message}</p> : null}
                  <div className="mt-4 flex gap-2">
                    <button type="submit" disabled={savingAddress} className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
                      {savingAddress ? 'Saving...' : addressForm.id ? 'Update address' : 'Save address'}
                    </button>
                    {addressForm.id ? (
                      <button type="button" onClick={resetAddressForm} className="rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700">
                        Cancel
                      </button>
                    ) : null}
                  </div>
                </form>
              </div>
            ) : (
              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="text-sm font-semibold text-slate-700">{activeTab}</p>
                <p className="mt-1 text-sm text-slate-600">No data available yet for this section.</p>
              </div>
            )
          ) : null}
        </section>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="page-shell py-10"><div className="surface-card p-8 text-center text-slate-600">Loading account...</div></div>}>
      <AccountPageContent />
    </Suspense>
  );
}
