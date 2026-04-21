function isValidImagePath(value) {
  const trimmed = String(value || '').trim();
  return !trimmed || /^https?:\/\//.test(trimmed) || trimmed.startsWith('/');
}

export function validateCategoryForm(form, categories, editingCategorySlug) {
  const errors = {};
  const name = String(form.name || '').trim();
  const slug = String(form.slug || '').trim();
  const image = String(form.image || '').trim();
  const description = String(form.description || '').trim();

  if (!name) {
    errors.name = 'Category name is required.';
  }

  if (!slug) {
    errors.slug = 'Category slug is required.';
  } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    errors.slug = 'Slug can only contain lowercase letters, numbers, and hyphens.';
  }

  if (
    slug &&
    categories.some((category) => category.slug === slug && category.slug !== editingCategorySlug)
  ) {
    errors.slug = 'A category with this slug already exists.';
  }

  if (!image) {
    errors.image = 'Category image is required.';
  } else if (!isValidImagePath(image)) {
    errors.image = 'Use a full URL or a local /images/... path.';
  }

  if (!description) {
    errors.description = 'Category description is required.';
  }

  return errors;
}

export function validateProductForm(form, catalogProducts, editingId) {
  const errors = {};
  const name = String(form.name || '').trim();
  const price = Number(form.price);
  const quantity = Number(form.quantity);
  const image = String(form.image || '').trim();
  const deliveryEstimate = String(form.deliveryEstimate || '').trim();
  const rating = Number(form.rating);

  if (!name) {
    errors.name = 'Product name is required.';
  } else if (
    catalogProducts.some(
      (product) => product.id !== editingId && String(product.name || '').trim().toLowerCase() === name.toLowerCase(),
    )
  ) {
    errors.name = 'A product with this name already exists in this category.';
  }

  if (!Number.isFinite(price) || price <= 0) {
    errors.price = 'Enter a valid price greater than zero.';
  }

  if (!Number.isFinite(quantity) || quantity < 0) {
    errors.quantity = 'Quantity must be zero or more.';
  }

  if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
    errors.rating = 'Rating must be between 0 and 5.';
  }

  if (!image) {
    errors.image = 'Product image is required.';
  } else if (!isValidImagePath(image)) {
    errors.image = 'Use a full URL or a local /images/... path.';
  }

  if (!deliveryEstimate) {
    errors.deliveryEstimate = 'Delivery estimate is required.';
  }

  return errors;
}

export function hasAdminFormErrors(errors) {
  return Object.values(errors).some(Boolean);
}
