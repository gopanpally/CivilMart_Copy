'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Star, Truck } from 'lucide-react';
import { useCart } from '@/components/providers/CartProvider';
import { useCatalogData } from '@/hooks/useCatalogData';
import ProductCard from '@/components/ui/ProductCard';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem, setItemQuantity } = useCart();
  const { productMap, products, loading, error } = useCatalogData();
  const product = productMap[params?.id];
  const [quantity, setQuantity] = useState(1);
  const stockQuantity = Math.max(0, Number(product?.quantity ?? product?.specifications?.quantity) || 0);
  const isOutOfStock = product ? stockQuantity === 0 : false;
  const activePrice = useMemo(() => {
    if (!product) {
      return 0;
    }

    return [...product.bulkPricing].reverse().find((tier) => quantity >= tier.min)?.price || product.price;
  }, [product, quantity]);

  function handleBuyNow() {
    if (!product || isOutOfStock) {
      return;
    }

    setItemQuantity(product, quantity);
    router.push('/cart');
  }

  if (error) {
    return (
      <div className="page-shell py-8">
        <div className="surface-card p-8 text-center">
          <h1 className="text-2xl font-bold text-slate-950">Catalogue unavailable</h1>
          <p className="mt-2 text-slate-600">{error}</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="page-shell py-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="shimmer-card min-h-[420px]">
            <div className="shimmer-block h-full min-h-[420px]" />
          </div>
          <div className="shimmer-card p-8">
            <div className="space-y-5">
              <div className="flex gap-3">
                <div className="shimmer-block h-7 w-28 rounded-full" />
                <div className="shimmer-block h-7 w-36 rounded-full" />
              </div>
              <div className="shimmer-block h-12 w-4/5 rounded" />
              <div className="shimmer-block h-5 w-40 rounded" />
              <div className="shimmer-block h-24 w-full rounded-2xl" />
              <div className="shimmer-block h-32 w-full rounded-2xl" />
              <div className="shimmer-block h-40 w-full rounded-2xl" />
              <div className="flex gap-4">
                <div className="shimmer-block h-12 w-36 rounded-full" />
                <div className="shimmer-block h-12 w-36 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        <section className="mt-10">
          <div className="shimmer-block h-9 w-64 rounded" />
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="shimmer-card">
                <div className="shimmer-block aspect-[4/3]" />
                <div className="space-y-3 p-4">
                  <div className="shimmer-block h-3 w-24 rounded" />
                  <div className="shimmer-block h-5 w-3/4 rounded" />
                  <div className="shimmer-block h-4 w-1/2 rounded" />
                  <div className="shimmer-block h-10 w-full rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="page-shell py-8">
        <div className="surface-card p-8 text-center">
          <h1 className="text-2xl font-bold text-slate-950">Product not found</h1>
          <p className="mt-2 text-slate-600">This product may have been removed.</p>
          <Link href="/shop" className="mt-5 inline-flex rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white">
            Go to shop
          </Link>
        </div>
      </div>
    );
  }

  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);

  return (
    <div className="page-shell py-8">
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="surface-card overflow-hidden">
          <div className="relative min-h-[420px]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="surface-card p-8">
          <div className="flex flex-wrap items-center gap-3">
            {product.bestseller ? <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-950">Best Seller</span> : null}
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">GST invoice support</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">{product.name}</h1>
          <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="font-semibold">{product.rating}</span>
            <span>{product.categoryName}</span>
          </div>
          {isOutOfStock ? <p className="mt-3 text-sm font-semibold text-rose-600">Out of stock</p> : null}
          <p className="mt-5 text-base leading-7 text-slate-600">{product.description}</p>

          <div className="mt-6 rounded-2xl bg-slate-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Price</p>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-4xl font-bold tracking-tight text-slate-950">₹{activePrice.toLocaleString('en-IN')}</span>
              <span className="text-sm text-slate-500">{product.unit}</span>
            </div>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
              <Truck className="h-4 w-4" />
              {product.deliveryEstimate}
            </p>
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold text-slate-950">Specifications</p>
            <div className="mt-3 grid gap-3 rounded-2xl border border-slate-200 p-4 text-sm text-slate-600">
              <div className="flex justify-between"><span>Size</span><span className="font-semibold text-slate-950">{product.specifications.size}</span></div>
              <div className="flex justify-between"><span>Grade</span><span className="font-semibold text-slate-950">{product.specifications.grade}</span></div>
              <div className="flex justify-between"><span>Material</span><span className="font-semibold text-slate-950">{product.specifications.material}</span></div>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold text-slate-950">Bulk pricing</p>
            <div className="mt-3 space-y-3">
              {product.bulkPricing.map((tier) => (
                <div key={tier.label} className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3 text-sm">
                  <span className="font-semibold text-slate-950">{tier.label}</span>
                  <span className="text-slate-600">From {tier.min}+ units</span>
                  <span className="font-bold text-slate-950">₹{tier.price.toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="inline-flex items-center rounded-full border border-slate-200">
              <button onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="px-4 py-3 text-lg" disabled={isOutOfStock}>-</button>
              <span className="px-5 py-3 text-sm font-semibold">{quantity}</span>
              <button onClick={() => setQuantity((value) => value + 1)} className="px-4 py-3 text-lg" disabled={isOutOfStock}>+</button>
            </div>
            <button
              onClick={() => addItem(product, quantity)}
              disabled={isOutOfStock}
              className={`rounded-full px-6 py-3 font-semibold ${
                isOutOfStock ? 'bg-slate-200 text-slate-500' : 'bg-slate-950 text-white'
              }`}
            >
              {isOutOfStock ? 'Out of stock' : 'Add to cart'}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={isOutOfStock}
              className={`rounded-full px-6 py-3 font-semibold ${
                isOutOfStock ? 'bg-slate-200 text-slate-500' : 'bg-amber-400 text-slate-950'
              }`}
            >
              Buy now
            </button>
          </div>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-950">Related materials</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
