import dotenv from "dotenv"
dotenv.config()

if(!process.env.PORT) throw new Error("PORT is Unavaliable");
if(!process.env.MONGO_URI) throw new Error("MONGO URI is Unavaliable");
if(!process.env.JWT_SECRET) throw new Error("JWT SECRET  is Unavaliable");

if(!process.env.GOOGLE_CLIENT_SECRET) throw new Error("GOOGLE CLIENT SECRET is Unavaliable");
if(!process.env.GOOGLE_CLIENT_ID) throw new Error("GOOGLE CLIENT ID is Unavaliable");

if(!process.env.FACEBOOK_APP_ID) throw new Error("FACEBOOK APP ID is Unavaliable");
if(!process.env.FACEBOOK_APP_SECRET) throw new Error("FACEBOOK APP SECRET is Unavaliable");

if(!process.env.GOOGLE_NODEMAILER_CLIENT_ID) throw new Error("GOOGLE NODEMAILER CLIENT ID is Unavaliable");
if(!process.env.GOOGLE_NODEMAILER_SECRET) throw new Error("GOOGLE NODEMAILER SECRET is Unavaliable");
if(!process.env.GOOGLE_NODEMAILER_REFRESH_TOKEN) throw new Error("GOOGLE NODEMAILER REFRESH TOKEN is Unavaliable");
if(!process.env.GOOGLE_NODEMAILER_USER) throw new Error("GOOGLE NODEMAILER USER is Unavaliable");

if(!process.env.FIREBASE_PROJECT_ID) throw new Error("FIREBASE PROJECT ID is Unavaliable");
if(!process.env.FIREBASE_CLIENT_EMAIL) throw new Error("FIREBASE CLIENT EMAIL is Unavaliable");
if(!process.env.FIREBASE_PRIVATE_KEY) throw new Error("FIREBASE PRIVATE KEY is Unavaliable");

if(!process.env.IMAGEKIT_PRIVATE_KEY) throw new Error("IMAGEKIT PRIVATE KEY is Unavaliable");

if(!process.env.CURRENCY_FREAKS_API_KEY) throw new Error("CURRENCY FREAKS API KEY is Unavaliable");

if(!process.env.RAZORPAY_API_KEY) throw new Error("RAZORPAY API KEY is Unavaliable");
if(!process.env.RAZORPAY_API_SECRET) throw new Error("RAZORPAY API SECRET is Unavaliable");
if(!process.env.RAZORPAY_WEBHOOK_SECRET) throw new Error("RAZORPAY WEBHOOK SECRET is Unavaliable");

if(!process.env.B2_KEY_ID) throw new Error("B2 KEY ID is Unavaliable");
if(!process.env.B2_APPLICATION_KEY) throw new Error("B2 APPLICATION KEY is Unavaliable");
if(!process.env.B2_KEY_NAME) throw new Error("B2 KEY NAME is Unavaliable");
if(!process.env.B2_BUCKET_NAME) throw new Error("B2 BUCKET NAME is Unavaliable");
if(!process.env.B2_BUCKET_ENDPOINT) throw new Error("B2 BUCKET ENDPOINT is Unavaliable");

export const ENV = {
    PORT : process.env.PORT,
    MONGO_URI : process.env.MONGO_URI,
    JWT_SECRET : process.env.JWT_SECRET,
    // continue with google credentials
    GOOGLE_CLIENT_SECRET : process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_CLIENT_ID : process.env.GOOGLE_CLIENT_ID,
    // continue with facebook credientials
    FACEBOOK_APP_ID : process.env.FACEBOOK_APP_ID,
    FACEBOOK_APP_SECRET : process.env.FACEBOOK_APP_SECRET,
    // Nodemailer credentials
    GOOGLE_NODEMAILER_CLIENT_ID : process.env.GOOGLE_NODEMAILER_CLIENT_ID,
    GOOGLE_NODEMAILER_SECRET : process.env.GOOGLE_NODEMAILER_SECRET,
    GOOGLE_NODEMAILER_REFRESH_TOKEN : process.env.GOOGLE_NODEMAILER_REFRESH_TOKEN,
    GOOGLE_NODEMAILER_USER : process.env.GOOGLE_NODEMAILER_USER,
    // Firebase Credentials
    FIREBASE_PROJECT_ID : process.env.FIREBASE_PROJECT_ID,
    FIREBASE_CLIENT_EMAIL : process.env.FIREBASE_CLIENT_EMAIL,
    FIREBASE_PRIVATE_KEY : process.env.FIREBASE_PRIVATE_KEY,
    // ImageKit Credentials 
    IMAGEKIT_PRIVATE_KEY :process.env.IMAGEKIT_PRIVATE_KEY,
    // Currency Freaks API Key
    CURRENCY_FREAKS_API_KEY : process.env.CURRENCY_FREAKS_API_KEY,
    //Razorpay Credentials
    RAZORPAY_API_KEY : process.env.RAZORPAY_API_KEY,
    RAZORPAY_API_SECRET : process.env.RAZORPAY_API_SECRET,
    RAZORPAY_WEBHOOK_SECRET : process.env.RAZORPAY_WEBHOOK_SECRET,

    //BLACKBLAZE Credentials
    B2_KEY_ID : process.env.B2_KEY_ID,
    B2_KEY_NAME : process.env.B2_KEY_NAME,
    B2_APPLICATION_KEY : process.env.B2_APPLICATION_KEY,
    B2_BUCKET_NAME : process.env.B2_BUCKET_NAME,
    B2_BUCKET_ENDPOINT : process.env.B2_BUCKET_ENDPOINT,

}