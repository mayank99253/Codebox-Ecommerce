import { errorHandle } from "../errors/errorHandle.js";
import { productModel } from "../models/product.model.js";
import { variantModel } from "../models/variant.model.js";

export const getProductById = async (req, res) => {
    try {
        const {productId} = req.params;

        const product = await productModel.findById(productId).populate('seller');
        if(!product) return errorHandle(res, 404 ,"Product not Found")
        const variant = await variantModel.findOne({product : productId});
        if(!variant) return errorHandle(res, 404 , "Variant Does not Exist")
        
        const fullProduct = [product , variant]

        return res.status(200).json({
            message : "Product Fetch Successfully",
            fullProduct
        })

    } catch (error) {
        console.error(error);
        return errorHandle(res , 500 , 'Internal Server Error')
    }
}

export const getAllProduct = async (req, res) => {
    try {
        const products = await productModel.find({hasVariants : true})

        const variantProduct = await Promise.all(
            products.map(async (product) => {
                const variant = await variantModel.findOne({ product: product._id }).populate('product seller')
                return variant || null;
            })
        );

        const filtered = variantProduct.filter(Boolean);

        return res.status(200).json({
            message: "Fetch All Product",
            variantProduct: filtered,
            count: filtered.length
        });
    } catch (error) {
        console.error(error);
        return errorHandle(res, 500, "Internal Server Error");
    }
};