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
        console.log(error);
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