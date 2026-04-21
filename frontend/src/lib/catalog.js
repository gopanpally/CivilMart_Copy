const categoryImageMap = {
  cement: '/images/categories/cement.png',
  sand: '/images/categories/sand.png',
  'bricks-blocks': '/images/categories/Bricks.png',
  'concrete-aggregates': '/images/categories/Concrete.png',
  'paint-interior': '/images/categories/Paint.png',
  'false-ceiling': '/images/categories/False ceiling.png',
  electrical: '/images/categories/Electricals.png',
  plumbing: '/images/categories/plumbing.png',
  steel: '/images/categories/structural.png',
  'tiles-marbles': '/images/categories/finishing.png',
};

export const categories = [
  {
    slug: 'cement',
    name: 'Cement',
    icon: 'Package',
    image: '/images/categories/cement.png',
    description: 'Foundation and structural cement grades for residential and commercial work.',
    items: [
      { name: 'OPC Cement 43 Grade', price: 355, unit: 'per bag', rating: 4.4, bestseller: false, grade: '43 Grade', image: '/images/categories/Ultra_Tech_Cement.jpeg' },
      { name: 'OPC Cement 53 Grade', price: 385, unit: 'per bag', rating: 4.8, bestseller: true, grade: '53 Grade', image: '/images/categories/ACC_Cement.jpeg' },
      { name: 'PPC Cement', price: 348, unit: 'per bag', rating: 4.6, bestseller: true, grade: 'PPC', image: '/images/categories/Bharathi_Cement.jpeg' },
      { name: 'White Cement', price: 690, unit: 'per bag', rating: 4.5, bestseller: false, grade: 'White Cement', image: '/images/categories/Ambuja_Cement.jpeg' },
      { name: 'Rapid Hardening Cement', price: 460, unit: 'per bag', rating: 4.3, bestseller: false, grade: 'Rapid Hardening', image: '/images/categories/Nagarjuna_Cement.jpeg' },
    ],
  },
  {
    slug: 'sand',
    name: 'Sand',
    icon: 'Shovel',
    image: categoryImageMap.sand,
    description: 'Construction and finishing sands with truck and ton-based delivery options.',
    items: [
      { name: 'M-Sand', price: 1350, unit: 'per ton', rating: 4.6, bestseller: true, grade: 'Manufactured Sand' },
      { name: 'River Sand', price: 1620, unit: 'per ton', rating: 4.5, bestseller: true, grade: 'Natural River Sand' },
      { name: 'Plastering Sand', price: 1480, unit: 'per ton', rating: 4.4, bestseller: false, grade: 'Fine Finish' },
      { name: 'Concrete Sand', price: 1390, unit: 'per ton', rating: 4.3, bestseller: false, grade: 'Concrete Grade' },
      { name: 'Filling Sand', price: 990, unit: 'per ton', rating: 4.1, bestseller: false, grade: 'Filling Grade' },
    ],
  },
  {
    slug: 'bricks-blocks',
    name: 'Bricks & Blocks',
    icon: 'Blocks',
    image: categoryImageMap['bricks-blocks'],
    description: 'High strength walling products for load-bearing and partition requirements.',
    items: [
      { name: 'Red Clay Bricks', price: 8, unit: 'per piece', rating: 4.2, bestseller: false, grade: 'Kiln Fired' },
      { name: 'Fly Ash Bricks', price: 7, unit: 'per piece', rating: 4.5, bestseller: true, grade: 'Eco Friendly' },
      { name: 'AAC Blocks', price: 58, unit: 'per block', rating: 4.7, bestseller: true, grade: 'Lightweight AAC' },
      { name: 'Hollow Blocks', price: 46, unit: 'per block', rating: 4.4, bestseller: false, grade: 'Hollow Concrete' },
      { name: 'Solid Concrete Blocks', price: 52, unit: 'per block', rating: 4.3, bestseller: false, grade: 'Solid Concrete' },
    ],
  },
  {
    slug: 'concrete-aggregates',
    name: 'Concrete & Aggregates',
    icon: 'Truck',
    image: categoryImageMap['concrete-aggregates'],
    description: 'Plant-ready mix and aggregates sized for structural pours and slab work.',
    items: [
      { name: 'Ready Mix Concrete (RMC)', price: 5450, unit: 'per cubic meter', rating: 4.8, bestseller: true, grade: 'M25 Mix' },
      { name: 'Coarse Aggregates (20mm)', price: 980, unit: 'per ton', rating: 4.4, bestseller: false, grade: '20mm' },
      { name: 'Fine Aggregates', price: 920, unit: 'per ton', rating: 4.2, bestseller: false, grade: 'Fine Aggregate' },
      { name: 'Gravel', price: 880, unit: 'per ton', rating: 4.1, bestseller: false, grade: 'Gravel Mix' },
      { name: 'Concrete Mix Bags', price: 420, unit: 'per bag', rating: 4.5, bestseller: true, grade: 'Dry Concrete Mix' },
    ],
  },
  {
    slug: 'paint-interior',
    name: 'Paint & Interior',
    icon: 'PaintRoller',
    image: categoryImageMap['paint-interior'],
    description: 'Interior and exterior coatings, primers and finishing products for premium sites.',
    items: [
      { name: 'Interior Emulsion Paint', price: 2650, unit: 'per 20L bucket', rating: 4.7, bestseller: true, grade: 'Interior Emulsion' },
      { name: 'Exterior Weatherproof Paint', price: 3320, unit: 'per 20L bucket', rating: 4.8, bestseller: true, grade: 'Exterior Grade' },
      { name: 'Wall Putty', price: 690, unit: 'per 20kg bag', rating: 4.5, bestseller: false, grade: 'White Putty' },
      { name: 'Primer', price: 980, unit: 'per 10L can', rating: 4.3, bestseller: false, grade: 'Water Based Primer' },
      { name: 'Wood Polish', price: 760, unit: 'per litre', rating: 4.4, bestseller: false, grade: 'Wood Finish' },
    ],
  },
  {
    slug: 'false-ceiling',
    name: 'False Ceiling',
    icon: 'PanelTop',
    image: categoryImageMap['false-ceiling'],
    description: 'Ceiling systems for commercial offices, showrooms and residential interiors.',
    items: [
      { name: 'Gypsum Boards', price: 430, unit: 'per board', rating: 4.6, bestseller: true, grade: '12.5mm' },
      { name: 'POP Powder', price: 420, unit: 'per bag', rating: 4.2, bestseller: false, grade: 'POP Grade' },
      { name: 'Ceiling Grid Channels', price: 118, unit: 'per piece', rating: 4.1, bestseller: false, grade: 'GI Channel' },
      { name: 'PVC Ceiling Panels', price: 92, unit: 'per sqft', rating: 4.4, bestseller: false, grade: 'PVC Panel' },
      { name: 'Acoustic Ceiling Tiles', price: 128, unit: 'per sqft', rating: 4.5, bestseller: true, grade: 'Acoustic Tile' },
    ],
  },
  {
    slug: 'electrical',
    name: 'Electrical',
    icon: 'Zap',
    image: categoryImageMap.electrical,
    description: 'Safe and branded electrical supplies for homes, projects and commercial spaces.',
    items: [
      { name: 'Wires & Cables', price: 2150, unit: 'per coil', rating: 4.8, bestseller: true, grade: 'FRLS Copper' },
      { name: 'Switches & Sockets', price: 180, unit: 'per piece', rating: 4.5, bestseller: false, grade: 'Modular' },
      { name: 'MCB (Circuit Breakers)', price: 420, unit: 'per piece', rating: 4.6, bestseller: false, grade: '32A Double Pole' },
      { name: 'LED Lights', price: 295, unit: 'per piece', rating: 4.4, bestseller: true, grade: '18W LED' },
      { name: 'Distribution Boards', price: 1850, unit: 'per board', rating: 4.3, bestseller: false, grade: '6 Way DB' },
    ],
  },
  {
    slug: 'plumbing',
    name: 'Plumbing',
    icon: 'Droplets',
    image: categoryImageMap.plumbing,
    description: 'Pipes, fittings and fixtures for residential, industrial and commercial plumbing work.',
    items: [
      { name: 'PVC Pipes', price: 320, unit: 'per pipe', rating: 4.5, bestseller: true, grade: 'PVC' },
      { name: 'CPVC Pipes', price: 420, unit: 'per pipe', rating: 4.6, bestseller: true, grade: 'CPVC' },
      { name: 'Pipe Fittings', price: 58, unit: 'per piece', rating: 4.2, bestseller: false, grade: 'Standard Fittings' },
      { name: 'Water Tanks', price: 8200, unit: 'per tank', rating: 4.7, bestseller: false, grade: '1000L' },
      { name: 'Bathroom Fittings', price: 2450, unit: 'per set', rating: 4.4, bestseller: true, grade: 'Premium Chrome' },
    ],
  },
  {
    slug: 'steel',
    name: 'Steel',
    icon: 'Factory',
    image: categoryImageMap.steel,
    description: 'Reinforcement and structural steel for slabs, columns, beams and fabrication.',
    items: [
      { name: 'TMT Bars Fe 500', price: 63, unit: 'per kg', rating: 4.8, bestseller: true, grade: 'Fe 500' },
      { name: 'TMT Bars Fe 550', price: 68, unit: 'per kg', rating: 4.7, bestseller: true, grade: 'Fe 550' },
      { name: 'Structural Steel Angles', price: 74, unit: 'per kg', rating: 4.4, bestseller: false, grade: 'IS 2062' },
      { name: 'Steel Wire Mesh', price: 92, unit: 'per sqm', rating: 4.3, bestseller: false, grade: 'Welded Mesh' },
      { name: 'Binding Wire', price: 84, unit: 'per kg', rating: 4.2, bestseller: false, grade: '18 Gauge' },
    ],
  },
  {
    slug: 'tiles-marbles',
    name: 'Tiles & Marbles',
    icon: 'LayoutGrid',
    image: categoryImageMap['tiles-marbles'],
    description: 'Flooring and wall finishes with project-ready tile and marble options.',
    items: [
      { name: 'Vitrified Floor Tiles', price: 72, unit: 'per sqft', rating: 4.6, bestseller: true, grade: '600x600 mm' },
      { name: 'Ceramic Wall Tiles', price: 58, unit: 'per sqft', rating: 4.4, bestseller: false, grade: '300x600 mm' },
      { name: 'Granite Slabs', price: 185, unit: 'per sqft', rating: 4.5, bestseller: true, grade: '18 mm' },
      { name: 'Italian Marble', price: 320, unit: 'per sqft', rating: 4.7, bestseller: false, grade: 'Premium' },
      { name: 'Tile Adhesive Bags', price: 540, unit: 'per bag', rating: 4.3, bestseller: false, grade: '20 kg' },
    ],
  },
];

