const express = require('express');
const Product = require('../models/Product');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');

// GET /api/products
router.get('/', async (req, res) => {
    try {
        const { category, subcategory, brand, minPrice, maxPrice, sort, search, page = 1, limit = 20, featured } = req.query;
        const query = { isActive: true };
        if (category) query.category = category;
        if (subcategory) query.subcategory = subcategory;
        if (brand) query.brand = brand;
        if (featured) query.isFeatured = true;
        if (minPrice || maxPrice) query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
        if (search) query.$text = { $search: search };

        const sortObj = {};
        if (sort === 'price-asc') sortObj.price = 1;
        else if (sort === 'price-desc') sortObj.price = -1;
        else if (sort === 'rating') sortObj.ratings = -1;
        else sortObj.createdAt = -1;

        const total = await Product.countDocuments(query);
        const products = await Product.find(query)
            .sort(sortObj)
            .skip((page - 1) * limit)
            .limit(Number(limit));

        res.json({ products, total, page: Number(page), pages: Math.ceil(total / limit) });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/products/featured
router.get('/featured', async (req, res) => {
    try {
        const products = await Product.find({ isFeatured: true, isActive: true }).limit(12);
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/products (admin)
router.post('/', protect, admin, async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/products/:id (admin)
router.put('/:id', protect, admin, async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE /api/products/:id (admin)
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        await Product.findByIdAndUpdate(req.params.id, { isActive: false });
        res.json({ message: 'Product deactivated' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
