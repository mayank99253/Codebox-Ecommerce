// features/review/service/review.api.js
import { AxiosInstance } from "../../../lib/axios.js";

export const addStoreReview = async (sellerId, rating ,  review) => {
    try {
        const res = await AxiosInstance.post(`/store/review/v1/add-review/${sellerId}`, {rating, review});
        return res.data;
    } catch (error) {
        throw error.response?.data?.message || 'Failed To Add Review';
    }
}

export const getAllStoreReview = async (sellerId) => {
    try {
        const res = await AxiosInstance.get(`/store/review/v1/get-review/${sellerId}`);
        return res.data;
    } catch (error) {
        throw error.response?.data?.message || 'Failed To Load Reviews';
    }
}

export const deleteStoreReview = async (sellerId, reviewId) => {
    try {
        const res = await AxiosInstance.delete(`/store/review/v1/${sellerId}/${reviewId}`);
        return res.data;
    } catch (error) {
        throw error.response?.data?.message || 'Failed To Delete Review';
    }
}

export const replySellerToReview = async (reviewId, message) => {
    try {
        const res = await AxiosInstance.post(`/store/review/v1/${reviewId}/reply`, {message});
        return res.data;
    } catch (error) {
        throw error.response?.data?.message || 'Failed To Reply To Reviewer';
    }
}   