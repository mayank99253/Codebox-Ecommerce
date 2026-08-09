// features/review/hook/useReview.js
import { useDispatch } from "react-redux"
import {
    setProductReviews, setReviewsLoading, setReviewError,
    setAddReviewLoading, setDeleteReviewLoading,
} from '../state/productReview.slice.js'
import { addProductReview, getAllProductReview, deleteProductReview, replySellerToReview } from "../services/productReview.api.js"
import { toast } from "react-hot-toast"
import { useCallback } from "react"

export const useProductReview = () => {
    const dispatch = useDispatch();

    const handleGetAllProductReview = useCallback(async (productId) => {
        try {
            dispatch(setReviewsLoading(true));
            dispatch(setReviewError(null));
            const data = await getAllProductReview(productId);
            dispatch(setProductReviews([...data.reviews]));
            return data.message;
        } catch (error) {
            dispatch(setReviewError(error));
        } finally {
            dispatch(setReviewsLoading(false))
        }
    }, [dispatch])

    const handleAddProductReview = async (productId, comment , rating) => {
        try {
            dispatch(setAddReviewLoading(true));
            dispatch(setReviewError(null));
            const data = await addProductReview(productId, comment , rating);
            await handleGetAllProductReview(productId)
            toast.success(data.message);
            return data.message;
        } catch (error) {
            dispatch(setReviewError(error));
            toast.error(error);
        } finally {
            dispatch(setAddReviewLoading(false))
        }
    }

    const handleDeleteProductReview = async (productId, reviewId) => {
        try {
            dispatch(setDeleteReviewLoading(true));
            dispatch(setReviewError(null));
            const data = await deleteProductReview(productId, reviewId);
            toast.success(data.message);
            await handleGetAllProductReview(productId)
            return data.message;
        } catch (error) {
            dispatch(setReviewError(error));
            toast.error(error);
        } finally {
            dispatch(setDeleteReviewLoading(false))
        }
    }
    const handleReplySellerToReview= async (productId, reviewId, payload) => {
        try {
            dispatch(setDeleteReviewLoading(true));
            dispatch(setReviewError(null));
            const data = await replySellerToReview(productId, reviewId, payload);
            await handleGetAllProductReview(productId)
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
        handleGetAllProductReview,
        handleAddProductReview,
        handleDeleteProductReview,
        handleReplySellerToReview,
    }
}