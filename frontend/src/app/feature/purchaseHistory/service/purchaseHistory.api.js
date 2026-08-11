import { AxiosInstance } from "../../../lib/axios.js";

export const getPurchaseHistory = async () => {
    try {
        const res = await AxiosInstance.get('/purchase/history/v1/get-purchase-history')
        return res.data
    } catch (error) {
        console.error(error);
        throw new Error(error.response?.data?.message ?? "Something went wrong");
    }
}