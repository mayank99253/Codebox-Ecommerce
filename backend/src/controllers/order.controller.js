import { CURRENCY } from "../config/currency.js";
import { ENV } from "../config/env.js";
import { razorpayInstance } from "../config/razorpay.js";
import { errorHandle } from "../errors/errorHandle.js";
import { orderModel } from "../models/order.model.js";
import { productModel } from "../models/product.model.js"
import {packageModel} from "../models/package.model.js"
import crypto from "crypto"
import { purchaseHistoryModel } from "../models/purchaseHistory.model.js";

export const createOrder = async (req, res) => {
  try {
    const { productId } = req.body;
    const buyerId = req.user._id;

    const product = await productModel.findById(productId).populate({
      path: 'seller',
      select: 'id',
      populate: {
        path: "seller",
        select: 'id'
      }
    });
    if (!product) return errorHandle(res, 404, "Product not found");

    const sellerUserId = product.seller.seller._id;
    if (sellerUserId.toString() === buyerId.toString()) return errorHandle(res, 400, "Seller can't buy own Products");

    const existingOrder = await orderModel.findOne({
      buyer: buyerId,
      'items.product': product._id,
      status: { $in: ['paid', 'created'] }
    });

    if (existingOrder) {
      if (existingOrder.status === 'paid') {
        return errorHandle(res, 400, "You already own this product");
      }
      // status === 'created' → pending order, reuse it
      return res.status(200).json({
        success: true,
        orderId: existingOrder.razorpayOrderId,
        currency: existingOrder.currency,
        amount: existingOrder.amount,
        key: ENV.RAZORPAY_API_KEY
      });
    }

    const amountInSmallestUnit = product.price.amount * 100;

    const razorpayOrder = await razorpayInstance.orders.create({
      amount: amountInSmallestUnit,
      currency: CURRENCY,
      receipt: `receipt_${Date.now()}`,
    });

    let newOrder;
    try {
      newOrder = await orderModel.create({
        buyer: buyerId,
        items: [{
          product: product._id,
          price: product.price.amount,
          quantity: 1
        }],
        amount: amountInSmallestUnit,
        currency: CURRENCY,
        razorpayOrderId: razorpayOrder.id,
        status: "created",
        expiresAt: new Date(Date.now() + 60 * 60 * 1000) // 1 hour
      });
    } catch (dbError) {
      console.error("DB save failed for razorpay order:", razorpayOrder.id, dbError);
      return res.status(500).json({ success: false, message: "Order creation failed, please retry" });
    }

    return res.status(201).json({
      success: true,
      orderId: razorpayOrder.id,
      currency: razorpayOrder.currency,
      amount: razorpayOrder.amount,
      key: ENV.RAZORPAY_API_KEY
    });

  } catch (error) {
    console.error(error);
    return errorHandle(res, 500, 'Internal Server Error');
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const generatedSignature = crypto
      .createHmac('sha256', ENV.RAZORPAY_API_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (generatedSignature !== razorpay_signature) return errorHandle(res, 400, 'Invalid signature, payment verification failed');

    const order = await orderModel.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id }, {
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
      status: "paid",
      expiresAt: new Date(Date.now() + 6 * 30 * 24 * 60 * 60 * 1000) // ~6 months
    }, { returnDocument: 'after' }
    ).populate('items.product', 'title')

    if (!order || order.status !== "paid") return errorHandle(res, 404, "Order Not Found Or Not Found Yet");

    // remove the product from the package 
     await packageModel.updateOne(
      { user: order.buyer },
      { $pull: { items: { product: { $in: order.items.map(i => i.product) } } } }
    );

    console.log(order)
        const historyDocs = order.items.map((item) => ({
        buyer: order.buyer,
        order: order._id,
        product: item.product._id,
        title: item.product.title,
        price: item.price,
        quantity: item.quantity,
        amount: item.price * item.quantity,
        currency: order.currency,
        razorpayPaymentId: order.razorpayPaymentId,
        purchasedAt: order.updatedAt, // jab status 'paid' hua tha
    }));

    // insertMany — ek hi DB call me saare items save honge (fast)
    const savedHistory = await purchaseHistoryModel.insertMany(historyDocs);
    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      order
    })
  } catch (error) {
    console.error(error);
    return errorHandle(res, 500, "Internal Server Error");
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
    const userId = req.user._id;
    const orders = await orderModel.find({
      buyer: userId
    }).populate({
      path: 'items.product',
      select: 'price title description coverImage',
      populate: {
        path: 'seller',
        select: 'brandName profileImage description'
      }
    });

    return res.status(200).json({
      message: "Order Fetch Successfully",
      orders
    });
  } catch (error) {
    console.error(error);
    return errorHandle(res, 500, 'Internal Server Error');
  }
};

