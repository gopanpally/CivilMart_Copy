'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import {
  createCustomProduct,
  emitCustomProductsUpdated,
  fromSupabaseRow,
  toSupabaseRow,
} from '@/lib/customProducts';
import { supabase } from '@/lib/supabase';
import { fetchSupabaseCategories } from '@/lib/supabaseCategories';
import {
  deleteSupabaseProduct,
  insertSupabaseProduct,
  updateSupabaseProduct,
} from '@/lib/supabaseProducts';
import { fetchSupabaseProductsByCategory } from '@/lib/supabaseAdmin';
import { useAdminAccess } from '@/hooks/useAdminAccess';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import { hasAdminFormErrors, validateProductForm } from '@/lib/adminValidation';

const initialProductForm = {
  name: '',
  price: '',
  quantity: '',
  unit: 'per unit',
  image: '',
  rating: '4.5',
  description: '',
  grade: '',
  material: '',
  size: '',
  deliveryEstimate: '',
  bestseller: false,
};

export default function AdminCategoryPage() {
  const params = useParams();
  const categorySlug = params?.slug;
  const { accessState, accessError } = useAdminAccess();

  const [category, setCategory] = useState(null);
  const [catalogProducts, setCatalogProducts] = useState([]);
  const [form, setForm] = useState(initialProductForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pendingDeleteProduct, setPendingDeleteProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [stockFilter, setStockFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [previewImageErrored, setPreviewImageErrored] = useState(false);

  useEffect(() => {
    if (accessError) {
      setError(accessError);
    }
  }, [accessError]);

  useEffect(() => {
    let mounted = true;
    const loadStart = Date.now();

    async function loadCategoryData() {
      if (accessState !== 'allowed') {
        return;
      }

      try {
        const [categoryRows, productRows] = await Promise.all([
          fetchSupabaseCategories(),
          fetchSupabaseProductsByCategory(categorySlug),
        ]);
        if (!mounted) {
          return;
        }

        const currentCategory = categoryRows.find((item) => item.slug === categorySlug);
        setCategory(currentCategory || null);
        setCatalogProducts(productRows.map(fromSupabaseRow).filter(Boolean));
      } catch (err) {
        if (mounted) {
          setError(err.message || 'Failed to load category data.');
        }
      } finally {
        const elapsed = Date.now() - loadStart;
        const remaining = Math.max(0, 500 - elapsed);
        if (remaining > 0) {
          await new Promise((resolve) => setTimeout(resolve, remaining));
        }
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadCategoryData();
    return () => {
      mounted = false;
    };
  }, [accessState, categorySlug]);

  useEffect(() => {
    const hasUnsavedChanges =
      editingId !== null ||
      Object.entries(form).some(([key, value]) => value !== initialProductForm[key]);

    if (!hasUnsavedChanges) {
      return undefined;
    }

    function handleBeforeUnload(event) {
      event.preventDefault();
      event.returnValue = '';
    }

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [editingId, form]);

  const totalProducts = useMemo(() => catalogProducts.length, [catalogProducts]);
  const lowStockProducts = useMemo(
    () =>
      catalogProducts.filter((product) => {
        const quantity = Number(product.quantity ?? product.specifications?.quantity) || 0;
        return quantity > 0 && quantity <= 10;
      }).length,
    [catalogProducts],
  );
  const outOfStockProducts = useMemo(
    () =>
      catalogProducts.filter(
        (product) => (Number(product.quantity ?? product.specifications?.quantity) || 0) === 0,
      ).length,
    [catalogProducts],
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const nextProducts = catalogProducts.filter((product) => {
      const searchableText = [
        product.name,
        product.description,
        product.specifications?.material,
        product.specifications?.grade,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const quantity = Number(product.quantity ?? product.specifications?.quantity) || 0;
      const matchesQuery = !query || searchableText.includes(query);
      const matchesStock =
        stockFilter === 'all' ||
        (stockFilter === 'low' && quantity > 0 && quantity <= 10) ||
        (stockFilter === 'out' && quantity === 0) ||
        (stockFilter === 'bestseller' && product.bestseller);

      return matchesQuery && matchesStock;
    });

    return [...nextProducts].sort((left, right) => {
      if (sortBy === 'stock-asc') {
        return (
          (Number(left.quantity ?? left.specifications?.quantity) || 0) -
          (Number(right.quantity ?? right.specifications?.quantity) || 0)
        );
      }

      if (sortBy === 'stock-desc') {
        return (
          (Number(right.quantity ?? right.specifications?.quantity) || 0) -
          (Number(left.quantity ?? left.specifications?.quantity) || 0)
        );
      }

      if (sortBy === 'price-desc') {
        return Number(right.price || 0) - Number(left.price || 0);
      }

      if (sortBy === 'name') {
        return String(left.name || '').localeCompare(String(right.name || ''));
      }

      return 0;
    });
  }, [catalogProducts, searchQuery, sortBy, stockFilter]);

  function resetForm() {
    setForm(initialProductForm);
    setFieldErrors({});
    setEditingId(null);
    setPreviewImageErrored(false);
    setError('');
  }

  function saveProducts(nextProducts, shouldEmit = true) {
    setCatalogProducts(nextProducts);
    if (shouldEmit) {
      emitCustomProductsUpdated();
    }
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    if (successMessage) {
      setSuccessMessage('');
    }
    if (fieldErrors[name]) {
      setFieldErrors((current) => ({ ...current, [name]: '' }));
    }

    if (name === 'image') {
      setPreviewImageErrored(false);
    }

    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  function handleEdit(product) {
    setForm({
      name: product.name || '',
      price: String(product.price || ''),
      quantity: String(product.quantity ?? product.specifications?.quantity ?? ''),
      unit: product.unit || 'per unit',
      image: product.image || '',
      rating: String(product.rating || 4.5),
      description: product.description || '',
      grade: product.specifications?.grade || '',
      material: product.specifications?.material || '',
      size: product.specifications?.size || '',
      deliveryEstimate: product.deliveryEstimate || '',
      bestseller: Boolean(product.bestseller),
    });
    setEditingId(product.id);
    setFieldErrors({});
    setPreviewImageErrored(false);
    setError('');
    setSuccessMessage('');
  }

  async function confirmProductDelete() {
    if (!pendingDeleteProduct) {
      return;
    }

    try {
      await deleteSupabaseProduct(pendingDeleteProduct.id);
      saveProducts(catalogProducts.filter((item) => item.id !== pendingDeleteProduct.id));
      setSuccessMessage('Item has been deleted successfully.');
    } catch (err) {
      setError(err.message || 'Unable to delete product.');
    }

    if (editingId === pendingDeleteProduct.id) {
      resetForm();
    }

    setPendingDeleteProduct(null);
  }

  async function handleImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    setError('');
    setSuccessMessage('');

    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const path = `products/${Date.now()}-${safeName}`;
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(path, file, { upsert: true });

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage.from('product-images').getPublicUrl(path);
      setForm((current) => ({ ...current, image: data.publicUrl }));
      setPreviewImageErrored(false);
    } catch (err) {
      setError(err.message || 'Image upload failed.');
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccessMessage('');

    const validationErrors = validateProductForm(form, catalogProducts, editingId);
    if (hasAdminFormErrors(validationErrors)) {
      setFieldErrors(validationErrors);
      setError('Please correct the highlighted product details.');
      return;
    }

    setFieldErrors({});
    const price = Number(form.price);
    const quantity = Math.max(0, Number(form.quantity) || 0);

    if (!category) {
      setError('Category not found.');
      return;
    }

    setSaving(true);
    try {
      const nextProduct = createCustomProduct({
        ...form,
        category: category.slug,
        categoryName: category.name,
        categoryImage: category.image,
        id: editingId || undefined,
        price,
        quantity,
        rating: Number(form.rating),
      });
      const payload = toSupabaseRow(nextProduct);

      if (editingId) {
        const row = await updateSupabaseProduct(editingId, payload);
        const updated = fromSupabaseRow(row);
        saveProducts(catalogProducts.map((item) => (item.id === editingId ? updated : item)));
        setSuccessMessage('Item has been updated successfully.');
      } else {
        const row = await insertSupabaseProduct(payload);
        const inserted = fromSupabaseRow(row);
        saveProducts([inserted, ...catalogProducts]);
        setSuccessMessage('Item has been added successfully.');
      }
      resetForm();
    } catch (err) {
      setError(err.message || 'Unable to save product.');
    } finally {
      setSaving(false);
    }
  }

  if (accessState === 'loading') {
    return (
      <div className="page-shell py-8">
        <div className="grid gap-6 xl:grid-cols-[1fr_460px]">
          <section className="shimmer-card p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="shimmer-block h-4 w-20 rounded" />
                <div className="shimmer-block mt-3 h-8 w-40 rounded" />
              </div>
              <div className="shimmer-block h-11 w-32 rounded-full" />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="shimmer-block h-12 min-w-[260px] flex-1 rounded-xl" />
              <div className="shimmer-block h-12 w-40 rounded-xl" />
              <div className="shimmer-block h-12 w-40 rounded-xl" />
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
              <div className="shimmer-block h-12 w-full" />
              <div className="space-y-3 p-4">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div key={index} className="shimmer-block h-14 w-full rounded-xl" />
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-6 xl:sticky xl:top-28 xl:self-start">
            <div className="shimmer-card space-y-4 p-6">
              <div className="shimmer-block h-4 w-40 rounded" />
              <div className="shimmer-block h-14 w-full rounded-2xl" />
              {Array.from({ length: 7 }).map((_, index) => (
                <div key={index} className="shimmer-block h-12 w-full rounded-xl" />
              ))}
              <div className="shimmer-block h-40 w-full rounded-2xl" />
              <div className="shimmer-block h-12 w-full rounded-full" />
            </div>

            <div className="shimmer-card p-6">
              <div className="shimmer-block h-4 w-32 rounded" />
              <div className="mt-4 space-y-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="shimmer-block h-14 w-full rounded-2xl" />
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  if (accessState === 'guest') {
    return (
      <div className="page-shell py-8">
        <div className="surface-card p-8 text-center">
          <h1 className="text-2xl font-bold text-slate-950">Login required</h1>
          <p className="mt-2 text-slate-600">Please login to continue.</p>
          <Link href="/account" className="mt-5 inline-flex rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white">
            Go to login
          </Link>
        </div>
      </div>
    );
  }

  if (accessState === 'forbidden') {
    return (
      <div className="page-shell py-8">
        <div className="surface-card p-8 text-center">
          <h1 className="text-2xl font-bold text-slate-950">Admin access only</h1>
          <p className="mt-2 text-slate-600">Your account is a normal user account.</p>
        </div>
      </div>
    );
  }

  if (!loading && !category) {
    return (
      <div className="page-shell py-8">
        <div className="surface-card p-8 text-center">
          <h1 className="text-2xl font-bold text-slate-950">Category not found</h1>
          <p className="mt-2 text-slate-600">This admin category page is not available.</p>
          <Link href="/admin" className="mt-5 inline-flex rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white">
            Back to admin
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/admin" className="text-sm font-semibold text-slate-500 hover:text-slate-900">
            Back to categories
          </Link>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">{category?.name}</h1>
          <p className="mt-2 text-sm text-slate-600">Manage products and settings for this category.</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_460px]">
        <section className="surface-card p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Products</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">{totalProducts} items</h2>
            </div>
            <button onClick={resetForm} className="rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-800">
              New product
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products by name, material, grade..."
              className="min-w-[260px] flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
            />
            <select
              value={stockFilter}
              onChange={(event) => setStockFilter(event.target.value)}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
            >
              <option value="all">All stock states</option>
              <option value="low">Low stock only</option>
              <option value="out">Out of stock only</option>
              <option value="bestseller">Best sellers</option>
            </select>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
            >
              <option value="newest">Newest first</option>
              <option value="stock-asc">Stock: low to high</option>
              <option value="stock-desc">Stock: high to low</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name: A to Z</option>
            </select>
            <div className="rounded-full bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700">
              Low stock: {lowStockProducts}
            </div>
            <div className="rounded-full bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700">
              Out of stock: {outOfStockProducts}
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full table-fixed text-left text-sm">
              <colgroup>
                <col className="w-[38%]" />
                <col className="w-[16%]" />
                <col className="w-[16%]" />
                <col className="w-[30%]" />
              </colgroup>
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  Array.from({ length: 5 }).map((_, index) => (
                    <tr key={index} className="border-t border-slate-200">
                      <td className="px-4 py-4" colSpan={4}>
                        <div className="shimmer-block h-12 w-full rounded-xl" />
                      </td>
                    </tr>
                  ))
                ) : filteredProducts.length === 0 ? (
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-6 text-slate-500" colSpan={4}>
                      {catalogProducts.length === 0 ? 'No products in this category yet.' : 'No products match the current filters.'}
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => {
                    const quantity = Number(product.quantity ?? product.specifications?.quantity) || 0;
                    const stockTone =
                      quantity === 0
                        ? 'bg-rose-50 text-rose-700'
                        : quantity <= 10
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-emerald-50 text-emerald-700';
                    const stockLabel =
                      quantity === 0 ? 'Out of stock' : quantity <= 10 ? `Low stock (${quantity})` : `In stock (${quantity})`;

                    return (
                      <tr key={product.id} className="border-t border-slate-200">
                        <td className="px-4 py-4">
                          <div className="font-medium text-slate-950">{product.name}</div>
                          <div className="mt-1 text-xs text-slate-500">{product.specifications?.material || 'General material'}</div>
                          <button
                            type="button"
                            onClick={() => navigator.clipboard.writeText(product.id)}
                            className="mt-2 text-xs font-semibold text-slate-500 hover:text-slate-900"
                          >
                            Copy product ID
                          </button>
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-slate-600">
                          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${stockTone}`}>
                            {stockLabel}
                          </span>
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-slate-600">
                          ₹{product.price.toLocaleString('en-IN')}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex justify-end gap-2 whitespace-nowrap">
                            <button
                              onClick={() => handleEdit(product)}
                              className="min-w-[96px] rounded-full bg-slate-100 px-4 py-2 text-center font-semibold text-slate-700"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => setPendingDeleteProduct(product)}
                              className="min-w-[96px] rounded-full bg-rose-50 px-4 py-2 text-center font-semibold text-rose-600"
                              disabled={saving}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-6 xl:sticky xl:top-28 xl:self-start">
          <form onSubmit={handleSubmit} className="surface-card space-y-4 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
              {editingId ? `Edit product in ${category?.name}` : `Add product to ${category?.name}`}
            </p>
            <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
              {editingId
                ? 'You are editing an existing product. Unsaved changes will be lost if you leave this page.'
                : 'Create a new product for this category with clear stock and delivery details.'}
            </div>

            <div className="grid gap-4">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Product name"
                className={`rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${fieldErrors.name ? 'border-rose-400' : 'border-slate-200'}`}
              />
              {fieldErrors.name ? <p className="-mt-2 text-sm font-medium text-rose-600">{fieldErrors.name}</p> : null}

              <div className="grid grid-cols-2 gap-3">
                <input
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  type="number"
                  min="1"
                  step="1"
                  placeholder="Price"
                  className={`rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${fieldErrors.price ? 'border-rose-400' : 'border-slate-200'}`}
                />
                <input
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  type="number"
                  min="0"
                  step="1"
                  placeholder="Quantity"
                  className={`rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${fieldErrors.quantity ? 'border-rose-400' : 'border-slate-200'}`}
                />
              </div>
              {fieldErrors.price ? <p className="-mt-2 text-sm font-medium text-rose-600">{fieldErrors.price}</p> : null}
              {fieldErrors.quantity ? <p className="-mt-2 text-sm font-medium text-rose-600">{fieldErrors.quantity}</p> : null}

              <input
                name="unit"
                value={form.unit}
                onChange={handleChange}
                placeholder="Unit (e.g. per bag)"
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
              />
              <input
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="Image URL or /images/..."
                className={`rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${fieldErrors.image ? 'border-rose-400' : 'border-slate-200'}`}
              />
              {fieldErrors.image ? <p className="-mt-2 text-sm font-medium text-rose-600">{fieldErrors.image}</p> : null}
              <input type="file" accept="image/*" onChange={handleImageUpload} className="text-sm text-slate-600" />

              {form.image ? (
                <div className="relative h-40 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  {previewImageErrored ? (
                    <div className="flex h-full items-center justify-center text-sm font-medium text-slate-500">
                      Preview unavailable for this image.
                    </div>
                  ) : (
                    <Image
                      src={form.image}
                      alt={form.name || 'Product preview'}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover"
                      onError={() => setPreviewImageErrored(true)}
                    />
                  )}
                </div>
              ) : null}

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                placeholder="Description"
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
              />
              <div className="grid grid-cols-3 gap-3">
                <input
                  name="grade"
                  value={form.grade}
                  onChange={handleChange}
                  placeholder="Grade"
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
                />
                <input
                  name="material"
                  value={form.material}
                  onChange={handleChange}
                  placeholder="Material"
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
                />
                <input
                  name="size"
                  value={form.size}
                  onChange={handleChange}
                  placeholder="Size"
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
                />
              </div>
              <input
                name="deliveryEstimate"
                value={form.deliveryEstimate}
                onChange={handleChange}
                placeholder="Delivery estimate"
                className={`rounded-xl border px-4 py-3 text-sm outline-none focus:border-slate-400 ${fieldErrors.deliveryEstimate ? 'border-rose-400' : 'border-slate-200'}`}
              />
              {fieldErrors.deliveryEstimate ? <p className="-mt-2 text-sm font-medium text-rose-600">{fieldErrors.deliveryEstimate}</p> : null}
              <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                <input
                  name="bestseller"
                  type="checkbox"
                  checked={form.bestseller}
                  onChange={handleChange}
                />
                Mark as Best Seller
              </label>
            </div>

            {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}
            {successMessage ? <p className="text-sm font-medium text-emerald-600">{successMessage}</p> : null}

            <button type="submit" disabled={saving} className="w-full rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
              {saving ? 'Saving...' : editingId ? 'Update product' : 'Add product'}
            </button>
          </form>

          <div className="surface-card p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Category summary</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span className="text-slate-600">Products in category</span>
                <span className="text-lg font-bold text-slate-950">{totalProducts}</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span className="text-slate-600">Low stock items</span>
                <span className="text-lg font-bold text-amber-700">{lowStockProducts}</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span className="text-slate-600">Out of stock items</span>
                <span className="text-lg font-bold text-rose-700">{outOfStockProducts}</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={Boolean(pendingDeleteProduct)}
        title={`Delete ${pendingDeleteProduct?.name || 'product'}?`}
        description="This product will be removed from the catalogue immediately."
        confirmLabel="Delete product"
        busy={saving}
        onCancel={() => setPendingDeleteProduct(null)}
        onConfirm={confirmProductDelete}
      />
    </div>
  );
}
