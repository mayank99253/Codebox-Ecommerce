import jwt from "jsonwebtoken"
import { ENV } from "../config/env.js"
import { userModel } from "../models/user.model.js";
import { errorHandle } from "../errors/errorHandle.js";

export const protectedRoute = async (req, res, next) => {
    try {
        const refreshToken  = req.cookies.refreshToken
        if (!refreshToken) return errorHandle(res, 401, "Unauthorized Access Denied")
        const decoded = await jwt.verify(refreshToken, ENV.JWT_SECRET);
        if (!decoded) return errorHandle(res, 401, "Unauthorized Access Denied")
        const user = await userModel.findOne({_id : decoded.userId});
        if (!user) return errorHandle(res, 401, "Unauthorized Access Denied")
        req.user = user
        next()
    } catch (error) {
        console.error(error)
        return errorHandle(res, 500, "Internal Server Error");
    }
}