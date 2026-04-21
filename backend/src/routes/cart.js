const express = require('express');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
        res.json(cart || { items: [] });
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/add', protect, async (req, res) => {
    try {
        const { productId, qty } = req.body;
        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) cart = new Cart({ user: req.user._id, items: [] });
        const existingItem = cart.items.find(i => i.product.toString() === productId);
        if (existingItem) existingItem.qty = qty;
        else cart.items.push({ product: productId, qty, price: product.price });
        await cart.save();
        res.json(cart);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/remove/:productId', protect, async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id });
        if (cart) {
            cart.items = cart.items.filter(i => i.product.toString() !== req.params.productId);
            await cart.save();
        }
        res.json(cart);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/clear', protect, async (req, res) => {
    try {
        await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
        res.json({ message: 'Cart cleared' });
    } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
