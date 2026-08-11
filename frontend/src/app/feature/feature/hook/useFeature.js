import { useDispatch } from "react-redux"
import { setAllProducts, setAllProductsLoading, setCurrentProduct, setProductError, setProductLoading, setSellerById, setSellerLaoding, setSellerProducts } from '../state/feature.slice.js'
import { getAllProducts, getProductById, getSellerById } from "../service/feature.api.js"
import { toast } from "react-hot-toast"
import { useCallback } from "react"
import { setOrderError } from "../../order/state/order.slice.js"

export const useFeature = () => {
    const dispatch = useDispatch();

    const handleGetProductById = async (productId) => {
        try {
            dispatch(setProductLoading(true));
            dispatch(setProductError(null));
            const data = await getProductById(productId);
            dispatch(setCurrentProduct([...data.fullProduct]));
            return data.message;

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
            return data.message
        } catch (error) {
            dispatch(setProductError(error));
        } finally {
            dispatch(setAllProductsLoading(false))
        }
    }, [dispatch])

    const handleGetSellerById = async (sellerId) => {
          try {
            dispatch(setSellerLaoding(true));
            dispatch(setProductError(null));
            dispatch(setOrderError(null));
            const data = await getSellerById(sellerId);
            dispatch(setSellerById(data.seller));
            dispatch(setSellerProducts([...data.products]));
            return data.message;
        } catch (error) {
            dispatch(setProductError(error));
            toast.error(error);
        } finally {
            dispatch(setSellerLaoding(false))
        }
    }

    return {
        handleGetProductById,
        handleGetAllProducts,
        handleGetSellerById
    }
}