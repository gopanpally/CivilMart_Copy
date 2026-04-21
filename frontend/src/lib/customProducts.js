const UPDATE_EVENT = 'civilmart-products-updated';

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function defaultBulkPricing(price) {
  return [
    { min: 1, label: 'Retail', price },
    { min: 10, label: 'Contractor', price: Math.max(1, Math.round(price * 0.95)) },
    { min: 50, label: 'Bulk Project', price: Math.max(1, Math.round(price * 0.9)) },
  ];
}

export function getCustomProductsEventName() {
  return UPDATE_EVENT;
}

export function emitCustomProductsUpdated() {
  if (typeof window === 'undefined') {
    return;
  }
  window.dispatchEvent(new Event(UPDATE_EVENT));
}

export function buildCustomProductId(name, category, fallback = '') {
  const base = slugify(name) || 'custom-item';
  const scope = slugify(category) || 'general';
  const suffix = fallback || Date.now().toString(36);
  return `custom-${scope}-${base}-${suffix}`;
}

export function createCustomProduct(input) {
  const price = Number(input.price);
  const quantity = Math.max(0, Number(input.quantity) || 0);
  const categorySlug = input.category;
  const categoryMeta = {
    name: input.categoryName || 'General',
    image: input.categoryImage || '/images/categories/building.png',
  };
  const image = input.image?.trim() || categoryMeta.image;
  const rating = Number(input.rating) || 4.5;
  const id = input.id || buildCustomProductId(input.name, categorySlug);

  return {
    id,
    name: input.name.trim(),
    category: categorySlug,
    categoryName: categoryMeta.name,
    image,
    price,
    unit: input.unit?.trim() || 'per unit',
    rating,
    bestseller: Boolean(input.bestseller),
    description: input.description?.trim() || `${input.name.trim()} added from CivilMart Admin.`,
    quantity,
    specifications: {
      quantity,
      size: input.size?.trim() || 'Standard size',
      grade: input.grade?.trim() || 'Standard grade',
      material: input.material?.trim() || categoryMeta.name,
    },
    deliveryEstimate: input.deliveryEstimate?.trim() || 'Delivery in 2-5 days',
    gstSupport: true,
    orderModes: ['Unit', 'Ton / Truck'],
    bulkPricing: defaultBulkPricing(price),
    salesCount: Number(input.salesCount) || 0,
    source: 'admin',
  };
}

export function normalizeCustomProduct(item) {
  if (!item || typeof item !== 'object' || !item.name || !item.category) {
    return null;
  }
  const categoryMeta = {
    name: item.categoryName || 'General',
    image: item.image || '/images/categories/building.png',
  };
  const price = Number(item.price);
  if (!Number.isFinite(price) || price <= 0) {
    return null;
  }

  return {
    ...item,
    id: item.id || buildCustomProductId(item.name, item.category),
    categoryName: item.categoryName || categoryMeta.name,
    image: item.image || categoryMeta.image,
    quantity: Math.max(0, Number(item.quantity ?? item.specifications?.quantity) || 0),
    unit: item.unit || 'per unit',
    rating: Number(item.rating) || 4.5,
    bestseller: Boolean(item.bestseller),
    description: item.description || `${item.name} added from CivilMart Admin.`,
    specifications: {
      quantity: Math.max(0, Number(item.specifications?.quantity ?? item.quantity) || 0),
      size: item.specifications?.size || 'Standard size',
      grade: item.specifications?.grade || 'Standard grade',
      material: item.specifications?.material || categoryMeta.name,
    },
    deliveryEstimate: item.deliveryEstimate || 'Delivery in 2-5 days',
    gstSupport: true,
    orderModes: ['Unit', 'Ton / Truck'],
    bulkPricing: Array.isArray(item.bulkPricing) && item.bulkPricing.length > 0 ? item.bulkPricing : defaultBulkPricing(price),
    salesCount: Number(item.salesCount) || 0,
    source: 'admin',
  };
}

export function fromSupabaseRow(row) {
  return normalizeCustomProduct({
    id: row.id,
    name: row.name,
    category: row.category,
    categoryName: row.category_name,
    image: row.image,
    price: Number(row.price),
    unit: row.unit,
    rating: Number(row.rating),
    bestseller: row.bestseller,
    description: row.description,
    quantity: Number(row.quantity ?? row.specifications?.quantity),
    specifications: row.specifications,
    deliveryEstimate: row.delivery_estimate,
    bulkPricing: row.bulk_pricing,
    salesCount: row.sales_count,
    source: 'admin',
  });
}

export function toSupabaseRow(product) {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    category_name: product.categoryName,
    image: product.image,
    price: product.price,
    unit: product.unit,
    rating: product.rating,
    bestseller: product.bestseller,
    description: product.description,
    specifications: {
      ...product.specifications,
      quantity: Math.max(0, Number(product.quantity ?? product.specifications?.quantity) || 0),
    },
    delivery_estimate: product.deliveryEstimate,
    bulk_pricing: product.bulkPricing,
    sales_count: Number(product.salesCount) || 0,
  };
}
