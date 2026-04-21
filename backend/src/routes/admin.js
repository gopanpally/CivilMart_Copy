const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');

router.get('/stats', protect, admin, async (req, res) => {
    try {
        const [totalProducts, totalOrders, totalUsers, orders] = await Promise.all([
            Product.countDocuments({ isActive: true }),
            Order.countDocuments(),
            User.countDocuments(),
            Order.find().sort('-createdAt').limit(10).populate('user', 'name email'),
        ]);
        const revenue = await Order.aggregate([{ $group: { _id: null, total: { $sum: '$totalPrice' } } }]);
        res.json({ totalProducts, totalOrders, totalUsers, revenue: revenue[0]?.total || 0, recentOrders: orders });
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/products', protect, admin, async (req, res) => {
    try {
        const products = await Product.find().sort('-createdAt');
        res.json(products);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/users', protect, admin, async (req, res) => {
    try {
        const users = await User.find().select('-password').sort('-createdAt');
        res.json(users);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
