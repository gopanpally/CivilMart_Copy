const mongoose = require('mongoose');
const Category = require('../models/Category');
const Product = require('../models/Product');
const User = require('../models/User');
require('dotenv').config();

const categories = [
    {
        name: 'Basic Building Materials', slug: 'basic-building-materials', icon: '🧱', sortOrder: 1,
        description: 'Foundational materials for any construction project',
        subcategories: [
            { name: 'Cement', slug: 'cement', icon: '🏗️' },
            { name: 'Bricks', slug: 'bricks', icon: '🧱' },
            { name: 'Sand', slug: 'sand', icon: '🏖️' },
            { name: 'Aggregates', slug: 'aggregates', icon: '⛏️' },
            { name: 'Ready-Mix', slug: 'ready-mix', icon: '🔄' },
        ],
    },
    {
        name: 'Structural Materials', slug: 'structural-materials', icon: '⚙️', sortOrder: 2,
        description: 'Steel, timber, roofing and reinforcement materials',
        subcategories: [
            { name: 'Steel & Iron', slug: 'steel-iron', icon: '⚙️' },
            { name: 'Wood & Timber', slug: 'wood-timber', icon: '🪵' },
            { name: 'Roofing', slug: 'roofing', icon: '🏠' },
            { name: 'Reinforcement', slug: 'reinforcement', icon: '🔩' },
        ],
    },
    {
        name: 'Finishing Materials', slug: 'finishing-materials', icon: '🎨', sortOrder: 3,
        description: 'Paints, tiles, stones and wall finishes',
        subcategories: [
            { name: 'Paints', slug: 'paints', icon: '🎨' },
            { name: 'Tiles & Flooring', slug: 'tiles-flooring', icon: '🔲' },
            { name: 'Stones', slug: 'stones', icon: '🪨' },
            { name: 'Wall Finishes', slug: 'wall-finishes', icon: '🖌️' },
        ],
    },
    {
        name: 'Electrical Materials', slug: 'electrical-materials', icon: '⚡', sortOrder: 4,
        description: 'Wiring, switches, lighting and electrical accessories',
        subcategories: [
            { name: 'Wiring', slug: 'wiring', icon: '🔌' },
            { name: 'Switches & Sockets', slug: 'switches-sockets', icon: '💡' },
            { name: 'Lighting', slug: 'lighting', icon: '💡' },
            { name: 'Electrical Accessories', slug: 'electrical-accessories', icon: '⚡' },
        ],
    },
    {
        name: 'Plumbing Materials', slug: 'plumbing-materials', icon: '💧', sortOrder: 5,
        description: 'Pipes, fittings, sanitary ware and water tanks',
        subcategories: [
            { name: 'Pipes', slug: 'pipes', icon: '🔧' },
            { name: 'Fittings', slug: 'fittings', icon: '🔩' },
            { name: 'Sanitary Ware', slug: 'sanitary-ware', icon: '🚿' },
            { name: 'Water Tanks', slug: 'water-tanks', icon: '💧' },
        ],
    },
    {
        name: 'Hardware & Fasteners', slug: 'hardware-fasteners', icon: '🔧', sortOrder: 6,
        description: 'Fasteners, door hardware, tools and adhesives',
        subcategories: [
            { name: 'Fasteners', slug: 'fasteners', icon: '🔩' },
            { name: 'Door Hardware', slug: 'door-hardware', icon: '🚪' },
            { name: 'Tools', slug: 'tools', icon: '🔧' },
            { name: 'Adhesives', slug: 'adhesives', icon: '🧲' },
        ],
    },
    {
        name: 'Doors & Windows', slug: 'doors-windows', icon: '🚪', sortOrder: 7,
        description: 'Doors, windows, glass and frames',
        subcategories: [
            { name: 'Doors', slug: 'doors', icon: '🚪' },
            { name: 'Windows', slug: 'windows', icon: '🪟' },
            { name: 'Glass', slug: 'glass', icon: '🔮' },
            { name: 'Frames & Grills', slug: 'frames-grills', icon: '🪟' },
        ],
    },
    {
        name: 'Waterproofing & Insulation', slug: 'waterproofing-insulation', icon: '🛡️', sortOrder: 8,
        description: 'Waterproofing membranes, thermal insulation and moisture barriers',
        subcategories: [
            { name: 'Waterproofing', slug: 'waterproofing', icon: '🛡️' },
            { name: 'Thermal Insulation', slug: 'thermal-insulation', icon: '🌡️' },
            { name: 'Moisture Barriers', slug: 'moisture-barriers', icon: '💧' },
        ],
    },
    {
        name: 'Safety & Site Equipment', slug: 'safety-site-equipment', icon: '⛑️', sortOrder: 9,
        description: 'Safety gear, site equipment and signage',
        subcategories: [
            { name: 'Safety Gear', slug: 'safety-gear', icon: '⛑️' },
            { name: 'Site Equipment', slug: 'site-equipment', icon: '🏗️' },
            { name: 'Signage', slug: 'signage', icon: '⚠️' },
        ],
    },
];

