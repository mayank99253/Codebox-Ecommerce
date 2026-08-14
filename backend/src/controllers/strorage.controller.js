import { getUploadUrlForSeller, getDownloadUrlForBuyer } from "../services/storage.service.js";
import { errorHandle } from "../errors/errorHandle.js"
import { productModel } from "../models/product.model.js"
import { checkFileExists } from "../repositories/storage.repository.js"
import { orderModel } from "../models/order.model.js";
import mongoose from "mongoose";

export const getUploadUrl = async (req, res) => {
    try {
        const { fileName } = req.body;
        const contentType = req.body.contentType || "application/octet-stream";
        const sellerId = req.seller._id;

        if (!fileName || !contentType) return errorHandle(res, 400, 'File Name or ContentType Required');

        const { uploadUrl, key } = await getUploadUrlForSeller(sellerId, fileName, contentType);

        return res.status(200).json({
            message: "Folder Uploaded Successfully",
            uploadUrl: uploadUrl,
            key: key
        })


    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, 'Internal Server Error')
    }
}

export const getDownloadUrl = async (req, res) => {
    try {
        const { productId } = req.body;
        const userId = req.user._id;
        if (!mongoose.Types.ObjectId.isValid(productId)) return errorHandle(res, 400, 'Invalid Product ID');

        const order = await orderModel.findOne({
            buyer: userId,
            "items.product": productId,
            status: 'paid',
        });

        if (!order) return errorHandle(res, 404, 'Order Not Found');

        const product = await productModel.findById(productId);
        if (!product || !product.fileKey) return errorHandle(res, 404, 'Product Not Found');

        const downloadUrl = await getDownloadUrlForBuyer(product.fileKey);

        return res.status(200).json({
            message: "Click the Link for Download Your Product",
            downloadUrl: downloadUrl
        })
    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, 'Internal Server Error')
    }
}

export const attachFilesToProduct = async (req, res) => {
    try {
        const { productId } = req.params;
        const sellerId = req.seller._id;
        const { fileKey } = req.body;

        if (!mongoose.Types.ObjectId.isValid(productId)) return errorHandle(res, 400, 'Invalid Product ID')

        if (!productId) return errorHandle(res, 400, 'Product ID not Found');
        if (!fileKey) return errorHandle(res, 400, 'File Key not Found');
        const sellerKeyPrefix = `seller/${sellerId}/`;
        if (typeof fileKey !== 'string' || !fileKey.startsWith(sellerKeyPrefix)) {
            return errorHandle(res, 403, 'Unauthorized');
        }

        const product = await productModel.findById(productId);
        if (!product) return errorHandle(res, 404, 'Product Not Found');

        if (product.seller.toString() !== sellerId.toString()) return errorHandle(res, 403, 'Unauthorized');

        const file = await checkFileExists(fileKey)
        if (!file.exists) return errorHandle(res, 400, 'Product Folder/file not Uploaded');

        product.fileKey = fileKey;
        product.fileSize = file.size;
        product.isProductUpload = file.exists;
        await product.save()

        return res.status(200).json({
            message: "Product Folder/File Attached Successfully",
            success: true
        })

    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, 'Internal Server Error');
    }
}