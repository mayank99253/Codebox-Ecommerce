import { useDispatch } from "react-redux";
import { setOrderLoading, setOrderError } from "../state/order.slice.js"
import { createOrder, verifyPayment } from "../services/order.api.js"

export const useOrder = () => {
    const dispatch = useDispatch()

    const handleCreateOrder = async (productId ,user) => {
        try {
            dispatch(setOrderError(null))
            dispatch(setOrderLoading(true))
            const orderData = await createOrder(productId);
            if (!orderData.success) {
                dispatch(setOrderError("Order creation failed"))
                dispatch(setOrderLoading(false))
                return;
            }

            const options = {
                key: orderData.key,
                amount: orderData.amount,
                currency: orderData.currency,
                name: "Codebox",
                description: "Code Purchase",
                order_id: orderData.orderId,
                handler: async (response) => {
                    try {
                        const verifyData = await verifyPayment({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        });

                        if (verifyData.success) {
                            dispatch(setOrderError(null));
                        } else {
                            dispatch(setOrderError("Payment verification failed"))
                        }
                    } catch (err) {
                        dispatch(setOrderError("Payment verification failed"))
                    }
                },
                prefill: {
                    name: user?.fullname,
                    email: user?.email,
                },
                theme: { color: "#000000" },
            };

            const razorpayObj = new window.Razorpay(options);
            razorpayObj.open();
        } catch (error) {
            dispatch(setOrderError(error.message))
        } finally {
            dispatch(setOrderLoading(false))
        }
    }

    return {
        handleCreateOrder
    }
}