export const checkoutCart = async (req, res) => {
  try {
    const buyerId = req.user._id;

    // 1. fetch cart
    const userPackage = await packageModel
      .findOne({ user: buyerId })
      .populate('items.product');

    if (!userPackage || userPackage.items.length === 0) {
      return errorHandle(res, 400, "Cart is empty");
    }

    // 2. filter out already-purchased products
    const productIds = userPackage.items.map(item => item.product._id);

    const alreadyPaidOrders = await orderModel.find({
      buyer: buyerId,
      'items.product': { $in: productIds },
      status: 'paid'
    });

    const purchasedProductIds = new Set();
    alreadyPaidOrders.forEach(order => {
      order.items.forEach(item => purchasedProductIds.add(item.product.toString()));
    });

    const purchasableItems = userPackage.items.filter(
      item => !purchasedProductIds.has(item.product._id.toString())
    );

    if (purchasableItems.length === 0) {
      return errorHandle(res, 400, "You already own all products in your cart");
    }

    // 3. check for existing pending checkout order with SAME set of products
    // (simplified: check if a 'created' order already covers exactly these products)
    const existingOrder = await orderModel.findOne({
      buyer: buyerId,
      status: 'created',
      'items.product': { $all: purchasableItems.map(i => i.product._id) }
    });

    if (existingOrder && existingOrder.items.length === purchasableItems.length) {
      return res.status(200).json({
        success: true,
        orderId: existingOrder.razorpayOrderId,
        currency: existingOrder.currency,
        amount: existingOrder.amount,
        key: ENV.RAZORPAY_API_KEY
      });
    }

    // 4. build items with CURRENT price (don't trust cart's stored price)
    const orderItems = purchasableItems.map(item => ({
      product: item.product._id,
      price: item.product.price.amount,
      quantity: item.quantity
    }));

    // 5. calculate total
    const totalAmount = orderItems.reduce(
      (sum, item) => sum + (item.price * item.quantity), 0
    );
    const amountInSmallestUnit = totalAmount * 100;

    // 6. create razorpay order
    const razorpayOrder = await razorpayInstance.orders.create({
      amount: amountInSmallestUnit,
      currency: CURRENCY,
      receipt: `receipt_${Date.now()}`,
    });

    // 7. save order in DB
    let newOrder;
    try {
      newOrder = await orderModel.create({
        buyer: buyerId,
        items: orderItems,
        amount: amountInSmallestUnit,
        currency: CURRENCY,
        razorpayOrderId: razorpayOrder.id,
        status: "created",
        expiresAt: new Date(Date.now() + 60 * 60 * 1000) // 1 hour
      });
    } catch (dbError) {
      console.error("DB save failed for razorpay order:", razorpayOrder.id, dbError);
      return res.status(500).json({ success: false, message: "Order creation failed, please retry" });
    }

    return res.status(201).json({
      success: true,
      orderId: razorpayOrder.id,
      currency: razorpayOrder.currency,
      amount: razorpayOrder.amount,
      key: ENV.RAZORPAY_API_KEY
    });

  } catch (error) {
    console.error(error);
    return errorHandle(res, 500, 'Internal Server Error');
  }
};
