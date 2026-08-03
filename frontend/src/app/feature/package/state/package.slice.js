import { createSlice } from "@reduxjs/toolkit";

const packageSlice = createSlice({
  name: "package",
  initialState: {
    allProduct: null,
    loading: false,
    error: null,
    addPackage : null,
    addPackageLoading : false,
    addPackageError : null,
  },
  reducers : {
    setAllProduct(state, action) {
      state.allProduct = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    setAddPackage(state, action) {
      state.addPackage = action.payload;
    },
    setAddPackageLoading(state, action) {
      state.addPackageLoading = action.payload;
    },
    setAddPackageError(state, action) {
      state.addPackageError = action.payload;
    },
  }
});

export const { setAllProduct, setLoading, setError, setAddPackage, setAddPackageLoading, setAddPackageError } = packageSlice.actions;

export default packageSlice.reducer;