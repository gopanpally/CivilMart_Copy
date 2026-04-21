const mongoose = require('mongoose');

const rfqSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        companyName: String,
        contactName: String,
        email: String,
        phone: String,
        gstNumber: String,
        items: [
            {
                productName: String,
                category: String,
                quantity: Number,
                unit: String,
                targetPrice: Number,
                notes: String,
            },
        ],
        deliveryLocation: String,
        requiredBy: Date,
        status: { type: String, enum: ['submitted', 'reviewing', 'quoted', 'closed'], default: 'submitted' },
        adminNotes: String,
        quotedPrice: Number,
    },
    { timestamps: true }
);

module.exports = mongoose.model('RFQ', rfqSchema);
