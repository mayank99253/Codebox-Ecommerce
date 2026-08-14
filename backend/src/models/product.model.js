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
            type: Number,
            required: true,
            min: [0, 'Amount Can Not Be Nagative']
        },
        currency: {
            type: String,
            enum: ["USD", 'EUR', 'GBP', 'JPY', 'INR'],
            default: "INR"
        }
    },
    category: {
        type: String,
        enum: ['Full Stack', 'Frontend', 'Backend', "Other"],
        default: 'Other'
    },
    hasVariants: { type: Boolean, default: false },
    fileKey: {
        type: String,
        default: '',
    },
    fileSize: {
        type: String,
        default: ''
    },
    isProductUpload: {
        type: Boolean,
        default: false
    },
    coverImage: {
        type: String,
        required: true
    }
}, { timestamps: true });

export const productModel = mongoose.model('product', productSchema)