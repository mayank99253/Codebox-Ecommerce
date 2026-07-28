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
    GOOGLE_CLIENT_SECRET : process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_CLIENT_ID : process.env.GOOGLE_CLIENT_ID,
    FACEBOOK_APP_ID : process.env.FACEBOOK_APP_ID,
    FACEBOOK_APP_SECRET : process.env.FACEBOOK_APP_SECRET

}