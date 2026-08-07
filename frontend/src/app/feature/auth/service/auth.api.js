import { AxiosInstance } from "../../../lib/axios.js"

export const register = async ({ fullname, email, contact, password, }) => {
    try {
        const res = await AxiosInstance.post('/auth/v1/register', { fullname, email, contact, password })
        return res.data
    } catch (error) {
        throw error.response?.data?.message || "Something went wrong";
    }
}
export const login = async ({ identifier, password, }) => {
    try {
        const res = await AxiosInstance.post('/auth/v1/login', { identifier, password })
        return res.data
    } catch (error) {
        throw error.response?.data?.message || "Something went wrong";
    }
}
export const logout = async () => {
    try {
        const res = await AxiosInstance.post('/auth/v1/logout')
        return res.data
    } catch (error) {
        throw error.response?.data?.message || "Something went wrong";
    }
}
export const getUser = async () => {
    try {
        const res = await AxiosInstance.get('/auth/v1/get-User')
        return res.data
    } catch (error) {
       throw error.response?.data?.message || "Something went wrong";
    }
}
export const verifyEmail= async (email) => {
    try {
        const res = await AxiosInstance.post('/auth/v1/verify-email' ,{email})
        return res.data
    } catch (error) {
       throw error.response?.data?.message || "Something went wrong";
    }
}
export const verifyOtp = async (otp, token) => {
    try {
        const res = await AxiosInstance.post('/auth/v1/verify-otp', { otp }, {
            headers : {Authorization : `Bearer ${token}`}
        })
        return res.data
    } catch (error) {
        throw new Error(error.response?.data?.message || "Something went wrong");
    }
}

export const resetPassword = async (newPassword, confiemPassword, token) => {
    try {
        const res = await AxiosInstance.post('/auth/v1/reset-password', { newPassword, confiemPassword }, {
            headers: { Authorization: `Bearer ${token}` }
        })
        return res.data
    } catch (error) {
        throw new Error(error.response?.data?.message || "Something went wrong");
    }
}
