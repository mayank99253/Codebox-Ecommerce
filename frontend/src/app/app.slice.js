import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./feature/auth/state/auth.slice.js";
import sellerSlice from "./feature/seller/state/seller.slice.js";
import productSlice from './feature/product/state/product.slice.js'
export const store = configureStore({
    reducer:{
        auth: authSlice,
        seller : sellerSlice,
        product : productSlice,
    }
})