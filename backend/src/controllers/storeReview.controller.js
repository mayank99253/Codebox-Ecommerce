// controllers/storeReview.controller.js
import { storeReviewModel } from "../models/storeReview.model.js";
import { errorHandle } from "../errors/errorHandle.js";
import { sellerModel } from "../models/seller.model.js"
import mongoose from "mongoose";

export const addStoreReview = async (req, res) => {
  try {
    const { sellerId } = req.params;
    const userId = req.user._id;
    const { rating, review } = req.body;

    if (!mongoose.Types.ObjectId.isValid(sellerId)) return errorHandle(res, 400, 'Invalid Product ID')

    const seller = await sellerModel.findById(sellerId)
    if (!seller) return errorHandle(res, 404, "Seller not found")

    if (!rating || rating < 1 || rating > 5) {
      return errorHandle(res, 400, "Rating must be between 1 and 5");
    }

    if (userId.toString() === seller.seller.toString()) {
      return errorHandle(res, 400, "You cannot review your own store");
    }

    const newReview = await storeReviewModel.create({
      seller: seller._id,
      user: userId,
      rating,
      review
    });

    return res.status(201).json({
      message: 'Store Review Added Succesfully'
    });
  } catch (error) {
    console.error(error);
    return errorHandle(res, 500, 'Internal Server Error')
  }
}

export const getAllStoreReview = async (req, res) => {
  try {
    const { sellerId } = req.params;
    if (!sellerId) return errorHandle(res, 400, 'Store ID Required')

    const reviews = await storeReviewModel.find({ seller: sellerId }).populate({
      path: 'user',
      select: 'fullname'
    })
    return res.status(200).json({ message: "Review Fetched Successfully", reviews: reviews });
  } catch (error) {
    console.error(error);
    return errorHandle(res, 500, 'Internal Server Error');
  }
}

export const deleteStoreReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user._id;
    const { sellerId } = req.params;

    const seller = await sellerModel.findById(sellerId)
    if (!seller) return errorHandle(res, 404, "Seller not found")

   const review = await storeReviewModel.findById(reviewId);
if (!review) return errorHandle(res, 404, "Review not found");

if (review.user.toString() !== userId.toString()) {
  return errorHandle(res, 403, "You are not allowed to delete this review");
}

await storeReviewModel.findByIdAndDelete(reviewId);

    return res.status(200).json({ message: "Review deleted successfully" });
  } catch (error) {
    console.error(error);
    return errorHandle(res, 500, 'Internal Server Error');
  }
}

export const replySellerToReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const sellerId = req.seller._id;
    const { message } = req.body;
    
    if (!message || message.trim() === "") {
      return errorHandle(res, 400, "Reply message is required");
    }
    const seller = await sellerModel.findById(sellerId);
    if (!seller) return errorHandle(res, 404, "Seller not found")
      
    const review = await storeReviewModel.findById(reviewId);
    if (!review) {
      return errorHandle(res, 404, "Review not found");
    }
    if (review.seller.toString() !== seller._id.toString()) {
      return errorHandle(res, 403, "You are not allowed to reply to this review");
    }

    review.sellerReply = {
      message,
      repliedAt: new Date()
    };

    await review.save();

    return res
      .status(200)
      .json({
        message: "Reply added successfully"
      });
  } catch (error) {
    console.error(error);
    return errorHandle(res, 500, 'Internal Server Error');
  }
}