function slugify(value) {
  return value.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const products = categories.flatMap((category) =>
  category.items.map((item, index) => ({
    id: `${category.slug}-${slugify(item.name)}`,
    name: item.name,
    category: category.slug,
    categoryName: category.name,
    image: item.image ?? categoryImageMap[category.slug],
    price: item.price,
    unit: item.unit,
    rating: item.rating,
    bestseller: item.bestseller,
    description: `${item.name} from CivilMart is sourced for contractors and builders who need reliable stock, bulk pricing, and GST-ready invoicing.`,
    specifications: {
      size: category.slug === 'cement' ? '50 kg standard pack' : category.slug === 'false-ceiling' ? 'Project standard size' : 'Standard construction size',
      grade: item.grade,
      material: category.name,
    },
    deliveryEstimate: index % 2 === 0 ? 'Delivery in 2-3 days' : 'Delivery in 3-5 days',
    gstSupport: true,
    orderModes: ['Unit', 'Ton / Truck'],
    bulkPricing: [
      { min: 1, label: 'Retail', price: item.price },
      { min: 10, label: 'Contractor', price: Math.max(1, Math.round(item.price * 0.95)) },
      { min: 50, label: 'Bulk Project', price: Math.max(1, Math.round(item.price * 0.9)) },
    ],
  })),
);

export const productMap = Object.fromEntries(products.map((product) => [product.id, product]));

export const featuredProducts = products.slice(0, 8);
export const bestSellerProducts = products.filter((product) => product.bestseller).slice(0, 8);

export function getCategory(slug) {
  return categories.find((category) => category.slug === slug);
}
