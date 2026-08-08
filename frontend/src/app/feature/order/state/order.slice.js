import { createSlice } from '@reduxjs/toolkit'

const orderSlice = createSlice({
    name: 'order',
    initialState: {
        orderLoading: false,
        orderError: null,
        getAllOrders: [],
        getAllOrdersLoading: false,
        getAllOrdersError: null,
    },
    reducers: {
        clearCart: (state) => {
            state.items = [];
        },
        setOrderLoading: (state, action) => { state.orderLoading = action.payload },
        setOrderError: (state, action) => { state.orderError = action.payload },
        setGetAllOrders: (state, action) => { state.getAllOrders = action.payload },
        setGetAllOrdersLoading: (state, action) => { state.getAllOrdersLoading = action.payload },
        setGetAllOrdersError: (state, action) => { state.getAllOrdersError = action.payload },
    },
})

export const {clearCart, setOrderLoading, setOrderError, setGetAllOrdersLoading,setGetAllOrders, setGetAllOrdersError } = orderSlice.actions;
export default orderSlice.reducer
