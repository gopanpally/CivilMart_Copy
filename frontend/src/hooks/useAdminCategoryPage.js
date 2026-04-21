'use client';

import { useEffect, useMemo, useState } from 'react';
import { hasAdminFormErrors, validateCategoryForm } from '@/lib/adminValidation';
import { deleteSupabaseCategoryWithProducts } from '@/lib/supabaseAdmin';
import {
  fetchSupabaseCategories,
  insertSupabaseCategory,
  updateSupabaseCategory,
} from '@/lib/supabaseCategories';
import { fetchSupabaseProducts } from '@/lib/supabaseProducts';

const initialCategoryForm = {
  name: '',
  slug: '',
  icon: 'Package',
  image: '/images/categories/building.png',
  description: '',
};

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function buildProductCountByCategory(products) {
  return products.reduce((counts, product) => {
    const categorySlug = product.category;
    if (!categorySlug) {
      return counts;
    }

    const quantity = Math.max(0, Number(product.quantity ?? product.specifications?.quantity) || 0);
    const current = counts[categorySlug] || { total: 0, lowStock: 0, outOfStock: 0 };
    current.total += 1;

    if (quantity === 0) {
      current.outOfStock += 1;
    } else if (quantity <= 10) {
      current.lowStock += 1;
    }

    counts[categorySlug] = current;
    return counts;
  }, {});
}

function buildAdminMetrics(categories, productCountByCategory) {
  const totals = Object.values(productCountByCategory).reduce(
    (accumulator, item) => ({
      totalProducts: accumulator.totalProducts + item.total,
      lowStock: accumulator.lowStock + item.lowStock,
      outOfStock: accumulator.outOfStock + item.outOfStock,
    }),
    { totalProducts: 0, lowStock: 0, outOfStock: 0 },
  );

  return {
    totalCategories: categories.length,
    ...totals,
  };
}

export function useAdminCategoryPage(accessState, accessError) {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [categoryForm, setCategoryForm] = useState(initialCategoryForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [editingCategorySlug, setEditingCategorySlug] = useState(null);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [categorySaving, setCategorySaving] = useState(false);
  const [pendingDeleteCategory, setPendingDeleteCategory] = useState(null);

  useEffect(() => {
    if (accessError) {
      setError(accessError);
    }
  }, [accessError]);

  useEffect(() => {
    let mounted = true;
    const loadStart = Date.now();

    async function loadCategories() {
      if (accessState !== 'allowed') {
        return;
      }

      try {
        const [categoryRows, productRows] = await Promise.all([
          fetchSupabaseCategories(),
          fetchSupabaseProducts(),
        ]);

        if (mounted) {
          setCategories(categoryRows);
          setProducts(productRows);
        }
      } catch (err) {
        if (mounted) {
          setError(err.message || 'Failed to load categories.');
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

    loadCategories();
    return () => {
      mounted = false;
    };
  }, [accessState]);

  const sortedCategories = useMemo(
    () => [...categories].sort((left, right) => (left.sort_order ?? 0) - (right.sort_order ?? 0)),
    [categories],
  );
  const productCountByCategory = useMemo(() => buildProductCountByCategory(products), [products]);
  const adminMetrics = useMemo(
    () => buildAdminMetrics(categories, productCountByCategory),
    [categories, productCountByCategory],
  );

  function resetCategoryForm() {
    setCategoryForm(initialCategoryForm);
    setEditingCategorySlug(null);
    setFieldErrors({});
  }

  function handleCategoryChange(event) {
    const { name, value } = event.target;

    if (successMessage) {
      setSuccessMessage('');
    }

    if (fieldErrors[name]) {
      setFieldErrors((current) => ({ ...current, [name]: '' }));
    }

    setCategoryForm((current) => {
      const next = { ...current, [name]: value };
      if (name === 'name') {
        next.slug = slugify(value);
      }
      return next;
    });
  }

  async function handleCategorySubmit(event) {
    event.preventDefault();
    setError('');
    setSuccessMessage('');

    const normalizedForm = {
      ...categoryForm,
      slug: slugify(categoryForm.slug || categoryForm.name),
    };
    const validationErrors = validateCategoryForm(normalizedForm, categories, editingCategorySlug);

    if (hasAdminFormErrors(validationErrors)) {
      setFieldErrors(validationErrors);
      setError('Please correct the highlighted category details.');
      return;
    }

    setFieldErrors({});

    const name = normalizedForm.name.trim();
    const slug = normalizedForm.slug;

    setCategorySaving(true);
    try {
      if (editingCategorySlug) {
        const currentCategory = categories.find((category) => category.slug === editingCategorySlug);
        const row = await updateSupabaseCategory(editingCategorySlug, {
          slug,
          name,
          icon: categoryForm.icon,
          image: categoryForm.image.trim() || '/images/categories/building.png',
          description: categoryForm.description.trim() || `${name} materials available on CivilMart.`,
          sort_order: currentCategory?.sort_order ?? 0,
        });

        setCategories((current) =>
          current.map((category) => (category.slug === editingCategorySlug ? row : category)),
        );
        setSuccessMessage('Category has been updated successfully.');
      } else {
        const row = await insertSupabaseCategory({
          slug,
          name,
          icon: categoryForm.icon,
          image: categoryForm.image.trim() || '/images/categories/building.png',
          description: categoryForm.description.trim() || `${name} materials available on CivilMart.`,
          sort_order: categories.length,
        });

        setCategories((current) => [...current, row]);
        setSuccessMessage('Category has been created successfully.');
      }

      resetCategoryForm();
    } catch (err) {
      setError(err.message || 'Unable to save category.');
    } finally {
      setCategorySaving(false);
    }
  }

  function handleCategoryEdit(category) {
    setCategoryForm({
      name: category.name || '',
      slug: category.slug || '',
      icon: category.icon || 'Package',
      image: category.image || '/images/categories/building.png',
      description: category.description || '',
    });
    setEditingCategorySlug(category.slug);
    setFieldErrors({});
    setError('');
    setSuccessMessage('');
  }

  async function confirmCategoryDelete() {
    if (!pendingDeleteCategory) {
      return;
    }

    setError('');
    setSuccessMessage('');
    setCategorySaving(true);

    try {
      await deleteSupabaseCategoryWithProducts(pendingDeleteCategory.slug);
      setCategories((current) => current.filter((item) => item.slug !== pendingDeleteCategory.slug));
      setProducts((current) => current.filter((item) => item.category !== pendingDeleteCategory.slug));

      if (editingCategorySlug === pendingDeleteCategory.slug) {
        resetCategoryForm();
      }

      setSuccessMessage('Category has been deleted successfully.');
    } catch (err) {
      setError(err.message || 'Unable to delete category.');
    } finally {
      setPendingDeleteCategory(null);
      setCategorySaving(false);
    }
  }

  return {
    sortedCategories,
    productCountByCategory,
    adminMetrics,
    categoryForm,
    fieldErrors,
    editingCategorySlug,
    error,
    successMessage,
    loading,
    categorySaving,
    pendingDeleteCategory,
    setPendingDeleteCategory,
    handleCategoryChange,
    handleCategorySubmit,
    handleCategoryEdit,
    confirmCategoryDelete,
    resetCategoryForm,
  };
}
