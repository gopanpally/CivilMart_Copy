'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/components/providers/CartProvider';

export default function CartPage() {
  const { items, removeItem, updateItem } = useCart();
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="page-shell py-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <section className="surface-card p-6">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">Your cart</h1>
          <div className="mt-6 space-y-4">
            {items.length === 0 ? (
              <div className="rounded-2xl bg-slate-50 p-8 text-center text-slate-600">
                <p>Your cart is empty.</p>
                <Link href="/shop" className="mt-4 inline-flex rounded-full bg-amber-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">
                  Browse products
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="grid gap-4 rounded-2xl border border-slate-200 p-4 md:grid-cols-[120px_1fr_auto]">
                  <div className="relative h-28 w-full overflow-hidden rounded-2xl">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-950">{item.name}</h2>
                    <p className="mt-1 text-sm text-slate-500">{item.unit}</p>
                    <p className="mt-3 text-xl font-bold text-slate-950">₹{item.price.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <div className="inline-flex items-center rounded-full border border-slate-200">
                      <button onClick={() => updateItem(item.id, item.quantity - 1)} className="px-4 py-2">-</button>
                      <span className="px-4 py-2 text-sm font-semibold">{item.quantity}</span>
                      <button onClick={() => updateItem(item.id, item.quantity + 1)} className="px-4 py-2">+</button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-sm font-semibold text-rose-500">
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <aside className="surface-card h-fit p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Order summary</p>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="flex justify-between"><span>Items</span><span>{items.length}</span></div>
            <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
            <div className="flex justify-between"><span>Delivery</span><span>Calculated at checkout</span></div>
          </div>
          <Link href="/checkout" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-amber-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">
            Checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}
