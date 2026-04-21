const express = require('express');
const User = require('../models/User');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.get('/profile', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        res.json(user);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/profile', protect, async (req, res) => {
    try {
        const { name, phone, companyName, gstNumber } = req.body;
        const user = await User.findByIdAndUpdate(req.user._id, { name, phone, companyName, gstNumber }, { new: true }).select('-password');
        res.json(user);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/address', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        user.addresses.push(req.body);
        await user.save();
        res.json(user.addresses);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/address/:addressId', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        user.addresses = user.addresses.filter(a => a._id.toString() !== req.params.addressId);
        await user.save();
        res.json(user.addresses);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
