import { useDispatch } from "react-redux";
import {setError, setIsLogin, setIsSigning, setLoading , setUser} from "../state/auth.slice.js"
import {register, login , logout , getUser} from "../service/auth.api.js"
import toast from "react-hot-toast";
import { useCallback } from "react";

export const useAuth = ()=>{

    const dispatch = useDispatch();

    const handleResgiter = async ({fullname , email , contact , password}) => {
        try {
            dispatch(setError(null))
            dispatch(setIsSigning(true))
            const data= await register({fullname , email , contact , password});
            dispatch(setUser(data.user));
            toast.success("Account created Successfully")
            await handleGetUser()
            return data
        } catch (error) {
            toast.error(error)
            dispatch(setError(error.response?.message))
        }finally{
            dispatch(setIsSigning(false))
        }
    }
    const handleLogin = async ({identifier , password}) => {
        try {
            dispatch(setError(null))
            dispatch(setIsLogin(true))
            const data= await login({ identifier, password});
            dispatch(setUser(data.user));
            toast.success("User Login Successfully")
            await handleGetUser()
            return data
        } catch (error) {
            toast.error("Failed to Login")
            dispatch(setError(error.response?.message))
        }finally{
            dispatch(setIsLogin(false))
        }
    }
    const handleLogout = async () => {
        try {
            dispatch(setError(null))
            dispatch(setLoading(true))
            const data= await logout()
            dispatch(setUser(null));
            toast.success("User Logout Successfully")
            return data
        }catch (error) {
            toast.error(error.response?.message || "Failed To Logout")
            dispatch(setError(error.response?.message))
        }finally{
            dispatch(setLoading(false))
        }
    }
    const handleGetUser = useCallback(async () => {
        try {
            dispatch(setError(null))
            dispatch(setLoading(true))
            const data= await getUser()
            dispatch(setUser(data));
            return data
        }catch (error) {
            toast.error(error.response?.message || "Failed To Get User, Please Login....")
            dispatch(setError(error.response?.message))
        }finally{
            dispatch(setLoading(false))
        }
    },[dispatch])

    return {
        handleGetUser ,
        handleLogin,
        handleLogout,
        handleResgiter
    } 
}