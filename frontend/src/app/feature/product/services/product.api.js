import {AxiosInstance} from "../../../lib/axios.js"

export const createProduct = async (formData) => {
    try {
        const res = await AxiosInstance.post('/product/v1/create-product', formData , {
            headers : {"Content-Type" : "multipart/form-data"}
        });
        return res.data
    } catch (error) {
        throw error?.response?.data?.message || "Failed To create Product"
    }
}
export const getAllProduct = async () => {
    try {
        const res = await AxiosInstance.get('/product/v1/all-product')
        return res.data
    } catch (error) {
        throw error?.response?.data?.message || "Failed To Fetch Product"
    }
}
