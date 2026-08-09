// features/review/service/review.api.js
import { AxiosInstance } from "../../../lib/axios.js";

export const addProductReview = async (productId, comment ,  rating) => {
    try {
        const res = await AxiosInstance.post(`/product/review/v1/add-review/${productId}`, {comment , rating});
        return res.data;
    } catch (error) {
        throw error.response?.data?.message || 'Failed To Add Review';
    }
}

export const getAllProductReview = async (productId) => {
    try {
        const res = await AxiosInstance.get(`/product/review/v1/get-review/${productId}`);
        return res.data;
    } catch (error) {
        throw error.response?.data?.message || 'Failed To Load Reviews';
    }
}

export const deleteProductReview = async (productId, reviewId) => {
    try {
        const res = await AxiosInstance.delete(`/product/review/v1/${productId}/${reviewId}`);
        return res.data;
    } catch (error) {
        throw error.response?.data?.message || 'Failed To Delete Review';
    }
}

export const replySellerToReview = async (productId, reviewId, message) => {
    try {
        const res = await AxiosInstance.post(`/product/review/v1/${productId}/${reviewId}/reply`, {message});
        return res.data;
    } catch (error) {
        throw error.response?.data?.message || 'Failed To Reply To Reviewer';
    }
}