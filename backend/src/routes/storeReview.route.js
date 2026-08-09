import express from "express"
import { sellerMiddleware } from "../middlewares/seller.middleware.js"
import { addStoreReview, deleteStoreReview, getAllStoreReview, replySellerToReview } from "../controllers/storeReview.controller.js"
import { protectedRoute } from "../middlewares/auth.middleware.js"

export const storeReviewRouter = express.Router()
storeReviewRouter.use(protectedRoute)
storeReviewRouter.use(sellerMiddleware)

storeReviewRouter.post('/add-review/:sellerId' , addStoreReview);
storeReviewRouter.get('/get-review/:sellerId' , getAllStoreReview);
storeReviewRouter.delete("/:sellerId/:reviewId", deleteStoreReview);

storeReviewRouter.post("/:reviewId/reply", replySellerToReview);
