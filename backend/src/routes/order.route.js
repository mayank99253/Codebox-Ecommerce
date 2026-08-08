import express from "express";
import {protectedRoute} from "../middlewares/auth.middleware.js"
import { checkoutCart, createOrder ,getAllOrders,verifyPayment } from "../controllers/order.controller.js";

export const orderRouter = express.Router();

orderRouter.use(protectedRoute)
orderRouter.post("/create-order",createOrder)
orderRouter.post("/verify-payment",verifyPayment)
orderRouter.post('/checkout-cart',checkoutCart)

orderRouter.get("/get-all-orders",getAllOrders)