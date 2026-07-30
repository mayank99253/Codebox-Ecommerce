import { errorHandle } from "../errors/errorHandle.js";
import { sellerModel } from "../models/seller.model.js";

export const sellerMiddleware = async (req , res , next) => {
    try {
        const user = req.user;

        if(!user.emailVerified || !user.role === "seller") return errorHandle(res, 401 , "Unauthorized Access");

        const seller = await sellerModel.findOne({
            seller :user._id
        });
        if(!seller) return errorHandle(res, 404, "Seller Not Found");
        req.seller = seller;
        next()
    } catch (error) {
        return errorHandle(res , 500 ,"Internal Server Error")
    }
}