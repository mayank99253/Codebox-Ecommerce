import { errorHandle } from "../errors/errorHandle.js";
import { productModel } from "../models/product.model.js";
import { variantModel } from "../models/variant.model.js";
import { sellerModel } from "../models/seller.model.js"
import mongoose from "mongoose";

export const getProductById = async (req, res) => {
    try {
        const { productId } = req.params;

        const product = await productModel.findById(productId).populate('seller');
        if (!product) return errorHandle(res, 404, "Product not Found")
        const variant = await variantModel.findOne({ product: productId });
        if (!variant) return errorHandle(res, 404, "Variant Does not Exist")

        const fullProduct = [product, variant]

        return res.status(200).json({
            message: "Product Fetch Successfully",
            fullProduct
        })

    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, 'Internal Server Error')
    }
}

export const getAllProduct = async (req, res) => {
    try {
        const products = await productModel.find({ hasVariants: true, isProductUpload: true })

        const variantProduct = await Promise.all(
            products.map(async (product) => {
                const variant = await variantModel.findOne({ product: product._id }).populate('product seller')
                return variant || null;
            })
        );

        const filtered = variantProduct.filter(Boolean);

        return res.status(200).json({
            message: "Fetch All Product",
            variantProduct: filtered,
            count: filtered.length
        });
    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, "Internal Server Error");
    }
};

export const getSellerById = async (req, res) => {
    try {
        const { sellerId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(sellerId)) return errorHandle(res, 400, 'Invalid Seller ID');
        const seller = await sellerModel.findById(sellerId)
        if (!seller) return errorHandle(res, 404, 'Seller Not Found');
        const products = await productModel.find({ seller: sellerId, hasVariants: true , isProductUpload : true}).select('title description price category coverImage')

        return res.status(200).json({
            message: "Fetching Seller Product Successfully",
            products: products.length === 0 ? [] : products,
            seller: seller
        })
    } catch (error) {
        console.error(error)
        return errorHandle(res, 500, 'Internal Server Error');
    }
}