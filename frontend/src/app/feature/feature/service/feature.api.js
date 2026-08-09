import { AxiosInstance } from "../../../lib/axios.js";

export const getProductById = async (productId) => {
    try {
        const res = await AxiosInstance.get(`/feature/v1/get-product/${productId}`);
        return res.data;
    } catch (error) {
        throw error.response?.data?.message || 'Failed To Load Product';
    }
}
export const getAllProducts = async () => {
    try {
        const res = await AxiosInstance.get(`/feature/v1/get-all-products`);
        return res.data;
    } catch (error) {
        throw error.response?.data?.message || 'Failed To Load Product';
    }
}
export const getSellerById = async (sellerId) => {
    try {
        const res = await AxiosInstance.get(`/feature/v1/get-seller/${sellerId}`);
        return res.data;
    } catch (error) {
        throw error.response?.data?.message || 'Failed To Load Store';
    }
}