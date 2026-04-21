const express = require('express');
const Review = require('../models/Review');
const Product = require('../models/Product');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.get('/:productId', async (req, res) => {
    try {
        const reviews = await Review.find({ product: req.params.productId }).populate('user', 'name avatar').sort('-createdAt');
        res.json(reviews);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/:productId', protect, async (req, res) => {
    try {
        const { rating, title, comment } = req.body;
        const existing = await Review.findOne({ product: req.params.productId, user: req.user._id });
        if (existing) return res.status(400).json({ message: 'Already reviewed' });
        const review = await Review.create({ product: req.params.productId, user: req.user._id, rating, title, comment });
        const reviews = await Review.find({ product: req.params.productId });
        const avg = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
        await Product.findByIdAndUpdate(req.params.productId, { ratings: avg, numReviews: reviews.length });
        res.status(201).json(review);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
