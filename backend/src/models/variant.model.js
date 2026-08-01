// models/variant.model.js
import mongoose from 'mongoose';

const variantSchema = new mongoose.Schema({
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'product',
            unique: true,
        },
        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'seller',
        },
        images: {
            type: [String],
        },
        demoVideo: {
            type: String, 
            default: null,
        },
        liveLink: {
            type: String,
            default: null,
        },
    },
    { timestamps: true }
);

export const variantModel=  mongoose.model('variant', variantSchema);