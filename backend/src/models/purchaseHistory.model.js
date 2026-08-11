import mongoose from "mongoose";

const purchaseHistorySchema = new mongoose.Schema({
    buyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true,
    },
    // original order ka reference — agar order document 6 month baad delete
    // ho jaye tab bhi ye id record ke liye rakhi rahegi
    order: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'order',
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'product',
        required: true,
    },
    // snapshot — product delete/edit ho jaye future me to bhi
    // history me sahi cheez dikhni chahiye
    title: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, default: 1 },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    razorpayPaymentId: { type: String, required: true },
    invoiceNumber: { type: String },
    purchasedAt: {
        type: Date,
        default: Date.now,
    }
}, { timestamps: true });

// koi TTL index nahi — ye collection lifetime ke liye hai

// buyer ke history query fast karne ke liye index
purchaseHistorySchema.index({ buyer: 1, purchasedAt: -1 });

export const purchaseHistoryModel = mongoose.model('purchaseHistory', purchaseHistorySchema)