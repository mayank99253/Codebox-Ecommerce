import express from 'express'
import { createVariant, getVariantProduct, uploadDemoVideo} from "../controllers/variant.controller.js" 
import { protectedRoute } from '../middlewares/auth.middleware.js'
import { sellerMiddleware } from '../middlewares/seller.middleware.js'
import { upload, uploadVideo } from '../config/multer.js'

export const variantRouter = express.Router() 

variantRouter.use(protectedRoute , sellerMiddleware);

variantRouter.post('/upload-video/:productId' ,uploadVideo.single('video'),uploadDemoVideo)
variantRouter.post('/add-variant/:productId' ,upload.array('images',5), createVariant)

variantRouter.get('/variant-product' , getVariantProduct)