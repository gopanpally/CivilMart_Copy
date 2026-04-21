const express = require('express');
const User = require('../models/User');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('wishlist');
        res.json(user.wishlist);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/:productId', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user.wishlist.includes(req.params.productId)) {
            user.wishlist = user.wishlist.filter(id => id.toString() !== req.params.productId);
        } else {
            user.wishlist.push(req.params.productId);
        }
        await user.save();
        res.json({ wishlist: user.wishlist });
    } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
