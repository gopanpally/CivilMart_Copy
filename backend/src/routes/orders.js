const express = require('express');
const Order = require('../models/Order');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');

router.post('/', protect, async (req, res) => {
    try {
        const { orderItems, shippingAddress, paymentMethod, itemsPrice, gstAmount, shippingPrice, totalPrice, gstNumber, deliveryDate, isB2B } = req.body;
        if (!orderItems || orderItems.length === 0) return res.status(400).json({ message: 'No order items' });
        const invoiceNumber = 'CM' + Date.now();
        const order = await Order.create({ user: req.user._id, orderItems, shippingAddress, paymentMethod, itemsPrice, gstAmount, shippingPrice, totalPrice, gstNumber, deliveryDate, isB2B, invoiceNumber });
        res.status(201).json(order);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/myorders', protect, async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort('-createdAt');
        res.json(orders);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/:id', protect, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('user', 'name email');
        if (!order) return res.status(404).json({ message: 'Order not found' });
        res.json(order);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id/status', protect, admin, async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
        res.json(order);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/', protect, admin, async (req, res) => {
    try {
        const orders = await Order.find().populate('user', 'name email').sort('-createdAt');
        res.json(orders);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
