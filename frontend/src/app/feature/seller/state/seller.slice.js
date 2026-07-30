import { createSlice } from "@reduxjs/toolkit";

const sellerSlice = createSlice({
    name : 'seller',
    initialState:{
        seller :null,
        isSellerSigning : false,
        isLoading :false,
        error:null,
        userVerified : null
    },
    reducers : {
        setSeller : (state , action)=>{state.seller =action.payload },
        setError : (state , action)=>{state.error =action.payload },
        setIsLoading : (state , action)=>{state.isLoading =action.payload },
        setUserVerified : (state , action)=>{state.userVerified=action.payload },
        setIsSellerSigning: (state , action)=>{state.isSellerSigning=action.payload },
    },
});

export const {setError , setIsLoading ,setSeller , setUserVerified , setIsSellerSigning} = sellerSlice.actions;
export default sellerSlice.reducer