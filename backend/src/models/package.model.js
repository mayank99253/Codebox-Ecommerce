import mongoose from "mongoose";

const packageSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true,
        unique: true,
    },
    items: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'product',
            required: true,
        },
        addedAt: {
        type: Date,
        default: Date.now
    },
        quantity: {
        type: Number,
        default: 1
    }
    }],
    totalPrice: [{
        amount: {
            type: Number,
            default: 0
        },
        currency: {
            type: String,
            default: 'USD'
        }
    }]
});

export const packageModel = mongoose.model('package', packageSchema);

