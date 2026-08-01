import {AxiosInstance} from "../../../lib/axios.js"

export const addVariant = async (productId, formData) => {
    try {
        const res = await AxiosInstance.post(`variant/v1/add-variant/${productId}` , formData , {
            headers : {'Content-Type' : 'multipart/form-data'}
        })
        return res.data
    } catch (error) {
        throw error?.response?.data?.message || "Failed To Add Product Varient"
    }
}
export const uploadDemoVideo = async (productId, formData) => {
    try {
        const res = await AxiosInstance.post(`variant/v1/upload-video/${productId}` , formData , {
            headers : {'Content-Type' : 'multipart/form-data'}
        });
        return res.data
    } catch (error) {
        throw error?.response?.data?.message || "Failed To Upload Demo Video"
    }
}