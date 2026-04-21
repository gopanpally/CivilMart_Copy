'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search, ShoppingCart, Menu, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useCart } from '@/components/providers/CartProvider';
import { useCatalogData } from '@/hooks/useCatalogData';
import { useAdminAccess } from '@/hooks/useAdminAccess';

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { items } = useCart();
  const { categories, products, loading } = useCatalogData();
  const { accessState } = useAdminAccess();
  const [search, setSearch] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchContainerRef = useRef(null);

  const searchSuggestions = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return [];
    }

    return products
      .filter((product) => `${product.name} ${product.categoryName || ''}`.toLowerCase().includes(query))
      .slice(0, 6);
  }, [products, search]);
  const showSuggestions = isSearchFocused && search.trim().length > 0;

  useEffect(() => {
    if (pathname === '/shop') {
      setSearch(searchParams.get('search') || '');
      return;
    }

    setSearch('');
  }, [pathname, searchParams]);

  useEffect(() => {
    function handlePointerDown(event) {
      if (!searchContainerRef.current?.contains(event.target)) {
        setIsSearchFocused(false);
      }
    }

    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setIsSearchFocused(false);
    router.push(search.trim() ? `/shop?search=${encodeURIComponent(search)}` : '/');
  }

  function handleSearchChange(event) {
    const nextValue = event.target.value;
    setSearch(nextValue);

    if (!nextValue.trim()) {
      router.push('/');
    }
  }

  function handleSuggestionSelect(product) {
    setSearch(product.name);
    setIsSearchFocused(false);
    router.push(`/products/${product.id}`);
  }

  function handleViewAllResults() {
    setIsSearchFocused(false);
    router.push(`/shop?search=${encodeURIComponent(search.trim())}`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="page-shell flex items-center gap-4 py-4">
        <Link href="/" className="shrink-0">
          <div className="flex items-center gap-3">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <Image
                src="/images/categories/CMLOGO.png"
                alt="CivilMart logo"
                width={44}
                height={44}
                className="h-11 w-11 object-cover"
              />
            </div>
            <div>
              <div className="text-lg font-bold tracking-tight text-slate-950">CivilMart</div>
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Build supply</div>
            </div>
          </div>
        </Link>

        <div ref={searchContainerRef} className="relative hidden flex-1 md:block">
          <form onSubmit={handleSubmit} className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              value={search}
              onChange={handleSearchChange}
              onFocus={() => setIsSearchFocused(true)}
              placeholder="Search cement, sand, electricals, pipes..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </form>

          {showSuggestions ? (
            <div className="absolute left-0 right-0 top-[calc(100%+0.75rem)] z-50 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
              {searchSuggestions.length > 0 ? (
                <>
                  <div className="border-b border-slate-100 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Suggestions
                  </div>
                  <div className="max-h-[360px] overflow-y-auto py-2">
                    {searchSuggestions.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => handleSuggestionSelect(product)}
                        className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition hover:bg-slate-50"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-950">{product.name}</p>
                          <p className="mt-1 truncate text-xs uppercase tracking-[0.14em] text-slate-400">
                            {product.categoryName || product.category}
                          </p>
                        </div>
                        <p className="shrink-0 text-sm font-semibold text-slate-700">
                          ₹{Number(product.price || 0).toLocaleString('en-IN')}
                        </p>
                      </button>
                    ))}
                  </div>
                  <div className="border-t border-slate-100 p-2">
                    <button
                      type="button"
                      onClick={handleViewAllResults}
                      className="w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                    >
                      See all results for "{search.trim()}"
                    </button>
                  </div>
                </>
              ) : (
                <div className="px-4 py-5 text-sm text-slate-500">
                  No matching items found for "{search.trim()}".
                </div>
              )}
            </div>
          ) : null}
        </div>

        <div className="ml-auto flex items-center gap-3">
          <Link href="/shop" className="hidden rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 lg:inline-flex">
            Products
          </Link>
          {accessState === 'allowed' ? (
            <Link href="/admin" className="hidden rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 lg:inline-flex">
              Admin
            </Link>
          ) : null}
          <Link href="/account" className="hidden rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 lg:inline-flex">
            Account
          </Link>
          <Link href="/cart" className="relative inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold shadow-sm">
            <ShoppingCart className="h-4 w-4" />
            Cart
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-amber-500 px-1 text-xs font-bold text-slate-950">
              {items.reduce((total, item) => total + item.quantity, 0)}
            </span>
          </Link>
          <button onClick={() => setMobileMenuOpen(true)} className="inline-flex rounded-full border border-slate-200 p-3 lg:hidden">
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="border-t border-slate-100 bg-slate-950 text-white">
        <div className="page-shell flex gap-6 overflow-x-auto py-3 text-sm">
          {accessState === 'allowed' ? (
            <Link href="/admin/dashboard" className="whitespace-nowrap font-semibold text-amber-300 transition hover:text-amber-200">
              Sales Dashboard
            </Link>
          ) : null}
          {loading
            ? Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-5 w-24 animate-pulse rounded bg-white/10" />
              ))
            : categories.map((category) => (
                <Link key={category.slug} href={`/categories/${category.slug}`} className="whitespace-nowrap text-slate-200 transition hover:text-white">
                  {category.name}
                </Link>
              ))}
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileMenuOpen(false)} />
          <nav className="absolute right-0 top-0 flex h-full w-72 flex-col bg-white shadow-2xl animate-[slideIn_0.2s_ease-out]">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <span className="text-lg font-bold text-slate-950">Menu</span>
              <button onClick={() => setMobileMenuOpen(false)} className="rounded-full p-2 hover:bg-slate-100">
                <X className="h-5 w-5 text-slate-600" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <div className="space-y-1">
                <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="block rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Products
                </Link>
                <Link href="/account" onClick={() => setMobileMenuOpen(false)} className="block rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Account
                </Link>
                <Link href="/cart" onClick={() => setMobileMenuOpen(false)} className="block rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Cart ({items.reduce((total, item) => total + item.quantity, 0)})
                </Link>
                {accessState === 'allowed' ? (
                  <>
                    <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="block rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                      Admin
                    </Link>
                    <Link href="/admin/dashboard" onClick={() => setMobileMenuOpen(false)} className="block rounded-xl px-3 py-3 text-sm font-semibold text-amber-600 hover:bg-amber-50">
                      Sales Dashboard
                    </Link>
                  </>
                ) : null}
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="px-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Categories</p>
                <div className="mt-2 space-y-1">
                  {categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/categories/${category.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block rounded-xl px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
