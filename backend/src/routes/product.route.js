import express from "express"
import { protectedRoute } from "../middlewares/auth.middleware.js"
import { upload } from "../config/multer.js"
import { sellerMiddleware } from "../middlewares/seller.middleware.js"
import { createProduct ,getAllProduct } from "../controllers/product.controller.js"

export const productRouter= express.Router()

productRouter.use(protectedRoute);
productRouter.use(sellerMiddleware);

productRouter.post("/create-product",upload.single('coverImageFile'), createProduct);
productRouter.get("/all-product", getAllProduct);
