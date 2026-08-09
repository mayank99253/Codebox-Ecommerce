// models/storeReview.model.js
import mongoose from "mongoose";

const storeReviewSchema = new mongoose.Schema(
  {
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "seller",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    review: {
      type: String,
      trim: true,
      maxlength: 1500
    },
    sellerReply: {
      message: { type: String, trim: true, maxlength: 500 },
      repliedAt: { type: Date }
    },
  },
  { timestamps: true }
);

export const storeReviewModel = mongoose.model("storeReview", storeReviewSchema);