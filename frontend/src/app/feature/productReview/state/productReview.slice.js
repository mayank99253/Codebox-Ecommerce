// features/review/state/review.slice.js
import { createSlice } from "@reduxjs/toolkit";

const productReviewSlice = createSlice({
    name: 'productReview',
    initialState: {
        productReviews: [],
        reviewsLoading: false,
        reviewError: null,

        addReviewLoading: false,
        deleteReviewLoading: false,
    },
    reducers: {
        setProductReviews(state, action) {
            state.productReviews = action.payload;
        },
        setReviewsLoading(state, action) {
            state.reviewsLoading = action.payload;
        },
        setReviewError(state, action) {
            state.reviewError = action.payload;
        },
        setAddReviewLoading: (state, action) => { state.addReviewLoading = action.payload },
        setDeleteReviewLoading: (state, action) => { state.deleteReviewLoading = action.payload },
    }
});

export const {
    setProductReviews, setReviewsLoading, setReviewError,
    setAddReviewLoading, setDeleteReviewLoading,
} = productReviewSlice.actions;
export default productReviewSlice.reducer;