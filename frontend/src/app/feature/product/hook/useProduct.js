import { useDispatch } from "react-redux"
import { setAllProduct, setError, setLoading } from "../state/product.slice.js"
import { createProduct, getAllProduct } from "../services/product.api.js"
import toast from "react-hot-toast"
import { useCallback } from "react"

export const useProduct = () => {
    const dispatch = useDispatch()

    const handleCreateProduct = async (formData) => {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));
            const data = await createProduct(formData);
            toast.success(data.message);
            return data
        } catch (error) {
            toast.error(error);
            dispatch(setError(error));
        } finally {
            dispatch(setLoading(false))
        }
    }
    
    const handleGetAllProduct = useCallback(async () => {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));
            const data = await getAllProduct();
            dispatch(setAllProduct([...data.products]))
            return data
        } catch (error) {
            toast.error(error);
            dispatch(setError(error));
        } finally {
            dispatch(setLoading(false))
        }
    }, [dispatch])
    
    const handleUpdateProduct = async (formData) => {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));
           
        } catch (error) {
            toast.error(error);
            dispatch(setError(error));
        } finally {
            dispatch(setLoading(false))
        }
    }
    const getProductById = async (formData) => {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));
           
        } catch (error) {
            toast.error(error);
            dispatch(setError(error));
        } finally {
            dispatch(setLoading(false))
        }
    }
    return {
        handleCreateProduct,
        handleGetAllProduct,

        getProductById , handleUpdateProduct 

    }
}