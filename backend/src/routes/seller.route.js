import express from "express"
import { protectedRoute } from "../middlewares/auth.middleware.js"
import { becomeSeller, sendEmailOtp, verifyEmail } from "../controllers/seller.controller.js"
import { upload } from "../config/multer.js"
import { sellerMiddleware } from "../middlewares/seller.middleware.js"

export const sellerRouter = express.Router()
sellerRouter.use(protectedRoute)

sellerRouter.post('/become-seller/verify-email', sendEmailOtp);
sellerRouter.post('/become-seller/verify-otp', verifyEmail);
sellerRouter.post('/become-seller/register', upload.fields([
    { name: 'profileImageBuffer', maxCount: 1 },
    { name: 'bannerImageBuffer', maxCount: 1 }]), becomeSeller);

sellerRouter.get('/get-seller', sellerMiddleware, (req, res) => { res.status(200).json(req.seller) })