import { useDispatch } from "react-redux"
import { setAllProducts, setAllProductsLoading, setCurrentProduct, setProductError, setProductLoading } from '../state/feature.slice.js'
import { getAllProducts, getProductById } from "../service/feature.api.js"
import { toast } from "react-hot-toast"
import { useCallback } from "react"

export const useFeature = () => {
    const dispatch = useDispatch();

    const handleGetProductById = async (productId) => {
        try {
            dispatch(setProductLoading(true));
            dispatch(setProductError(null));
            const data = await getProductById(productId);
            dispatch(setCurrentProduct([...data.fullProduct]));
            return data.fullProduct;
        } catch (error) {
            dispatch(setProductError(error));
            toast.error(error);
        } finally {
            dispatch(setProductLoading(false))
        }
    }

    const handleGetAllProducts = useCallback(async () => {
        try {
            dispatch(setAllProductsLoading(true));
            dispatch(setProductError(null));
            const data = await getAllProducts()
            dispatch(setAllProducts([...data.variantProduct]));
            return data
        } catch (error) {
            dispatch(setProductError(error));
        } finally {
            dispatch(setAllProductsLoading(false))
        }
    }, [dispatch])

    return {
        handleGetProductById,
        handleGetAllProducts
    }
}