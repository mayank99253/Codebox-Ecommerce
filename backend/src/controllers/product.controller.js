import { productModel } from "../models/product.model.js"
import { errorHandle } from "../errors/errorHandle.js"
import { uploadFiles } from "../services/imagekit.service.js";

export const createProduct = async (req, res) => {
    try {
        const sellerId = req.seller._id;
        const { title, description, currency, amount } = req.body;
        const coverImageBuffer = req.file;

        if (!title || !description || !currency || amount === undefined || amount === null || !coverImageBuffer) return errorHandle(res, 400, "All fields are Required");

        const numericAmount = Number(amount);
        if (isNaN(numericAmount) || numericAmount <= 0) {
            return errorHandle(res, 400, "Invalid amount");
        }

        const coverImage = await uploadFiles({ fileBuffer: coverImageBuffer.buffer, folderName: 'ProductCover', fileName: "ProductCover" })
        if (!coverImage) return errorHandle(res, 400, "Failed to Upload Product Cover");

        const product = await productModel.create({
            title, description,
            seller: sellerId,
            coverImage: coverImage.url,
            price: { amount:numericAmount, currency }
        })

        res.status(201).json({
            message: "Product Created Successfully",
            product
        })
    } catch (error) {
        console.error(error)
        return errorHandle(res, 500, "Internal Server Error");
    }
}
export const getAllProduct = async (req, res) => {
    try {
        const sellerId = req.seller._id;

        const products = await productModel.find({ seller: sellerId });

        return res.status(200).json({
            success: true,
            count: products.length,
            products,
        });
    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, "Internal Server Error")
    }
};