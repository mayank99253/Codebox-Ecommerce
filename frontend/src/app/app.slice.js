import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./feature/auth/state/auth.slice.js";

export const store = configureStore({
    reducer:{
        auth: authSlice
    }
})