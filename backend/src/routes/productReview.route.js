import express from "express"
import { addProductReview, deleteProductReview, getAllProductReview, replySellerToReview } from "../controllers/productReview.controller.js"
import { sellerMiddleware } from "../middlewares/seller.middleware.js"
import { protectedRoute } from "../middlewares/auth.middleware.js"

export const productReviewRouter = express.Router()
productReviewRouter.use(protectedRoute)
productReviewRouter.get('/get-review/:productId' , getAllProductReview)
productReviewRouter.delete("/:productId/:reviewId", deleteProductReview);
productReviewRouter.post('/add-review/:productId' , addProductReview)

productReviewRouter.use(sellerMiddleware)

productReviewRouter.post("/:productId/:reviewId/reply", replySellerToReview);
