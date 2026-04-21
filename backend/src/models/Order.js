const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: String,
    image: String,
    price: Number,
    qty: Number,
    unit: String,
});

const orderSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        orderItems: [orderItemSchema],
        shippingAddress: {
            street: String,
            city: String,
            state: String,
            pincode: String,
            phone: String,
        },
        paymentMethod: { type: String, default: 'COD' },
        paymentResult: { id: String, status: String, updateTime: String },
        itemsPrice: { type: Number, default: 0 },
        gstAmount: { type: Number, default: 0 },
        shippingPrice: { type: Number, default: 0 },
        totalPrice: { type: Number, default: 0 },
        status: {
            type: String,
            enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'],
            default: 'pending',
        },
        deliveryDate: Date,
        isPaid: { type: Boolean, default: false },
        paidAt: Date,
        isDelivered: { type: Boolean, default: false },
        deliveredAt: Date,
        invoiceNumber: String,
        gstNumber: String,
        isB2B: { type: Boolean, default: false },
        notes: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
