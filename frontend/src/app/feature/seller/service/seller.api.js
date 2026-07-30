import { AxiosInstance } from "../../../lib/axios.js";

export const verifyEmail = async (email) => {
    try {
        const res = await AxiosInstance.post("seller/v1/become-seller/verify-email", { email })
        return res.data
    } catch (error) {
        throw error.response?.data?.message || "Failed To Verify The Email"
    }
}
export const verifyOtp = async (otp) => {
    try {
        const res = await AxiosInstance.post("seller/v1/become-seller/verify-otp", { otp })
        return res.data
    } catch (error) {
        throw error.response?.data?.message || "Failed To Verify The OTP"
    }
}
export const sellerRegister = async (formData) => {
    try {
        const res = await AxiosInstance.post("seller/v1/become-seller/register",
            formData, {
            headers: { 'Content-Type': "multipart/form-data" }
        })
        return res.data
    } catch (error) {
        throw error.response?.data?.message || "Failed To Register as Seller"
    }
}
export const getSeller = async () => {
    try {
        const res = await AxiosInstance.get("seller/v1/get-seller")
        return res.data
    } catch (error) {
        throw error.response?.data?.message || "Failed To Fetch Seler"
    }
}