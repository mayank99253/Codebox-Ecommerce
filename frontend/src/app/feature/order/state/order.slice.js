import {createSlice} from '@reduxjs/toolkit'

const orderSlice = createSlice({
    name : 'order',
    initialState:{
        orderLoading : false,
        orderError : null
    },
    reducers : {
        setOrderLoading : (state , action) => {state.orderLoading = action.payload},
        setOrderError : (state , action) => {state.orderError = action.payload},
    },
})

export const  { setOrderLoading , setOrderError} = orderSlice.actions;
export default orderSlice.reducer
