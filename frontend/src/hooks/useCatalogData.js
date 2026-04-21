'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  fromSupabaseRow,
  getCustomProductsEventName,
} from '@/lib/customProducts';
import { fetchSupabaseCategories } from '@/lib/supabaseCategories';
import { fetchSupabaseProducts } from '@/lib/supabaseProducts';

const CatalogDataContext = createContext(null);

export function CatalogDataProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    async function syncCatalog() {
      if (mounted) {
        setLoading(true);
        setError('');
      }

      try {
        const [categoryRows, productRows] = await Promise.all([
          fetchSupabaseCategories(),
          fetchSupabaseProducts(),
        ]);

        if (!mounted) {
          return;
        }

        setCategories(categoryRows);
        setProducts(productRows.map(fromSupabaseRow).filter(Boolean));
      } catch (err) {
        if (!mounted) {
          return;
        }

        setCategories([]);
        setProducts([]);
        setError(err?.message || 'Unable to load catalogue data.');
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    syncCatalog();
    window.addEventListener(getCustomProductsEventName(), syncCatalog);

    return () => {
      mounted = false;
      window.removeEventListener(getCustomProductsEventName(), syncCatalog);
    };
  }, []);

  const productMap = useMemo(() => Object.fromEntries(products.map((product) => [product.id, product])), [products]);
  const featuredProducts = useMemo(() => products.slice(0, 8), [products]);
  const bestSellerProducts = useMemo(() => {
    return [...products]
      .sort((a, b) => {
        const salesDiff = (Number(b.salesCount) || 0) - (Number(a.salesCount) || 0);
        if (salesDiff !== 0) {
          return salesDiff;
        }

        const bestsellerDiff = Number(Boolean(b.bestseller)) - Number(Boolean(a.bestseller));
        if (bestsellerDiff !== 0) {
          return bestsellerDiff;
        }

        return (Number(b.rating) || 0) - (Number(a.rating) || 0);
      })
      .slice(0, 8);
  }, [products]);

  const value = useMemo(
    () => ({
      categories,
      products,
      productMap,
      featuredProducts,
      bestSellerProducts,
      loading,
      error,
    }),
    [categories, products, productMap, featuredProducts, bestSellerProducts, loading, error],
  );

  return <CatalogDataContext.Provider value={value}>{children}</CatalogDataContext.Provider>;
}

export function useCatalogData() {
  const context = useContext(CatalogDataContext);
  if (!context) {
    throw new Error('useCatalogData must be used within CatalogDataProvider');
  }
  return context;
}
