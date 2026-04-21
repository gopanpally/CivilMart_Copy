'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ui/ProductCard';
import { useCatalogData } from '@/hooks/useCatalogData';

function ShopContent() {
  const router = useRouter();
  const { categories, products, loading, error } = useCatalogData();
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const [activeCategory, setActiveCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState(10000);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  useEffect(() => {
    if (initialSearch) {
      setActiveCategory('all');
    }
  }, [initialSearch]);

  function handleCategorySelect(categorySlug) {
    setActiveCategory(categorySlug);
    setCurrentPage(1);
    if (initialSearch) {
      router.replace('/shop');
    }
  }

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
        const matchesSearch = `${product.name} ${product.categoryName}`.toLowerCase().includes(initialSearch.toLowerCase());
        const matchesPrice = product.price <= maxPrice;
        return matchesCategory && matchesSearch && matchesPrice;
      }),
    [products, activeCategory, initialSearch, maxPrice],
  );

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage,
  );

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
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="shimmer-card h-[420px] p-6" />
          <section>
            <div className="shimmer-block mb-5 h-12 w-72 rounded" />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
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
      </div>
    );
  }

  return (
    <div className="page-shell py-8">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="surface-card h-fit p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Filters</p>
          <div className="mt-6">
            <p className="text-sm font-semibold text-slate-950">Category</p>
            <div className="mt-3 space-y-2">
              <button onClick={() => handleCategorySelect('all')} className={`block w-full rounded-xl px-3 py-2 text-left text-sm ${activeCategory === 'all' ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-700'}`}>
                All categories
              </button>
              {categories.map((category) => (
                <button
                  key={category.slug}
                  onClick={() => handleCategorySelect(category.slug)}
                  className={`block w-full rounded-xl px-3 py-2 text-left text-sm ${activeCategory === category.slug ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-700'}`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8">
            <p className="text-sm font-semibold text-slate-950">Price range</p>
            <input
              type="range"
              min="100"
              max="10000"
              step="100"
              value={maxPrice}
              onChange={(event) => { setMaxPrice(Number(event.target.value)); setCurrentPage(1); }}
              className="mt-4 w-full"
            />
            <p className="mt-2 text-sm text-slate-600">Up to ₹{maxPrice.toLocaleString('en-IN')}</p>
          </div>
        </aside>

        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Catalogue</p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Construction materials</h1>
              <p className="mt-2 text-sm text-slate-600">
                {initialSearch ? `Showing results for "${initialSearch}"` : 'Browse by category, search or price range.'}
              </p>
            </div>
            <div className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
              {filteredProducts.length} products
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {totalPages > 1 ? (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                onClick={() => { setCurrentPage((p) => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                disabled={currentPage === 1}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-40"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className={`h-10 w-10 rounded-full text-sm font-semibold transition ${
                    currentPage === page
                      ? 'bg-slate-950 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => { setCurrentPage((p) => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                disabled={currentPage === totalPages}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="page-shell py-8">Loading catalogue...</div>}>
      <ShopContent />
    </Suspense>
  );
}
