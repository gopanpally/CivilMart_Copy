const LOCAL_PRODUCT_IMAGES = {
  cement: '/images/catalog/cement.jpg',
  brick: '/images/catalog/bricks.jpg',
  aggregate: '/images/catalog/steel.jpg',
  steel: '/images/catalog/steel.jpg',
  wood: '/images/catalog/doors.jpg',
  paint: '/images/catalog/paint.jpg',
  tiles: '/images/products/tiles.png',
  electrical: '/images/catalog/electrical.jpg',
  plumbing: '/images/products/pipe.png',
  sanitary: '/images/catalog/sanitary.jpg',
  hardware: '/images/catalog/tools.jpg',
  door: '/images/catalog/doors.jpg',
  waterproofing: '/images/catalog/waterproofing.jpg',
  safety: '/images/catalog/safety.jpg',
  default: '/images/hero_banner.png',
};

function productKey(product = {}) {
  const text = `${product.name || ''} ${product.subcategory || ''} ${product.category || ''}`.toLowerCase();
  if (/(cement|concrete)/.test(text)) return 'cement';
  if (/(brick|block)/.test(text)) return 'brick';
  if (/(sand|aggregate|gravel|stone|precast|roof|steel|tmt|iron|wire)/.test(text)) return 'steel';
  if (/(wood|plywood|timber|mdf)/.test(text)) return 'wood';
  if (/(paint|primer|putty)/.test(text)) return 'paint';
  if (/(tile|floor|granite|marble|gypsum)/.test(text)) return 'tiles';
  if (/(switch|socket|light|led|mcb|plug|db box|conduit|electrical)/.test(text)) return 'electrical';
  if (/(pipe|valve|tank|plumbing|upvc|cpvc|fitting)/.test(text)) return 'plumbing';
  if (/(toilet|basin|shower|sanitary)/.test(text)) return 'sanitary';
  if (/(hammer|drill|bolt|hinge|lock|adhesive|tape|tool|hardware)/.test(text)) return 'hardware';
  if (/(door|window|glass|grille)/.test(text)) return 'door';
  if (/(waterproof|insulation|membrane|sealant)/.test(text)) return 'waterproofing';
  if (/(helmet|respirator|glove|boot|jacket|scaffold|goggle|safety|first aid)/.test(text)) return 'safety';
  return 'default';
}

export const PRODUCT_IMAGES = LOCAL_PRODUCT_IMAGES;

export function getProductImage(product) {
  const key = productKey(product);
  return LOCAL_PRODUCT_IMAGES[key] || LOCAL_PRODUCT_IMAGES.default;
}

export function getProductGallery(product) {
  const primary = getProductImage(product);
  return [primary, primary];
}

export const CATEGORY_IMAGES = {
  'basic-building-materials': '/images/catalog/cement.jpg',
  'structural-materials': '/images/catalog/steel.jpg',
  'finishing-materials': '/images/catalog/paint.jpg',
  'electrical-materials': '/images/catalog/electrical.jpg',
  'plumbing-materials': '/images/catalog/sanitary.jpg',
  'hardware-fasteners': '/images/catalog/tools.jpg',
  'doors-windows': '/images/catalog/doors.jpg',
  'waterproofing-insulation': '/images/catalog/waterproofing.jpg',
  'safety-site-equipment': '/images/catalog/safety.jpg',
};

export const CATEGORY_HEROES = CATEGORY_IMAGES;
