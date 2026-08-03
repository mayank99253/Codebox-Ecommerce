import { useDispatch } from "react-redux";
import {  setLoading, setError, setAddPackage, setAddPackageLoading, setAddPackageError, setAllProduct } from "../state/package.slice.js"
import {createPackage , getPackage} from "../service/package.api.js"
import toast from "react-hot-toast";
import { useCallback } from "react";

export const usePackage = ()=>{
    const dispatach = useDispatch();

    const handleCreatePackage = async (productId)=>{
        try {
            dispatach(setAddPackageLoading(true));
            dispatach(setAddPackageError(null));
            const data = await createPackage(productId);
            toast.success(data.message || "Product added to package successfully");
            dispatach(setAddPackage(data));
        } catch (error) {
            toast.error(error || "Failed to add product to package");
            dispatach(setAddPackageError(error));
        } finally {
            dispatach(setAddPackageLoading(false));
        }
    }

    const handleGetPackage = useCallback(async () => {
        try {
            dispatach(setLoading(true));
            const data = await getPackage();
            dispatach(setAllProduct(data.package));
        } catch (error) {
            toast.error(error || "Failed to fetch package");
            dispatach(setError(error));
        } finally {
            dispatach(setLoading(false));
        }
    }, [dispatach]);

    return {
        handleCreatePackage,
        handleGetPackage
    }
}