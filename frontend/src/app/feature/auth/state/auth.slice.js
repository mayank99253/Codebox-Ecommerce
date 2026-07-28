import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",
    initialState:{
        user :null,
        error :null,
        loading : false,
        isLogin : false,
        isSigning : false,
        
    },
    reducers:{
        setUser : (state,action)=>{state.user = action.payload},
        setLoading : (state,action)=>{state.loading = action.payload},
        setIsLogin : (state,action)=>{state.isLogin= action.payload},
        setIsSigning: (state,action)=>{state.isSigning= action.payload},
        setError : (state,action)=>{state.error = action.payload},
    },
})

export const { setError , setLoading , setUser , setIsLogin , setIsSigning} = authSlice.actions;
export default authSlice.reducer