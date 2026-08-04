import { AxiosInstance } from "../../../lib/axios.js";


 export const createPackage = async (productId) => {
    try {
        const response = await AxiosInstance.post(`/package/v1/add-product/${productId}`);
    return response.data;
    } catch (error) {
        console.error("Error creating package:", error);
        throw error.response?.data?.message || "failed to add in the package.";
    }
  }

export const getPackage = async () => {
    try {
        const response = await AxiosInstance.get('/package/v1/get-package');
        return response.data;
    } catch (error) {
        console.error("Error fetching package:", error);
        throw error.response?.data?.message || "failed to fetching the package.";
    }
  }