const products = [
    // CEMENT
    { name: 'UltraTech OPC 53 Grade Cement', slug: 'ultratech-opc-53-cement', category: 'basic-building-materials', subcategory: 'cement', brand: 'UltraTech', images: ["https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"], price: 380, originalPrice: 420, unit: 'bag (50kg)', stock: 500, isFeatured: true, gstPercent: 28, deliveryDays: 2, specifications: [{ key: 'Grade', value: 'OPC 53' }, { key: 'Weight', value: '50 kg' }, { key: 'Setting Time', value: '30-60 mins' }], bulkPricing: [{ minQty: 10, maxQty: 49, images: ["https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"], price: 365, label: '10-49 bags' }, { minQty: 50, maxQty: 199, price: 350, label: '50-199 bags' }, { minQty: 200, maxQty: 9999, price: 330, label: '200+ bags' }], tags: ['cement', 'opc', 'ultratech', '53 grade'], ratings: 4.7, numReviews: 234 },
    { name: 'ACC PPC Cement', slug: 'acc-ppc-cement', category: 'basic-building-materials', subcategory: 'cement', brand: 'ACC', price: 360, originalPrice: 400, unit: 'bag (50kg)', stock: 400, gstPercent: 28, deliveryDays: 2, specifications: [{ key: 'Grade', value: 'PPC' }, { key: 'Weight', value: '50 kg' }], bulkPricing: [{ minQty: 10, maxQty: 49, images: ["https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"], price: 345, label: '10-49 bags' }, { minQty: 50, maxQty: 9999, price: 330, label: '50+ bags' }], tags: ['cement', 'ppc', 'acc'], ratings: 4.5, numReviews: 178 },
    { name: 'Ambuja White Cement 5kg', slug: 'ambuja-white-cement-5kg', category: 'basic-building-materials', subcategory: 'cement', brand: 'Ambuja', price: 175, originalPrice: 195, unit: 'bag (5kg)', stock: 200, tags: ['white cement', 'ambuja'], ratings: 4.3, numReviews: 89 },

    // BRICKS
    { name: 'Red Clay Bricks (1000 pcs)', slug: 'red-clay-bricks-1000', category: 'basic-building-materials', subcategory: 'bricks', brand: 'Generic', images: ["https://images.unsplash.com/photo-1588619623871-ad41fcddef45?w=800&q=80","https://images.unsplash.com/photo-1515549045558-857c5bf0f209?w=800&q=80"], price: 6500, originalPrice: 7200, unit: '1000 pcs', stock: 50, isFeatured: true, gstPercent: 5, specifications: [{ key: 'Size', value: '230x115x75 mm' }, { key: 'Type', value: 'First Class' }], bulkPricing: [{ minQty: 5, maxQty: 19, images: ["https://images.unsplash.com/photo-1588619623871-ad41fcddef45?w=800&q=80","https://images.unsplash.com/photo-1515549045558-857c5bf0f209?w=800&q=80"], price: 6200, label: '5000-19999 pcs' }, { minQty: 20, maxQty: 9999, price: 5800, label: '20000+ pcs' }], tags: ['bricks', 'clay bricks', 'red bricks'], ratings: 4.4, numReviews: 112 },
    { name: 'AAC Blocks 600x200x150mm', slug: 'aac-blocks-600x200x150', category: 'basic-building-materials', subcategory: 'bricks', brand: 'Generic', price: 42, unit: 'piece', stock: 2000, specifications: [{ key: 'Size', value: '600x200x150 mm' }, { key: 'Density', value: '550-650 kg/m³' }], bulkPricing: [{ minQty: 100, maxQty: 499, images: ["https://images.unsplash.com/photo-1543880858-a5b67aeb65c6?w=800&q=80"], price: 39, label: '100-499 pcs' }, { minQty: 500, maxQty: 9999, price: 36, label: '500+ pcs' }], tags: ['aac blocks', 'autoclaved aerated concrete', 'lightweight brick'], ratings: 4.6, numReviews: 67 },

    // SAND
    { name: 'River Sand (1 Brass = 100 cft)', slug: 'river-sand-1-brass', category: 'basic-building-materials', subcategory: 'sand', brand: 'Generic', price: 4500, unit: 'brass', stock: 100, gstPercent: 5, specifications: [{ key: 'Type', value: 'River Sand' }, { key: 'Grading', value: 'Zone II' }], bulkPricing: [{ minQty: 5, maxQty: 19, images: ["https://images.unsplash.com/photo-1543880858-a5b67aeb65c6?w=800&q=80"], price: 4200, label: '5-19 brass' }, { minQty: 20, maxQty: 9999, price: 3900, label: '20+ brass' }], tags: ['sand', 'river sand', 'construction sand'], ratings: 4.2, numReviews: 55 },
    { name: 'M-Sand (Manufactured Sand) 1 Ton', slug: 'm-sand-1-ton', category: 'basic-building-materials', subcategory: 'sand', brand: 'Generic', price: 1200, unit: 'ton', stock: 200, tags: ['m-sand', 'manufactured sand', 'plaster sand'], ratings: 4.4, numReviews: 98 },

    // STEEL
    { name: 'JSW TMT Bar Fe500D 12mm (1 Ton)', slug: 'jsw-tmt-bar-12mm-ton', category: 'structural-materials', subcategory: 'steel-iron', brand: 'JSW Steel', images: ["https://images.unsplash.com/photo-1504913659239-6abc4ea7e901?w=800&q=80"], price: 58000, originalPrice: 62000, unit: 'ton', stock: 30, isFeatured: true, gstPercent: 18, specifications: [{ key: 'Diameter', value: '12 mm' }, { key: 'Grade', value: 'Fe500D' }, { key: 'Length', value: '12 meters' }], bulkPricing: [{ minQty: 5, maxQty: 9, images: ["https://images.unsplash.com/photo-1504913659239-6abc4ea7e901?w=800&q=80"], price: 56000, label: '5-9 tons' }, { minQty: 10, maxQty: 9999, price: 54000, label: '10+ tons' }], tags: ['tmt bar', 'steel', 'jsw', 'reinforcement', '12mm'], ratings: 4.8, numReviews: 156 },
    { name: 'TATA TMT Bar Fe500 8mm (1 Ton)', slug: 'tata-tmt-bar-8mm-ton', category: 'structural-materials', subcategory: 'steel-iron', brand: 'TATA Steel', price: 57500, unit: 'ton', stock: 25, specifications: [{ key: 'Diameter', value: '8 mm' }, { key: 'Grade', value: 'Fe500' }], bulkPricing: [{ minQty: 5, maxQty: 9999, images: ["https://images.unsplash.com/photo-1504913659239-6abc4ea7e901?w=800&q=80"], price: 55000, label: '5+ tons' }], tags: ['tmt bar', 'tata steel', '8mm'], ratings: 4.9, numReviews: 203 },
    { name: 'Binding Wire 1kg', slug: 'binding-wire-1kg', category: 'structural-materials', subcategory: 'steel-iron', brand: 'Generic', price: 85, unit: 'kg', stock: 1000, bulkPricing: [{ minQty: 50, maxQty: 9999, price: 75, label: '50+ kg' }], tags: ['binding wire', 'iron wire', 'construction wire'], ratings: 4.1, numReviews: 34 },

    // WOOD & TIMBER
    { name: 'Commercial Plywood 18mm (8x4 ft)', slug: 'plywood-18mm-8x4', category: 'structural-materials', subcategory: 'wood-timber', brand: 'Generic', images: ["https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80"], price: 1450, originalPrice: 1700, unit: 'sheet', stock: 200, isFeatured: true, specifications: [{ key: 'Thickness', value: '18 mm' }, { key: 'Size', value: '8x4 ft' }, { key: 'Layers', value: '13 ply' }], bulkPricing: [{ minQty: 20, maxQty: 99, images: ["https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=80"], price: 1350, label: '20-99 sheets' }, { minQty: 100, maxQty: 9999, price: 1250, label: '100+ sheets' }], tags: ['plywood', 'marine plywood', 'shuttering'], ratings: 4.3, numReviews: 78 },
    { name: 'MDF Board 12mm (8x4 ft)', slug: 'mdf-board-12mm', category: 'structural-materials', subcategory: 'wood-timber', brand: 'Generic', price: 980, unit: 'sheet', stock: 150, tags: ['mdf', 'board', 'furniture board'], ratings: 4.2, numReviews: 45 },

    // ROOFING
    { name: 'Colour Coated Roofing Sheets (per sqm)', slug: 'colour-coated-roofing-sheets', category: 'structural-materials', subcategory: 'roofing', brand: 'Generic', images: ["https://images.unsplash.com/photo-1632168953195-2dfb9f6baca9?w=800&q=80"], price: 380, unit: 'sqm', stock: 500, specifications: [{ key: 'Thickness', value: '0.5 mm' }, { key: 'Profile', value: 'Corrugated' }], tags: ['roofing sheets', 'metal sheets', 'tin sheets'], ratings: 4.5, numReviews: 67 },

    // PAINTS
    { name: 'Asian Paints Tractor Emulsion Interior 20L', slug: 'asian-paints-tractor-emulsion-20l', category: 'finishing-materials', subcategory: 'paints', brand: 'Asian Paints', images: ["https://images.unsplash.com/photo-1562184552-997c461abbe6?w=800&q=80"], price: 3200, originalPrice: 3600, unit: 'can (20L)', stock: 150, isFeatured: true, specifications: [{ key: 'Coverage', value: '160-180 sqft/litre' }, { key: 'Finish', value: 'Matt' }, { key: 'Drying Time', value: '2 hours' }], bulkPricing: [{ minQty: 10, maxQty: 49, images: ["https://images.unsplash.com/photo-1562184552-997c461abbe6?w=800&q=80"], price: 3000, label: '10-49 cans' }, { minQty: 50, maxQty: 9999, price: 2800, label: '50+ cans' }], tags: ['interior paint', 'emulsion', 'asian paints', 'tractor'], ratings: 4.7, numReviews: 312 },
    { name: 'Berger WeatherCoat Exterior Paint 20L', slug: 'berger-weathercoat-20l', category: 'finishing-materials', subcategory: 'paints', brand: 'Berger', price: 4800, originalPrice: 5200, unit: 'can (20L)', stock: 100, specifications: [{ key: 'Coverage', value: '120-140 sqft/litre' }, { key: 'Finish', value: 'Silky Matt' }], tags: ['exterior paint', 'weathercoat', 'berger'], ratings: 4.6, numReviews: 189 },
    { name: 'Nerolac Primer (White) 4L', slug: 'nerolac-primer-4l', category: 'finishing-materials', subcategory: 'paints', brand: 'Nerolac', images: ["https://images.unsplash.com/photo-1562184552-997c461abbe6?w=800&q=80"], price: 620, unit: 'can (4L)', stock: 300, tags: ['primer', 'wall primer', 'nerolac'], ratings: 4.4, numReviews: 98 },

    // TILES
    { name: 'Kajaria Vitrified Floor Tiles 600x600mm (Box)', slug: 'kajaria-vitrified-600x600-box', category: 'finishing-materials', subcategory: 'tiles-flooring', brand: 'Kajaria', images: ["https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80","https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=800&q=80"], price: 1850, originalPrice: 2100, unit: 'box (1.08 sqm)', stock: 300, isFeatured: true, specifications: [{ key: 'Size', value: '600x600 mm' }, { key: 'Finish', value: 'Polished' }, { key: 'Coverage', value: '1.08 sqm/box' }], bulkPricing: [{ minQty: 50, maxQty: 199, images: ["https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80","https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=800&q=80"], price: 1700, label: '50-199 boxes' }, { minQty: 200, maxQty: 9999, price: 1600, label: '200+ boxes' }], tags: ['vitrified tiles', 'floor tiles', 'kajaria', '600x600'], ratings: 4.8, numReviews: 245 },
    { name: 'Somany Ceramic Wall Tiles 300x450mm (Box)', slug: 'somany-ceramic-wall-tiles-box', category: 'finishing-materials', subcategory: 'tiles-flooring', brand: 'Somany', price: 780, unit: 'box (0.81 sqm)', stock: 400, tags: ['ceramic tiles', 'wall tiles', 'somany', '300x450'], ratings: 4.4, numReviews: 134 },
    { name: 'Vinyl Wooden Flooring (per sqft)', slug: 'vinyl-wooden-flooring-sqft', category: 'finishing-materials', subcategory: 'tiles-flooring', brand: 'Generic', images: ["https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80","https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=800&q=80"], price: 85, unit: 'sqft', stock: 5000, tags: ['vinyl flooring', 'wooden flooring', 'laminate'], ratings: 4.3, numReviews: 56 },

    // STONES
    { name: 'Granite Slabs (Black Galaxy) per sqft', slug: 'granite-black-galaxy-sqft', category: 'finishing-materials', subcategory: 'stones', brand: 'Generic', images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"], price: 120, unit: 'sqft', stock: 3000, specifications: [{ key: 'Type', value: 'Black Galaxy Granite' }, { key: 'Thickness', value: '18 mm' }], bulkPricing: [{ minQty: 200, maxQty: 999, images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"], price: 110, label: '200-999 sqft' }, { minQty: 1000, maxQty: 9999, price: 100, label: '1000+ sqft' }], tags: ['granite', 'black galaxy', 'counter top'], ratings: 4.7, numReviews: 89 },
    { name: 'Kota Stone (per sqft)', slug: 'kota-stone-sqft', category: 'finishing-materials', subcategory: 'stones', brand: 'Generic', price: 45, unit: 'sqft', stock: 10000, tags: ['kota stone', 'flooring stone', 'natural stone'], ratings: 4.3, numReviews: 67 },

    // ELECTRICAL
    { name: 'Finolex 4 sqmm Copper Wire 90m (Red)', slug: 'finolex-4sqmm-wire-90m', category: 'electrical-materials', subcategory: 'wiring', brand: 'Finolex', images: ["https://images.unsplash.com/photo-1558522195-e1201b090344?w=800&q=80"], price: 2650, originalPrice: 2900, unit: 'coil (90m)', stock: 200, isFeatured: true, specifications: [{ key: 'Size', value: '4 sq mm' }, { key: 'Length', value: '90 m' }, { key: 'Type', value: 'FR PVC' }], tags: ['copper wire', 'electrical wire', 'finolex', '4sqmm'], ratings: 4.9, numReviews: 345 },
    { name: 'Havells 16A Modular Switch', slug: 'havells-16a-modular-switch', category: 'electrical-materials', subcategory: 'switches-sockets', brand: 'Havells', images: ["https://images.unsplash.com/photo-1563770660941-20978e870e26?w=800&q=80"], price: 185, unit: 'piece', stock: 1000, tags: ['modular switch', 'havells', '16 amp'], ratings: 4.6, numReviews: 178 },
    { name: 'Havells MCB 32A Single Pole', slug: 'havells-mcb-32a', category: 'electrical-materials', subcategory: 'switches-sockets', brand: 'Havells', images: ["https://images.unsplash.com/photo-1563770660941-20978e870e26?w=800&q=80"], price: 320, unit: 'piece', stock: 500, tags: ['mcb', 'circuit breaker', 'havells', '32 amp'], ratings: 4.8, numReviews: 123 },
    { name: 'LED Panel Light 18W Round', slug: 'led-panel-light-18w', category: 'electrical-materials', subcategory: 'lighting', brand: 'Generic', images: ["https://images.unsplash.com/photo-1563770660941-20978e870e26?w=800&q=80"], price: 280, originalPrice: 350, unit: 'piece', stock: 500, tags: ['led light', 'panel light', 'ceiling light'], ratings: 4.4, numReviews: 89 },
    { name: 'Electrical Conduit PVC 25mm (3m)', slug: 'pvc-conduit-25mm', category: 'electrical-materials', subcategory: 'wiring', brand: 'Generic', images: ["https://images.unsplash.com/photo-1558522195-e1201b090344?w=800&q=80"], price: 65, unit: 'piece', stock: 2000, tags: ['conduit', 'pvc conduit', 'electrical conduit'], ratings: 4.2, numReviews: 45 },

    // PLUMBING
    { name: 'Astral UPVC Pipe 4 inch (3m)', slug: 'astral-upvc-pipe-4inch', category: 'plumbing-materials', subcategory: 'pipes', brand: 'Astral', images: ["https://images.unsplash.com/photo-1504913659239-6abc4ea7e901?w=800&q=80"], price: 420, unit: 'piece', stock: 500, isFeatured: true, specifications: [{ key: 'Diameter', value: '4 inch' }, { key: 'Length', value: '3 m' }, { key: 'Material', value: 'UPVC' }], bulkPricing: [{ minQty: 20, maxQty: 99, images: ["https://images.unsplash.com/photo-1504913659239-6abc4ea7e901?w=800&q=80"], price: 390, label: '20-99 pcs' }, { minQty: 100, maxQty: 9999, price: 360, label: '100+ pcs' }], tags: ['upvc pipe', 'drainage pipe', 'astral'], ratings: 4.7, numReviews: 123 },
    { name: 'Supreme CPVC Pipe 25mm (3m)', slug: 'supreme-cpvc-25mm-3m', category: 'plumbing-materials', subcategory: 'pipes', brand: 'Supreme', price: 185, unit: 'piece', stock: 800, tags: ['cpvc pipe', 'hot water pipe', 'supreme'], ratings: 4.6, numReviews: 89 },
    { name: 'Jaquar Wall-Hung Toilet', slug: 'jaquar-wall-hung-toilet', category: 'plumbing-materials', subcategory: 'sanitary-ware', brand: 'Jaquar', images: ["https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80"], price: 18500, originalPrice: 22000, unit: 'piece', stock: 30, specifications: [{ key: 'Type', value: 'Wall-Hung' }, { key: 'Flush', value: 'Dual flush 3/6L' }], tags: ['toilet', 'western toilet', 'wall mount toilet', 'jaquar'], ratings: 4.8, numReviews: 56 },
    { name: 'Sintex Plastic Water Tank 1000L', slug: 'sintex-water-tank-1000l', category: 'plumbing-materials', subcategory: 'water-tanks', brand: 'Sintex', images: ["https://images.unsplash.com/photo-1504913659239-6abc4ea7e901?w=800&q=80"], price: 8500, originalPrice: 9200, unit: 'piece', stock: 50, specifications: [{ key: 'Capacity', value: '1000 Litre' }, { key: 'Layers', value: 'Triple layer' }], tags: ['water tank', 'sintex', 'overhead tank'], ratings: 4.7, numReviews: 89 },
    { name: 'GI Elbow 1 inch (10 pcs)', slug: 'gi-elbow-1inch-10pcs', category: 'plumbing-materials', subcategory: 'fittings', brand: 'Generic', images: ["https://images.unsplash.com/photo-1504913659239-6abc4ea7e901?w=800&q=80"], price: 480, unit: 'pack (10 pcs)', stock: 300, tags: ['elbow', 'gi fitting', 'pipe fitting'], ratings: 4.1, numReviews: 23 },

    // HARDWARE
    { name: 'Stanley 16oz Claw Hammer', slug: 'stanley-16oz-hammer', category: 'hardware-fasteners', subcategory: 'tools', brand: 'Stanley', images: ["https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=800&q=80"], price: 650, originalPrice: 750, unit: 'piece', stock: 200, isFeatured: true, tags: ['hammer', 'claw hammer', 'stanley', 'hand tool'], ratings: 4.8, numReviews: 178 },
    { name: 'Bosch GSB 13 RE Drill Machine', slug: 'bosch-gsb13re-drill', category: 'hardware-fasteners', subcategory: 'tools', brand: 'Bosch', images: ["https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=800&q=80"], price: 2800, originalPrice: 3200, unit: 'piece', stock: 80, isFeatured: true, specifications: [{ key: 'Power', value: '600W' }, { key: 'Chuck', value: '13mm' }, { key: 'RPM', value: '0-2800' }], tags: ['drill machine', 'bosch', 'power drill', 'impact drill'], ratings: 4.9, numReviews: 234 },
    { name: 'MS Hex Bolt M12x50mm (50 pcs)', slug: 'ms-hex-bolt-m12-50pcs', category: 'hardware-fasteners', subcategory: 'fasteners', brand: 'Generic', images: ["https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80"], price: 340, unit: 'pack (50 pcs)', stock: 1000, tags: ['bolt', 'hex bolt', 'm12', 'fastener'], ratings: 4.3, numReviews: 45 },
    { name: 'Stainless Steel Door Hinges (pair)', slug: 'ss-door-hinge-pair', category: 'hardware-fasteners', subcategory: 'door-hardware', brand: 'Generic', images: ["https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80"], price: 180, unit: 'pair', stock: 500, tags: ['hinge', 'door hinge', 'stainless steel'], ratings: 4.4, numReviews: 67 },
    { name: 'Fevicol SH Adhesive 10kg', slug: 'fevicol-sh-10kg', category: 'hardware-fasteners', subcategory: 'adhesives', brand: 'Fevicol', images: ["https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80"], price: 1450, originalPrice: 1600, unit: 'bucket (10kg)', stock: 200, tags: ['fevicol', 'wood adhesive', 'carpenter glue'], ratings: 4.8, numReviews: 234 },

    // DOORS & WINDOWS
    { name: 'UPVC Door Frame Set 900x2100mm', slug: 'upvc-door-frame-900x2100', category: 'doors-windows', subcategory: 'doors', brand: 'Generic', images: ["https://images.unsplash.com/photo-1506544777-64cfbeaebaca?w=800&q=80"], price: 12500, originalPrice: 15000, unit: 'set', stock: 30, isFeatured: true, specifications: [{ key: 'Size', value: '900x2100 mm' }, { key: 'Material', value: 'UPVC' }, { key: 'Thickness', value: '5 chamber 75mm' }], tags: ['upvc door', 'door frame', 'main door'], ratings: 4.6, numReviews: 45 },
    { name: 'Aluminum Sliding Window 1500x1200mm', slug: 'aluminum-sliding-window-1500x1200', category: 'doors-windows', subcategory: 'windows', brand: 'Generic', images: ["https://images.unsplash.com/photo-1580130095861-1fc4751410f7?w=800&q=80"], price: 8500, unit: 'piece', stock: 50, specifications: [{ key: 'Size', value: '1500x1200 mm' }, { key: 'Material', value: 'Aluminum' }, { key: 'Panel', value: '2 panels' }], tags: ['aluminum window', 'sliding window'], ratings: 4.5, numReviews: 56 },
    { name: 'Tempered Safety Glass 8mm (sqft)', slug: 'tempered-glass-8mm-sqft', category: 'doors-windows', subcategory: 'glass', brand: 'Generic', images: ["https://images.unsplash.com/photo-1580130095861-1fc4751410f7?w=800&q=80"], price: 145, unit: 'sqft', stock: 2000, specifications: [{ key: 'Thickness', value: '8 mm' }, { key: 'Type', value: 'Tempered' }], tags: ['tempered glass', 'safety glass', 'toughened glass'], ratings: 4.6, numReviews: 34 },

    // WATERPROOFING
    { name: 'Dr. Fixit LW+ Waterproofing Compound 1L', slug: 'dr-fixit-lw-1l', category: 'waterproofing-insulation', subcategory: 'waterproofing', brand: 'Dr. Fixit', images: ["https://images.unsplash.com/photo-1504307651254-35680f356fdf?w=800&q=80"], price: 380, originalPrice: 420, unit: 'litre', stock: 300, isFeatured: true, specifications: [{ key: 'Application', value: 'Terrace, Bathroom, Basement' }, { key: 'Coverage', value: '0.2m²/litre per coat' }], bulkPricing: [{ minQty: 20, maxQty: 99, images: ["https://images.unsplash.com/photo-1504307651254-35680f356fdf?w=800&q=80"], price: 350, label: '20-99 litres' }, { minQty: 100, maxQty: 9999, price: 320, label: '100+ litres' }], tags: ['waterproofing', 'dr fixit', 'terrace waterproofing'], ratings: 4.7, numReviews: 167 },
    { name: 'Bituminous Membrane 4mm (per sqm)', slug: 'bituminous-membrane-4mm', category: 'waterproofing-insulation', subcategory: 'waterproofing', brand: 'Generic', price: 180, unit: 'sqm', stock: 500, tags: ['waterproof membrane', 'bitumen sheet', 'terrace waterproofing'], ratings: 4.5, numReviews: 56 },
    { name: 'Rockwool Insulation 50mm (per sqm)', slug: 'rockwool-insulation-50mm', category: 'waterproofing-insulation', subcategory: 'thermal-insulation', brand: 'Generic', images: ["https://images.unsplash.com/photo-1504307651254-35680f356fdf?w=800&q=80"], price: 220, unit: 'sqm', stock: 400, specifications: [{ key: 'Thickness', value: '50 mm' }, { key: 'Density', value: '48 kg/m³' }], tags: ['rockwool', 'thermal insulation', 'acoustic insulation'], ratings: 4.4, numReviews: 34 },

    // SAFETY
    { name: 'Safety Helmet ISI Marked (Yellow)', slug: 'safety-helmet-isi-yellow', category: 'safety-site-equipment', subcategory: 'safety-gear', brand: 'Generic', images: ["https://images.unsplash.com/photo-1504307651254-35680f356fdf?w=800&q=80"], price: 285, unit: 'piece', stock: 500, isFeatured: true, specifications: [{ key: 'Standard', value: 'IS 2925' }, { key: 'Material', value: 'HDPE' }], bulkPricing: [{ minQty: 20, maxQty: 99, images: ["https://images.unsplash.com/photo-1504307651254-35680f356fdf?w=800&q=80"], price: 250, label: '20-99 pcs' }, { minQty: 100, maxQty: 9999, price: 220, label: '100+ pcs' }], tags: ['safety helmet', 'hard hat', 'construction helmet', 'isi marked'], ratings: 4.6, numReviews: 89 },
    { name: 'Safety Gloves Nitrile Coated (dozen)', slug: 'safety-gloves-nitrile-dozen', category: 'safety-site-equipment', subcategory: 'safety-gear', brand: 'Generic', price: 480, unit: 'dozen', stock: 300, tags: ['safety gloves', 'nitrile gloves', 'work gloves'], ratings: 4.3, numReviews: 45 },
    { name: 'Aluminium Scaffolding Tower 3m', slug: 'aluminum-scaffolding-3m', category: 'safety-site-equipment', subcategory: 'site-equipment', brand: 'Generic', images: ["https://images.unsplash.com/photo-1541888087405-b6d396af16cc?w=800&q=80"], price: 24500, unit: 'set', stock: 15, specifications: [{ key: 'Height', value: '3 m' }, { key: 'Material', value: 'Aluminum' }, { key: 'Load Capacity', value: '250 kg' }], tags: ['scaffolding', 'aluminium scaffold', 'mobile scaffolding'], ratings: 4.7, numReviews: 23 },
    { name: 'Caution Tape Yellow-Black 50m', slug: 'caution-tape-50m', category: 'safety-site-equipment', subcategory: 'signage', brand: 'Generic', images: ["https://images.unsplash.com/photo-1541888087405-b6d396af16cc?w=800&q=80"], price: 95, unit: 'roll (50m)', stock: 1000, tags: ['caution tape', 'warning tape', 'safety tape'], ratings: 4.2, numReviews: 34 },
];

async function seed() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing
        try { await Category.collection.drop(); } catch(e){}
        try { await Product.collection.drop(); } catch(e){}
        try { await User.collection.drop(); } catch(e){}
        console.log('🗑️  Cleared existing data');

        // Seed categories
        await Category.insertMany(categories);
        console.log(`✅ Seeded ${categories.length} categories`);

        // Seed products
        await Product.insertMany(products);
        console.log(`✅ Seeded ${products.length} products`);

        // Seed admin user
        await User.create({
            name: 'Admin User',
            email: 'admin@civilmart.com',
            password: 'Admin@123',
            role: 'admin',
            phone: '9999999999',
        });

        // Seed demo customer
        await User.create({
            name: 'Rahul Sharma',
            email: 'customer@civilmart.com',
            password: 'Customer@123',
            role: 'customer',
            phone: '9876543210',
        });

        console.log('✅ Seeded admin (admin@civilmart.com / Admin@123) and customer (customer@civilmart.com / Customer@123)');
        console.log('🎉 Seed completed successfully!');
        process.exit(0);
    } catch (err) {
        console.error('❌ Seed error:', err);
        process.exit(1);
    }
}

seed();
