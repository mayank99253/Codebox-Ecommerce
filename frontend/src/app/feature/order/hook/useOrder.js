import { useDispatch } from "react-redux";
import { setOrderLoading, setOrderError, setGetAllOrdersLoading, setGetAllOrdersError, setGetAllOrders, clearCart } from "../state/order.slice.js"
import { checkoutCart, createOrder, getAllOrders, verifyPayment } from "../services/order.api.js"
import { useCallback } from "react";
import toast from "react-hot-toast"

export const useOrder = () => {
    const dispatch = useDispatch()

    const handleCreateOrder = async (productId, user) => {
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
                            toast.error("Payment verification failed")
                        }
                    } catch (err) {
                        dispatch(setOrderError("Payment verification failed"))
                        toast.error("Payment verification failed")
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
            toast.error(error.message)
            dispatch(setOrderError(error.message))
        } finally {
            dispatch(setOrderLoading(false))
        }
    }
    const handleCheckoutCart = async (user) => {
        try {
            dispatch(setOrderError(null))
            dispatch(setOrderLoading(true))
            const orderData = await checkoutCart();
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
                description: "Cart Purchase",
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
                            dispatch(clearCart());
                        } else {
                            dispatch(setOrderError("Payment verification failed"))
                            toast.error("Payment verification failed")
                        }
                    } catch (err) {
                        dispatch(setOrderError("Payment verification failed"))
                        toast.error("Payment verification failed")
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
            toast.error(error.message)
            dispatch(setOrderError(error.message))
        } finally {
            dispatch(setOrderLoading(false))
        }
    }
    const handleGetAllOrders = useCallback(async () => {
        try {
            dispatch(setGetAllOrdersLoading(true));
            dispatch(setGetAllOrdersError(null));
            const data = await getAllOrders();
            dispatch(setGetAllOrders([...data.orders]));
            return data
        } catch (error) {
            toast.error(error.message)
            dispatch(setGetAllOrdersError(error.message));
        } finally {
            dispatch(setGetAllOrdersLoading(false));
        }
    }, [dispatch])

    return {
        handleCreateOrder,
        handleGetAllOrders,
        handleCheckoutCart,
    }
}