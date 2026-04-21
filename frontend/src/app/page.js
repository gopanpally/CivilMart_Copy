'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  Blocks,
  Droplets,
  Factory,
  LayoutGrid,
  Package,
  PaintRoller,
  PanelTop,
  Shovel,
  Truck,
  Zap,
} from 'lucide-react';
import ProductCard from '@/components/ui/ProductCard';
import { useCatalogData } from '@/hooks/useCatalogData';

const iconMap = {
  Package,
  Shovel,
  Blocks,
  Truck,
  PaintRoller,
  PanelTop,
  Zap,
  Droplets,
  Factory,
  LayoutGrid,
};

export default function HomePage() {
  const { categories, products, featuredProducts, bestSellerProducts, loading, error } = useCatalogData();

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
      <div className="space-y-10 py-8">
        <section className="page-shell">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="shimmer-block h-[420px] rounded-[2rem]" />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-1">
              <div className="shimmer-block h-72 rounded-[2rem]" />
              <div className="shimmer-block h-48 rounded-[2rem]" />
            </div>
          </div>
        </section>

        {Array.from({ length: 3 }).map((_, sectionIndex) => (
          <section key={sectionIndex} className="page-shell">
            <div className="shimmer-block mb-5 h-10 w-72 rounded" />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, cardIndex) => (
                <div key={cardIndex} className="shimmer-card">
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
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-10 py-8">
      <section className="page-shell">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-8 text-white soft-shadow md:p-12">
            <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-200">
              Premium construction supply
            </span>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
              Modern procurement for cement, steel, sand, plumbing and project finishes.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
              CivilMart delivers an Amazon-like buying flow tailored for contractors and builders:
              clear categories, bulk pricing, GST invoicing, location delivery messaging and fast reorder paths.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/shop" className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">
                Start shopping
              </Link>
              <Link href="/b2b" className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                Bulk order enquiry
              </Link>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-1">
            <div className="surface-card p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Construction deals</p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950">Save more on bulk project orders</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Contractor pricing, order by ton/truck, and invoice-ready billing for site purchases.
              </p>
              <div className="relative mt-5 h-48 w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/hero_banner.png"
                  alt="Construction deals"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="surface-card grid gap-4 p-6">
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Location delivery</p>
                  <p className="text-lg font-bold text-slate-950">Hyderabad dispatch in 2-3 days</p>
                </div>
                <Truck className="h-10 w-10 text-slate-900" />
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                <div>
                  <p className="text-sm font-semibold text-slate-500">GST support</p>
                  <p className="text-lg font-bold text-slate-950">Invoice ready for every order</p>
                </div>
                <Package className="h-10 w-10 text-slate-900" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Categories</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Everything needed on a construction site</h2>
          </div>
          <Link href="/shop" className="text-sm font-semibold text-slate-600 hover:text-slate-950">View all products</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => {
            const Icon = iconMap[category.icon];
            const categoryProducts = products.filter((product) => product.category === category.slug);
            return (
              <Link key={category.slug} href={`/categories/${category.slug}`} className="surface-card group flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950/90 text-white shadow-lg">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold text-slate-950">{category.name}</h3>
                  <p className="mt-2 min-h-[96px] text-sm leading-6 text-slate-600">{category.description}</p>
                  <p className="mt-auto pt-4 text-sm font-semibold text-slate-950">{categoryProducts.length} main items</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="page-shell">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Featured products</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Contractor-ready recommendations</h2>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="page-shell">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Best sellers</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Fast-moving materials builders trust</h2>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {bestSellerProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
