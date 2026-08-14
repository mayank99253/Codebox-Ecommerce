// create your server
import express from "express"
import cookieParser from "cookie-parser"
import morgan from "morgan"
import cors from "cors"
import passport from "passport"
import {Strategy as GoogleStrategy} from 'passport-google-oauth20'
import {Strategy as FacebookStrategy} from 'passport-facebook'
import { ENV } from "./config/env.js";
import { authRouter } from "./routes/auth.route.js";
import { sellerRouter } from "./routes/seller.route.js";
import { productRouter } from "./routes/product.route.js";
import { variantRouter } from "./routes/variant.route.js";
import { featureRouter } from "./routes/feature.route.js";
import { packageRouter } from "./routes/package.route.js";
import { orderRouter } from "./routes/order.route.js";
import { profileRouter} from "./routes/profile.route.js";
import { handleWebhook } from "./controllers/order.controller.js";
import { productReviewRouter } from "./routes/productReview.route.js"
import { storeReviewRouter } from "./routes/storeReview.route.js"
import { purchaseHistoryRouter } from "./routes/purchaseHistory.route.js"
import { storageRouter } from "./routes/storage.route.js"

export const app = express()

app.use(passport.initialize())
passport.use(new GoogleStrategy({
    clientID: ENV.GOOGLE_CLIENT_ID,
    clientSecret :ENV.GOOGLE_CLIENT_SECRET,
    callbackURL : '/api/auth/v1/google/callback'
},(accessToken, refreshToken, profile, done) =>{
    return done(null, profile)
}))

passport.use(new FacebookStrategy({
    clientID: ENV.FACEBOOK_APP_ID,
    clientSecret: ENV.FACEBOOK_APP_SECRET,
    callbackURL: "http://localhost:3000/api/auth/v1/facebook/callback",
    profileFields: ["id", "displayName", "emails", "name"]
  },
  function(accessToken, refreshToken, profile, cb) {
    return cb(null , profile)
  }
));

// app.js mein, express.json() se PEHLE:
app.use(
  "/api/orders/webhook",
  express.raw({ type: "application/json" }),
  handleWebhook // ya direct controller
);
app.use(express.json({limit: '50mb'})); // help to recieve the input from body
app.use(cookieParser())
app.use(morgan('dev'))

app.use(cors({
    origin: ["http://localhost:5173", "https://codebox-ecommerce.vercel.app"],
    credentials: true,
    methods: ["POST", 'GET', 'PATCH', 'DELETE'],
    allowedHeaders : ['Content-Type', 'Authorization', 'X-Requested-With']
}))

app.use("/api/auth/v1", authRouter);
app.use("/api/seller/v1", sellerRouter);
app.use("/api/product/v1", productRouter);
app.use("/api/variant/v1", variantRouter);
app.use("/api/feature/v1", featureRouter);
app.use("/api/package/v1", packageRouter);
app.use('/api/order/v1' , orderRouter);
app.use('/api/profile/v1' , profileRouter);
app.use('/api/product/review/v1' , productReviewRouter);
app.use('/api/store/review/v1' , storeReviewRouter);
app.use('/api/purchase/history/v1' , purchaseHistoryRouter);
app.use('/api/storage/v1' , storageRouter);

app.get('/',(req, res) =>{res.send("API Successfully")});
