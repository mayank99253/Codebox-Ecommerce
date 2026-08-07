import { CURRENCY } from "../config/currency.js";
import { ENV } from "../config/env.js";
import { razorpayInstance } from "../config/razorpay.js";
import { errorHandle } from "../errors/errorHandle.js";
import { orderModel } from "../models/order.model.js";
import { productModel } from "../models/product.model.js"
import crypto from "crypto"

export const createOrder = async (req, res) => {
    try {
        const { productId } = req.body;
        const buyerId = req.user._id;

        const product = await productModel.findById(productId);
        if (!product) return errorHandle(res, 404, "Product not found");

        const amountInSmallestUnit = product.price.amount * 100 // price in the paisee , razorpay accept smallest unit of currency

        // this create the order on the side of the Razorpay server
        const razorpayOrder = await razorpayInstance.orders.create({
            amount: amountInSmallestUnit,
            currency: CURRENCY,
            receipt: `receipt_${Date.now()}`,
        });

        let newOrder;
        try {
            newOrder = await orderModel.create({
                buyer: buyerId,
                product: product._id,
                amount: amountInSmallestUnit,
                currency: CURRENCY,
                razorpayOrderId: razorpayOrder.id,
                status: "created",
            });
        } catch (dbError) {
            // Razorpay order ban chuka hai, DB save fail hua — orphan case
            console.error("DB save failed for razorpay order:", razorpayOrder.id, dbError);
            return res.status(500).json({ success: false, message: "Order creation failed, please retry" });
        }

        return res.status(201).json({
          success : true,
            orderId: razorpayOrder.id,
            currency: razorpayOrder.currency,
            amount: razorpayOrder.amount,
            key : ENV.RAZORPAY_API_KEY
        })

    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, 'Internal Server Error');
    }
}

export const verifyPayment = async (req, res) => {
    try {
        const { razorpay_order_id , razorpay_payment_id , razorpay_signature} = req.body;

        const generatedSignature = crypto
        .createHmac('sha256',ENV.RAZORPAY_API_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

        if(generatedSignature !== razorpay_signature) return errorHandle(res, 400, 'Invalid signature, payment verification failed');

        const order = await orderModel.findOneAndUpdate(
            { razorpayOrderId : razorpay_order_id },{
                razorpayPaymentId : razorpay_payment_id,
                razorpaySignature : razorpay_signature,
                status :"paid",
            },{ returnDocument: 'after' }
        );

        if(!order) return errorHandle(res , 404 , "Order Not Found");

        return res.status(200).json({
          success: true ,
            message :  "Payment verified successfully",
            order
        })
    } catch (error) {
        console.error(error);
        return errorHandle(res, 500 , "Internal Server Error");
    }
}
export const handleWebhook = async (req, res) => {
  try {
    const webhookSignature = req.headers["x-razorpay-signature"];

    const expectedSignature = crypto
      .createHmac("sha256", ENV.RAZORPAY_WEBHOOK_SECRET)
      .update(req.body) // raw buffer, JSON.stringify mat karo
      .digest("hex");

    if (expectedSignature !== webhookSignature) {
      return res.status(400).json({ success: false, message: "Invalid webhook signature" });
    }

    const event = JSON.parse(req.body); // ab manually parse karo

    if (event.event === "payment.captured") {
      const paymentEntity = event.payload.payment.entity;

      await orderModel.findOneAndUpdate(
        { razorpayOrderId: paymentEntity.order_id },
        {
          razorpayPaymentId: paymentEntity.id,
          status: "paid",
        }
      );
    }

    if (event.event === "payment.failed") {
      const paymentEntity = event.payload.payment.entity;

      await orderModel.findOneAndUpdate(
        { razorpayOrderId: paymentEntity.order_id },
        { status: "failed" }
      );
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const userId= req.user._id;
    const order = await orderModel.find({
      buyer : userId
    })

    return res.status(200).json({
      message : "Order Fetch Successfully",
      order
    })
  } catch (error) {
    console.error(error);
    return errorHandle(res, 500 ,'Internal Server Error');
  }
}