import { AxiosInstance } from "../../../lib/axios.js";

export const setPassword = async (newPassword, confiemPassword) => {
    try {
        const res = await AxiosInstance.post('/profile/v1/set-password', { newPassword, confiemPassword });
        return res.data
    } catch (error) {
        throw new Error(error.response?.data?.message || "Something went wrong");
    }
}

export const updateProfile= async (fullname , email) => {
    try {
        const res = await AxiosInstance.post('/profile/v1/update-profile', { fullname , email });
        return res.data
    } catch (error) {
        throw new Error(error.response?.data?.message || "Something went wrong");
    }
}

export const changePassword= async (oldPassword,newPassword, confiemPassword) => {
    try {
        const res = await AxiosInstance.post('/profile/v1/change-password', {oldPassword, newPassword, confiemPassword });
        return res.data
    } catch (error) {
        throw new Error(error.response?.data?.message || "Something went wrong");
    }
}