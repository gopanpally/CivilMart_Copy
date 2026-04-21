'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import ProductCard from '@/components/ui/ProductCard';
import { useCatalogData } from '@/hooks/useCatalogData';

export default function CategoryPage() {
  const params = useParams();
  const slug = params?.slug;
  const { categories, products, loading, error } = useCatalogData();
  const category = categories.find((item) => item.slug === slug);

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
        <section className="surface-card overflow-hidden">
          <div className="grid gap-0 lg:grid-cols-[1fr_380px]">
            <div className="p-8 md:p-10">
              <div className="shimmer-block h-4 w-24 rounded" />
              <div className="shimmer-block mt-4 h-10 w-56 rounded" />
              <div className="shimmer-block mt-4 h-4 w-full max-w-2xl rounded" />
              <div className="shimmer-block mt-3 h-4 w-4/5 rounded" />
              <div className="mt-6 flex flex-wrap gap-3">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div key={index} className="shimmer-block h-10 w-36 rounded-full" />
                ))}
              </div>
            </div>
            <div className="shimmer-block min-h-72" />
          </div>
        </section>

        <section className="mt-8">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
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

  if (!category) {
    return (
      <div className="page-shell py-8">
        <div className="surface-card p-8 text-center">
          <h1 className="text-2xl font-bold text-slate-950">Category not found</h1>
          <p className="mt-2 text-slate-600">This category is not available.</p>
          <Link href="/shop" className="mt-5 inline-flex rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white">
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  const categoryProducts = products.filter((product) => product.category === slug);

  return (
    <div className="page-shell py-8">
      <section className="surface-card overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[1fr_380px]">
          <div className="p-8 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Category</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950">{category.name}</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{category.description}</p>
            {slug === 'cement' ? (
              <div className="mt-6 flex flex-wrap gap-3">
                {categoryProducts.slice(0, 5).map((item) => (
                  <span
                    key={item.id}
                    className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
          <div className="relative min-h-72">
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(max-width: 1024px) 100vw, 380px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
