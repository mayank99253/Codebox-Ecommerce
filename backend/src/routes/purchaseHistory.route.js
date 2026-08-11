import express from 'express'
import {protectedRoute} from '../middlewares/auth.middleware.js'
import { getPurchaseHistory } from '../controllers/purchase.controller.js'
export const purchaseHistoryRouter = express.Router()

purchaseHistoryRouter.get('/get-purchase-history',protectedRoute, getPurchaseHistory)