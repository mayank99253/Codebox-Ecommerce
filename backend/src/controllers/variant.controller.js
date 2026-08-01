import { errorHandle } from "../errors/errorHandle.js"
import { productModel } from "../models/product.model.js";
import { variantModel } from "../models/variant.model.js";
import { uploadFiles, uploadVideo } from "../services/imagekit.service.js";
import fs from 'fs';
export const createVariant = async (req, res) => {
    try {
        const { productId } = req.params
        const images = req.files
        const { demoLink } = req.body;

        if(images.length < 1 || images.length > 5) return errorHandle(res , 400, 'Variant must have between 1 and 5 images')

        const uploadPromises = images.map((file, idx) => (
            uploadFiles({
                fileBuffer: file.buffer,
                fileName: file.originalname,
                folderName: 'variantImage'
            })
        ));
        const uploadImage = await Promise.all(uploadPromises);

        const imageArray = uploadImage.map((img) => img.url)
        const product = await productModel.findById({ _id: productId });
        let variant = await variantModel.findOne({ product: productId })
        if (variant) {
            variant.images = imageArray;
            variant.liveLink = demoLink;
            product.hasVariants = true
            await product.save()
            await variant.save()
        } else {
            variant = await variantModel.create({
                product: productId,
                images: imageArray,
                liveLink: demoLink,
                seller: req.seller._id
            })
            product.hasVariants = true
            await product.save()
        }
        res.status(200).json({
            message: "Variant Created Successfully",
        });
    } catch (error) {
        console.error(error)
        return errorHandle(res, 500, "Internal Server Error");
    }
}

export const uploadDemoVideo = async (req, res) => {
    try {
        const { productId } = req.params;
        const video = req.file

        const uploadFile = await uploadVideo({
            filePath: video.path,
            folderName: 'demoVideo',
            fileName: video.filename
        });
         fs.unlink(video.path, (err) => {
            if (err) console.error('Temp file delete failed:', err);
        });

        let variant = await variantModel.findOne({ product: productId });

        if (variant) {
            variant.demoVideo = uploadFile.url;
            await variant.save();
        } else {
            variant = await variantModel.create({
                product: productId,
                demoVideo: uploadFile.url,
                seller: req.seller._id
            });
        }

        res.status(200).json({
            message: "Demo video added Successfully",
        });
    } catch (error) {
        console.error(error)
        return errorHandle(res, 500, "Internal Server Error");
    }
}

export const getVariantProduct = async (req, res) => {
    try {
        const sellerId = req.seller._id;
        const variants = await variantModel.find({ seller: sellerId }).populate('product').lean();

        res.status(200).json({
            success: true,
            count: variants.length,
            variants
        });
    } catch (error) {
        console.error(error)
        return errorHandle(res, 500, "Internal Server Error");
    }
}