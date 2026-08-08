import {AxiosInstance} from "../../../lib/axios.js"

export const createOrder = async (productId) => {
    try {
        const res = await AxiosInstance.post('/order/v1/create-order',{productId});
        return res.data
    } catch (error) {
        console.error(error);
        throw new Error(error.response?.data?.message || 'Failed to Create Order')
    }
}
export const verifyPayment = async (paymentData) => {
    try {
        const res = await AxiosInstance.post('/order/v1/verify-payment', paymentData);
        return res.data
    } catch (error) {
        console.error(error);
        throw new Error(error.response?.data?.message || 'Failed to Create Order')
    }
}
export const checkoutCart = async () => {
    try {
        const res = await AxiosInstance.post('/order/v1/checkout-cart');
        return res.data
    } catch (error) {
        console.error(error);
        throw new Error(error.response?.data?.message || 'Failed to Create Order')
    }
}
export const getAllOrders = async () => {
    try {
        const res = await AxiosInstance.get('/order/v1/get-all-orders');
        return res.data
    } catch (error) {
        console.error(error);
        throw new Error(error.response?.data?.message || 'Failed to Create Order')
    }
}