import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'seller',
        required: true
    },
    price: {
        amount: {
            type: String,
            required: true
        },
        currency: {
            type: String,
            enum: ["USD", 'EUR', 'GBP', 'JPY', 'INR'],
            default: "INR"
        }
    },
    category: {
        type: String,
        enum: ['Full Stack', 'Frontend', 'Backend'],
        default: 'Others'
    },
    status: { type: Boolean, default: false },
    coverImage: {
        type: String,
        required: true
    }
});

export const productModel = mongoose.model('product', productSchema)