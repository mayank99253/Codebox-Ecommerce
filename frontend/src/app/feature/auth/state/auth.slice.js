import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",
    initialState:{
        user :null,
        error :null,
        loading : false,
        isLogin : false,
        isSigning : false,
        resetPassLoading : false,
        headersToken : null,
        
    },
    reducers:{
        setUser : (state,action)=>{state.user = action.payload},
        setLoading : (state,action)=>{state.loading = action.payload},
        setResetPassLoading : (state,action)=>{state.resetPassLoading = action.payload},
        setIsLogin : (state,action)=>{state.isLogin= action.payload},
        setIsSigning: (state,action)=>{state.isSigning= action.payload},
        setError : (state,action)=>{state.error = action.payload},
        setHeadersToken : (state,action)=>{state.headersToken = action.payload},
    },
})

export const { setError , setLoading , setUser , setIsLogin ,setResetPassLoading ,setIsSigning , setHeadersToken} = authSlice.actions;
export default authSlice.reducer