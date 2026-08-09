import { createSlice } from "@reduxjs/toolkit";

const featureSlice = createSlice({
    name: 'feature',
    initialState: {
        currentProduct: [],
        productLoading: false,
        productError: null,
        allProducts: [],
        allProductsLoading: false,

        sellerById : null,
        sellerProducts : [],
        sellerLaoding: false,
    },
    reducers: {
        setCurrentProduct(state, action) {
            state.currentProduct = action.payload;
        },
        setProductLoading(state, action) {
            state.productLoading = action.payload;
        },
        setProductError(state, action) {
            state.productError = action.payload;
        },
        setAllProducts: (state, action) => { state.allProducts = action.payload },
        setAllProductsLoading: (state, action) => { state.allProductsLoading = action.payload },

        setSellerById: (state, action) => { state.sellerById = action.payload },
        setSellerProducts: (state, action) => { state.sellerProducts = action.payload },
        setSellerLaoding: (state, action) => { state.sellerLaoding = action.payload },
    }
});

export const { setCurrentProduct, setProductError, setProductLoading , setAllProducts , setAllProductsLoading,
    setSellerById , setSellerProducts , setSellerLaoding ,
} = featureSlice.actions;
export default featureSlice.reducer;