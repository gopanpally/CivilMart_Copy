const mongoose = require('mongoose');

const subcategorySchema = new mongoose.Schema({
    name: String,
    slug: String,
    icon: String,
});

const categorySchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        icon: { type: String },
        image: { type: String },
        description: { type: String },
        subcategories: [subcategorySchema],
        sortOrder: { type: Number, default: 0 },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Category', categorySchema);
