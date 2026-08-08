import mongoose from "mongoose";
import { errorHandle } from "../errors/errorHandle.js"
import { packageModel } from "../models/package.model.js";
import { productModel } from "../models/product.model.js"
import { getUSDConvertedAmount } from "../services/CurrencyConversition.service.js";

export const addProductInPackage = async (req, res) => {
    try {
        const userId = req.user._id;
        const { productId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(productId)) return errorHandle(res, 400, 'Invalid Product ID');

        const product = await productModel.findById(productId).populate({
            path: 'seller',
            select: 'id',
            populate: {
                path: "seller",
                select: 'id'
            }
        })
        if (!product) return errorHandle(res, 404, 'Product not found');

        const sellerId = product.seller.seller._id;
    if(userId.toString() === sellerId.toString()) return errorHandle(res, 400 , "Seller can't add own Products in Package")
        
        if (product.hasVariants === false) return errorHandle(res, 404, 'Product has no Variant');

        // current price of the product in USD
        const amount = await getUSDConvertedAmount(product.price.amount, product.price.currency);

        let packagProd = await packageModel.findOne({ user: userId });

        if (!packagProd) {
            packagProd = await packageModel.create({
                user: userId,
                items: [{ product: productId }],
                totalPrice: {
                    amount: Math.round(amount),
                    currency: 'INR'
                }
            });
        } else {
            // validate if the product already exists in the package
            if (packagProd.items.some(item => item.product.toString() === productId)) {
                return errorHandle(res, 400, 'Product already exists in the package');
            }

            packagProd.items.push({ product: productId });
            packagProd.totalPrice.amount = Math.round(amount + packagProd.totalPrice.amount);
            await packagProd.save();
        }


        return res.status(200).json({
            message: "Product added in to the Package",
            package: packagProd
        });

    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, 'Internal Server Error');
    }
}
export const removeProductFromPackage = async (req, res) => {
    try {
        const { productId } = req.params;
        const userId = req.user._id;

        const userPackage = await packageModel.findOneAndUpdate(
            { user: userId },
            { $pull: { items: { product: productId } } },
            { new: true }
        );

        if (!userPackage) {
            return errorHandle(res, 404, 'Package Not Found')
        }

        // recalculate totalPrice after removal
        const populatedPackage = await packageModel
            .findById(userPackage._id)
            .populate('items.product');

        let total = 0;
        populatedPackage.items.forEach(item => {
            total += item.product.price * item.quantity;
        });

        populatedPackage.totalPrice.amount = total;
        await populatedPackage.save();

        res.status(200).json({ message: "Product removed", package: populatedPackage });
    } catch (error) {
        return errorHandle(res, 500, 'Internal Server Error')
    }
};
export const getPackage = async (req, res) => {
    try {
        const userId = req.user._id;
        const packagProd = await packageModel.findOne({ user: userId }).populate({
            path: 'items',
            populate: {
                path: 'product',
                select: 'title price hasVariants seller description coverImage category',
                populate: {
                    path: 'seller',
                    select: 'brandName profileImage'
                }
            }

        });

        res.status(200).json({
            message: "Package retrieved successfully",
            package: packagProd === null ? { items: [], totalPrice: [{ amount: 0, currency: 'USD' }] } : packagProd
        });
    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, 'Internal Server Error');
    }
}