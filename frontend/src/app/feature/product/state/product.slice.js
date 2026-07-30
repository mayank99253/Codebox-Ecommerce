import { createSlice } from '@reduxjs/toolkit';

const productSlice = createSlice({
    name: 'product',
    initialState: {
        allProduct: [],
        loading: false,
        error: null,
    },
  reducers: {
    setLoading : (state , action)=> {state.loading = action.payload},
    setError : (state , action)=> {state.error = action.payload},
    setAllProduct : (state , action)=> {state.allProduct = action.payload},
  }
});

export const {setError , setLoading , setAllProduct} = productSlice.actions;
export default productSlice.reducer;