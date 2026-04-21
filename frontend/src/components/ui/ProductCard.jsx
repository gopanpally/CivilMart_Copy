'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Star, Package } from 'lucide-react';
import { useCart } from '@/components/providers/CartProvider';
import { useToast } from '@/components/ui/Toast';

export default function ProductCard({ product }) {
  const router = useRouter();
  const { items, addItem, updateItem, removeItem, setItemQuantity } = useCart();
  const toast = useToast();
  const [imgError, setImgError] = useState(false);
  const cartItem = items.find((item) => item.id === product.id);
  const quantity = cartItem?.quantity || 0;
  const stockQuantity = Math.max(0, Number(product.specifications?.quantity) || 0);
  const isOutOfStock = stockQuantity === 0;
  const bulkPricing = product.bulkPricing;
  const bestBulkTier = Array.isArray(bulkPricing) && bulkPricing.length > 1 ? bulkPricing[bulkPricing.length - 1] : null;
  const bulkDiscount = bestBulkTier && product.price > 0
    ? Math.round(((product.price - bestBulkTier.price) / product.price) * 100)
    : 0;

  function handleBuyNow() {
    if (isOutOfStock) {
      return;
    }

    setItemQuantity(product, Math.max(1, quantity || 1));
    router.push('/cart');
  }

  return (
    <div className="group surface-card overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
          {imgError ? (
            <div className="flex h-full w-full items-center justify-center bg-slate-100">
              <Package className="h-12 w-12 text-slate-300" />
            </div>
          ) : (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
              className="object-cover transition duration-300 group-hover:scale-105"
              onError={() => setImgError(true)}
            />
          )}
          {product.bestseller ? (
            <span className="absolute left-3 top-3 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-slate-950">
              Best Seller
            </span>
          ) : null}
          {isOutOfStock ? (
            <span className="absolute right-3 top-3 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white">
              Out of Stock
            </span>
          ) : null}
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/products/${product.id}`} className="block">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{product.categoryName}</p>
          <h3 className="mt-2 line-clamp-2 min-h-12 text-base font-semibold text-slate-950">{product.name}</h3>
        </Link>
        <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="font-semibold">{product.rating}</span>
          </div>
          <span>GST invoice</span>
        </div>
        <div className="mt-4">
          <p className="text-2xl font-bold tracking-tight text-slate-950">₹{product.price.toLocaleString('en-IN')}</p>
          <p className="text-sm text-slate-500">{product.unit}</p>
          {isOutOfStock ? <p className="mt-1 text-sm font-medium text-rose-600">Out of stock</p> : null}
          {!isOutOfStock && bulkDiscount > 0 ? (
            <p className="mt-1 text-xs font-semibold text-emerald-600">
              Save {bulkDiscount}% on bulk ({bestBulkTier.min}+ units)
            </p>
          ) : null}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {isOutOfStock ? (
            <button
              type="button"
              disabled
              className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-400"
            >
              Out of Stock
            </button>
          ) : quantity > 0 ? (
            <div className="inline-flex items-center justify-between rounded-full border border-slate-200 bg-slate-100 px-2 py-1">
              <button
                onClick={() => (quantity <= 1 ? removeItem(product.id) : updateItem(product.id, quantity - 1))}
                className="h-8 w-8 rounded-full text-lg font-semibold text-slate-800 transition hover:bg-slate-200"
                aria-label={`Decrease ${product.name} quantity`}
              >
                -
              </button>
              <span className="px-3 text-sm font-semibold text-slate-950">{quantity}</span>
              <button
                onClick={() => quantity < stockQuantity && updateItem(product.id, quantity + 1)}
                disabled={quantity >= stockQuantity}
                className="h-8 w-8 rounded-full text-lg font-semibold text-slate-800 transition hover:bg-slate-200 disabled:opacity-40 disabled:hover:bg-transparent"
                aria-label={`Increase ${product.name} quantity`}
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={() => { addItem(product); toast(`${product.name} added to cart`); }}
              className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Add to Cart
            </button>
          )}
          <button
            type="button"
            onClick={handleBuyNow}
            className={`rounded-full px-4 py-2 text-center text-sm font-semibold transition ${
              isOutOfStock
                ? 'bg-slate-200 text-slate-500'
                : 'bg-amber-400 text-slate-950 hover:bg-amber-300'
            }`}
            disabled={isOutOfStock}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
