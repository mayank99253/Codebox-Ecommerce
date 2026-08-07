import { createSlice } from "@reduxjs/toolkit";

const profileSlice = createSlice({
    name: "profile",
    initialState:{
        passwordLoading : false,
        profileLoading : false,
        
    },
    reducers:{
        setError : (state,action)=>{state.error = action.payload},
        setPasswordLoading : (state,action)=>{state.passwordLoading = action.payload},
        setProfileLoading : (state,action)=>{state.profileLoading = action.payload},
    },
})

export const { setError ,setPasswordLoading , setProfileLoading} = profileSlice.actions;
export default profileSlice.reducer