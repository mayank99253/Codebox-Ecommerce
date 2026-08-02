import express from 'express'
import { getAllProduct, getProductById } from '../controllers/feature.controller.js'
import { protectedRoute } from '../middlewares/auth.middleware.js'

export const featureRouter = express.Router()

featureRouter.use(protectedRoute)

featureRouter.get('/get-all-products', getAllProduct)
featureRouter.get('/get-product/:productId', getProductById)
