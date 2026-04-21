const express = require('express');
const RFQ = require('../models/RFQ');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');

router.post('/', async (req, res) => {
    try {
        const rfq = await RFQ.create({ ...req.body, user: req.body.userId || undefined });
        res.status(201).json({ message: 'RFQ submitted successfully', rfq });
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/', protect, admin, async (req, res) => {
    try {
        const rfqs = await RFQ.find().sort('-createdAt');
        res.json(rfqs);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
