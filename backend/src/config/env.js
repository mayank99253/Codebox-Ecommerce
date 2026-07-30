import dotenv from "dotenv"
import { errorHandle } from "../errors/errorHandle.js"
dotenv.config()

if(!process.env.PORT) throw new Error("PORT is Unavaliable")
if(!process.env.MONGO_URI) throw new Error("MONGO URI is Unavaliable")
if(!process.env.JWT_SECRET) throw new Error("JWT SECRET  is Unavaliable")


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

}