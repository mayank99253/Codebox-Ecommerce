import { createSlice } from "@reduxjs/toolkit";

const purchaseHistorySlice = createSlice({
    name:"purchaseHistory",
    initialState:{
        purchaseHistory :[],
        purchaseHistoryLoading : false,
        purchaseHistoryError :null
    },
    reducers :{
        setPurchaseHistory :(state, action)=> {state.purchaseHistory = action.payload},
        setPurchaseHistoryLoading : (state, action) => {state.purchaseHistoryLoading = action.payload},
        setPurchaseHistoryError : (state, action) => {state.purchaseHistoryError = action.payload},
}
}) 
export const {setPurchaseHistory, setPurchaseHistoryError, setPurchaseHistoryLoading} = purchaseHistorySlice.actions
export default purchaseHistorySlice.reducer