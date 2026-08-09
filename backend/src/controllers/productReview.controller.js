// controllers/productReview.controller.js
import { productReviewModel } from "../models/productReview.model.js";
import { errorHandle } from "../errors/errorHandle.js";
import { productModel } from "../models/product.model.js"
import mongoose from "mongoose";

export const addProductReview = async (req, res) => {
    try {
        const { productId } = req.params;
        const buyerId = req.user._id;
        const sellerId = req.seller._id;
        const { rating, comment } = req.body;

        if (comment.length > 1000) return errorHandle(res, 400, 'Comment is too long')
        if (!mongoose.Types.ObjectId.isValid(productId)) return errorHandle(res, 400, 'Invalid Product ID');

        const product = await productModel.findById(productId);
        if (!product) return errorHandle(res, 404, "Product not found")


        if(product.seller._id.toString() === sellerId.toString()) return errorHandle(res, 403 , "Seller Can't Comment on Own Product")

        if (!rating || rating < 1 || rating > 6) {
            return errorHandle(res, 400, "Rating must be between 1 and 5");
        }


        const newReview = await productReviewModel.create({
            product: productId,
            buyer: buyerId,
            rating,
            comment
        });

        return res
            .status(201)
            .json({
                message: "Product Comment added successfully"
            });
    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, 'Internal Server Error');
    }
}

export const getAllProductReview = async (req, res) => {
    try {
        const { productId } = req.params;
        if (!productId) return errorHandle(res, 400, 'Product ID Required')


        const reviews = await productReviewModel.find({ product: productId }).populate({
            path: 'buyer',
            select: 'fullname'
        })
        return res.status(200).json({ message: "Comments Fetched Successfully", reviews: reviews });
    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, 'Internal Server Error');
    }
}

export const deleteProductReview = async (req, res) => {
    try {
        const { reviewId } = req.params;
        const userId = req.user._id;
        const { productId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(reviewId)) return errorHandle(res, 400, 'Invalid Review ID')


        const product = await productModel.findById(productId);
        if (!product) return errorHandle(res, 404, "Product not found")
        const review = await productReviewModel.findById(reviewId);
        if (!review) return errorHandle(res, 404, "Comment Not Found");

        if (review.buyer.toString() !== userId.toString()) {
            return errorHandle(res, 403, "You are not allowed to delete this comment");
        }

        await productReviewModel.findByIdAndDelete(reviewId);
        return res.status(200).json({
            message: "Comment Deleted Successfully"
        })
    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, 'Internal Server Error');
    }
}

export const replySellerToReview = async (req, res) => {
    try {
        const { reviewId } = req.params;
        const sellerId = req.seller._id;
        const { productId } = req.params;
        const { message } = req.body;

        if (!reviewId || !productId) return errorHandle(res, 400, 'Require IDs')
        if (!message || message.trim() === "") return errorHandle(res, 400, "Reply message is required");
        if (!mongoose.Types.ObjectId.isValid(productId)) return errorHandle(res, 400, 'Invalid Product ID');
        if (!mongoose.Types.ObjectId.isValid(reviewId)) return errorHandle(res, 400, 'Invalid Review ID');

        const product = await productModel.findById(productId);
        if (!product) return errorHandle(res, 404, "product not found")

        const review = await productReviewModel.findById(reviewId);
        if (!review) return errorHandle(res, 404, "Review not found");

        if (sellerId.toString() !== product.seller.toString()) return errorHandle(res, 403, "Only Seller Can Reply the Review Message")
        if (review.product.toString() !== product._id.toString()) return errorHandle(res, 403, "Product Id Not Matches")

        review.sellerReply = {
            message, repliedAt: new Date()
        }

        await review.save();

        return res.status(200).json({
            message: "Reply Added Successfully"
        })

    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, 'Internal Server Error');
    }
}