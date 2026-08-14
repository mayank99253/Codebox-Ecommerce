import express from 'express'
import { attachFilesToProduct, getDownloadUrl, getUploadUrl } from '../controllers/strorage.controller.js'
import { sellerMiddleware } from '../middlewares/seller.middleware.js'
import { protectedRoute } from '../middlewares/auth.middleware.js'

export const storageRouter = express.Router()

storageRouter.post("/upload-product", protectedRoute, sellerMiddleware, getUploadUrl)
storageRouter.patch("/:productId/attach-files", protectedRoute, sellerMiddleware,attachFilesToProduct )

storageRouter.post("/download-product", protectedRoute, getDownloadUrl)