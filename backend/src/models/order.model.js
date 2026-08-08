import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    buyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true,
    },
    items: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'product',
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        quantity: {
            type: Number,
            default: 1,
        }
    }],
    amount: {
        type: Number,
        default: 0,
    },
    currency: {
        type: String,
        default: 'INR'
    },
    razorpayOrderId: { type: String, required: true },
    razorpayPaymentId: { type: String },
    razorpaySignature: { type: String },
    status: {
        type: String,
        enum: ['created', 'paid', 'failed'],
        default: 'created'
    },
    expiresAt: {
        type: Date,
        required: true,
    }
}, { timestamps: true });

// TTL index — MongoDB khud is field ki date pass hote hi document delete kar dega
orderSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const orderModel = mongoose.model('order', orderSchema)