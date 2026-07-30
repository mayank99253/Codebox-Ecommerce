import { useDispatch } from "react-redux";
import {setSeller , setIsLoading , setError, setUserVerified, setIsSellerSigning} from "../state/seller.slice.js"
import { getSeller, sellerRegister, verifyEmail, verifyOtp } from "../service/seller.api.js";
import toast from "react-hot-toast";
import { useCallback } from "react";

export const useSeller = ()=>{
    const dispatch = useDispatch();

    const handleVerifyEmail = async(email)=>{
        try {
            dispatch(setError(null))
            dispatch(setIsLoading(true));
            const data = await verifyEmail(email);
            toast.success("OTP Send Successfully")
            return data;
        } catch (error) {
            toast.error(error);
            dispatch(setError(error))
        }finally{
            dispatch(setIsLoading(false))
        }
    }
    const handleVerifyOtp = async(otp)=>{
        try {
            dispatch(setError(null))
            dispatch(setIsLoading(true));
            const data = await verifyOtp(otp);
            dispatch(setUserVerified(data.verifiedUser));
            toast.success("OTP Verify Successfully");
            return data;
        } catch (error) {
            toast.error(error);
            dispatch(setError(error))
        }finally{
            dispatch(setIsLoading(false))
        }
    }
    const handleGetSeller = useCallback(async()=>{
        try {
            dispatch(setError(null))
            dispatch(setIsLoading(true));
            const data = await getSeller();
            dispatch(setSeller(data));
            return data;
        } catch (error) {
            toast.error(error);
            dispatch(setError(error))
        }finally{
            dispatch(setIsLoading(false))
        }
    },[dispatch])
    const handleSellerRegister = async(formData)=>{
        try {
            dispatch(setError(null))
            dispatch(setIsSellerSigning(true));
            const data = await sellerRegister(formData);
            dispatch(setUserVerified(data.verifiedUser));
            await handleGetSeller()
            toast.success(data.message);
            return data;
        } catch (error) {
            toast.error(error);
            dispatch(setError(error))
        }finally{
            dispatch(setIsSellerSigning(false))
        }
    }
    
    return {
        handleVerifyEmail,
        handleVerifyOtp,
        handleSellerRegister,
        handleGetSeller,
    }
}