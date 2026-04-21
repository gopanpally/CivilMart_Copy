const mongoose = require('mongoose');

const bulkPricingSchema = new mongoose.Schema({
    minQty: Number,
    maxQty: Number,
    price: Number,
    label: String,
});

const specSchema = new mongoose.Schema({
    key: String,
    value: String,
});

const productSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        slug: { type: String, required: true, unique: true },
        description: { type: String },
        category: { type: String, required: true },
        subcategory: { type: String, required: true },
        brand: { type: String, default: 'Generic' },
        sku: { type: String, unique: true, sparse: true },
        images: [String],
        price: { type: Number, required: true },
        originalPrice: { type: Number },
        unit: { type: String, default: 'piece' }, // bag, kg, sq ft, piece, meter, litre
        stock: { type: Number, default: 100 },
        bulkPricing: [bulkPricingSchema],
        specifications: [specSchema],
        tags: [String],
        ratings: { type: Number, default: 0 },
        numReviews: { type: Number, default: 0 },
        isFeatured: { type: Boolean, default: false },
        isActive: { type: Boolean, default: true },
        deliveryDays: { type: Number, default: 3 },
        weight: { type: Number }, // in kg
        gstPercent: { type: Number, default: 18 },
    },
    { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1, subcategory: 1 });

module.exports = mongoose.model('Product', productSchema);
