// features/review/hook/useReview.js
import { useDispatch } from "react-redux"
import {setAddReviewLoading, setDeleteReviewLoading, setReviewError, setReviewsLoading, setStoreReviews} from '../state/storeReview.slice.js'
import { replySellerToReview, getAllStoreReview, addStoreReview, deleteStoreReview } from "../services/storeReview.api.js"
import { toast } from "react-hot-toast"
import { useCallback } from "react"

export const useStoreReview = () => {
    const dispatch = useDispatch();

    const handleGetAllStoreReview = useCallback(async (sellerId) => {
        try {
            dispatch(setReviewsLoading(true));
            dispatch(setReviewError(null));
            const data = await getAllStoreReview(sellerId);
            dispatch(setStoreReviews([...data.reviews]));
            return data.message;
        } catch (error) {
            dispatch(setReviewError(error));
        } finally {
            dispatch(setReviewsLoading(false))
        }
    }, [dispatch])

    const handleAddStoreReview = async (sellerId, comment, rating) => {
        try {
            dispatch(setAddReviewLoading(true));
            dispatch(setReviewError(null));
            const data = await addStoreReview(sellerId, rating, comment);
            await handleGetAllStoreReview(sellerId)
            toast.success(data.message);
            return data.message;
        } catch (error) {
            dispatch(setReviewError(error));
            toast.error(error);
        } finally {
            dispatch(setAddReviewLoading(false))
        }
    }

    const handleDeleteStoreReview = async (sellerId, reviewId) => {
        try {
            dispatch(setDeleteReviewLoading(true));
            dispatch(setReviewError(null));
            const data = await deleteStoreReview(sellerId, reviewId);
            toast.success(data.message);
            await handleGetAllStoreReview(sellerId)
            return data.message;
        } catch (error) {
            dispatch(setReviewError(error));
            toast.error(error);
        } finally {
            dispatch(setDeleteReviewLoading(false))
        }
    }
    const handleReplySellerToReview = async (sellerId, reviewId, payload) => {
        try {
            dispatch(setDeleteReviewLoading(true));
            dispatch(setReviewError(null));
            const data = await replySellerToReview(reviewId, payload);
            await handleGetAllStoreReview(sellerId)
            toast.success(data.message);
            return data.message;
        } catch (error) {
            dispatch(setReviewError(error));
            toast.error(error);
        } finally {
            dispatch(setDeleteReviewLoading(false))
        }
    }

    return {
        handleGetAllStoreReview,
        handleAddStoreReview,
        handleDeleteStoreReview,
        handleReplySellerToReview,
    }
}