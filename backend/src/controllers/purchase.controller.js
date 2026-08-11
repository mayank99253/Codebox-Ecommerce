import { errorHandle } from "../errors/errorHandle.js"
import { purchaseHistoryModel } from "../models/purchaseHistory.model.js";

export const getPurchaseHistory = async (req, res) => {
    try {
        const userId =req.user._id;
        const purchaseHistory = await purchaseHistoryModel.find({
            buyer: userId
        }).populate({
            path : 'product',
            select : 'title description coverImage category',
            populate:{
                path :"seller",
                select : 'brandName profileImage bannerImage'
            }
        })
        return res.status(200).json({
            message : 'Purchase history fetch successfully',
            purchaseHistory : purchaseHistory.length === 0 ? [] : purchaseHistory
        })
    } catch (error) {
        console.error(error)
        return errorHandle(res, 500 ,'Internal Server Error')
    }
}