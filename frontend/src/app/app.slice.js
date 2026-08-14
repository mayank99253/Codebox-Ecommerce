import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./feature/auth/state/auth.slice.js";
import sellerSlice from "./feature/seller/state/seller.slice.js";
import productSlice from './feature/product/state/product.slice.js'
import variantSlice from './feature/variant/state/variant.slice.js'
import featureSlice from './feature/feature/state/feature.slice.js'
import packageSlice from "./feature/package/state/package.slice.js";
import orderSlice from "./feature/order/state/order.slice.js"
import profileSlice from "./feature/profile/state/profile.state.js"
import productReviewSlice from './feature/productReview/state/productReview.slice.js'
import storeReviewSlice from './feature/storeReview/state/storeReview.slice.js'
import purchaseHistorySlice from "./feature/purchaseHistory/state/purchaseHistory.state.js"
import storageSlice from "./feature/storage/state/storage.slice.js";

export const store = configureStore({
    reducer:{
        auth: authSlice,
        seller : sellerSlice,
        product : productSlice,
        variant : variantSlice,
        feature : featureSlice,
        package : packageSlice,
        order : orderSlice,
        profile : profileSlice,
        productReview :productReviewSlice,
        storeReview : storeReviewSlice,
        purchaseHistory : purchaseHistorySlice,
        storage : storageSlice
    }
})