// features/review/state/review.slice.js
import { createSlice } from "@reduxjs/toolkit";

const storeReviewSlice = createSlice({
    name: 'storeReview',
    initialState: {
        storeReviews: [],
        reviewsLoading: false,
        reviewError: null,

        addReviewLoading: false,
        deleteReviewLoading: false,
    },
    reducers: {
        setStoreReviews(state, action) {
            state.storeReviews = action.payload;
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
    setStoreReviews, setReviewsLoading, setReviewError,
    setAddReviewLoading, setDeleteReviewLoading,
} = storeReviewSlice.actions;
export default storeReviewSlice.reducer;