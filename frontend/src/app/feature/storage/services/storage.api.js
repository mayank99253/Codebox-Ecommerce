import axios from 'axios';
import { AxiosInstance } from '../../../lib/axios.js'

export const getUploadUrl = async (fileName, contentType) => {
    try {
        const res = await AxiosInstance.post('/storage/v1/upload-product', { fileName, contentType });
        console.log(res.data)
        return res.data
    } catch (error) {
        console.error(error)
        throw new Error(error?.response?.data?.message || "Failed To Upload Product Folder")
    }
}

export const uploadFileToB2 = async (uploadUrl, file, contentType, onProgress) => {
    try {
        await axios.put(uploadUrl, file, {
            headers: { "Content-Type": contentType },
            onUploadProgress: (e) => {
                if (onProgress && e.total) {
                    onProgress(Math.round((e.loaded * 100) / e.total));
                }
            }
        });
    } catch (error) {
        console.error(error);
        throw new Error("Failed to upload file to storage");
    }
}
export const getDownloadUrl = async (productId) => {
    try {
        const res = await AxiosInstance.post('/storage/v1/download-product', { productId });
        return res.data
    } catch (error) {
        console.error(error)
        throw new Error(error?.response?.data?.message || "Failed To Get Download Url")
    }
}
export const attachFilesToProduct = async (productId, fileKey) => {
    try {
        const res = await AxiosInstance.patch(`/storage/v1/${productId}/attach-files`, { fileKey });
        return res.data
    } catch (error) {
        console.error(error)
        throw new Error(error?.response?.data?.message || "Failed To Attach Files")
    }
}