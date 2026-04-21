const express = require('express');
const Category = require('../models/Category');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');

router.get('/', async (req, res) => {
    try {
        const categories = await Category.find({ isActive: true }).sort('sortOrder');
        res.json(categories);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get('/:slug', async (req, res) => {
    try {
        const category = await Category.findOne({ slug: req.params.slug });
        if (!category) return res.status(404).json({ message: 'Category not found' });
        res.json(category);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', protect, admin, async (req, res) => {
    try {
        const category = await Category.create(req.body);
        res.status(201).json(category);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
