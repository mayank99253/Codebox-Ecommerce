import mongoose from "mongoose";


const sellerSchema = new mongoose.Schema({
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true,
    },
    brandName: { type: String, required: true },
    description: {
        type: String
    },
    profileImage: {
        type: String,
    },
    bannerImage: {
        type: String
    },
    productCount: {
        type: String
    },
} , {timestamps: true})

export const sellerModel = mongoose.model('seller', sellerSchema);