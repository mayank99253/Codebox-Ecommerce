// models/productReview.model.js
import mongoose from "mongoose";

const productReviewSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "product",
      required: true,
    },
    buyer: {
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
    comment: {
      type: String,
      trim: true,
    },
    sellerReply: {
      message: { type: String, trim: true, maxlength: 500 },
      repliedAt: { type: Date }
    },
    isEdited: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

export const productReviewModel = mongoose.model("productReview", productReviewSchema);