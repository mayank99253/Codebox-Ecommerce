import {createSlice} from '@reduxjs/toolkit';

const variantSlice = createSlice({
    name: 'variant',
    initialState: {
        variants: [],
        loading: false,
        error: null,
    },
    reducers: {
        setLoading(state, action) {
            state.loading = action.payload;
        },
        setVariant(state, action) {
            state.variants = action.payload;
        },
        setError(state, action) {
            state.error = action.payload;
        },
    },
});

export const {
    setLoading,
    setVariant,
    setError,
} = variantSlice.actions;

export default variantSlice.reducer;
