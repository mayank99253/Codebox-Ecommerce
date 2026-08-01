import {useDispatch} from "react-redux";
import { setLoading , setError , setVariant } from "../state/variant.slice";
import { addVariant , uploadDemoVideo } from "../service/variant.api";
import {toast} from "react-hot-toast"
export const useVariant = () => {
    const dispatch = useDispatch();

    const handleAddVariant = async (productId , formData) => {
        try {
            dispatch(setError(null));
            dispatch(setLoading(true));
            const data = await addVariant(productId ,formData);
            toast.success(data.message)
            return data
        } catch (error) {
            toast.error(error)
            dispatch(setError(error.message));
        } finally {
            dispatch(setLoading(false));
        }
    };
    
    const handleUploadDemoVideo = async (productId ,formData) => {
        try {
            dispatch(setError(null));
            dispatch(setLoading(true));
            const data = await uploadDemoVideo(productId ,formData);
            toast.success(data.message)
            return data
        } catch (error) {
            toast.error(error)
            dispatch(setError(error.message));
        } finally {
            dispatch(setLoading(false));
        }
    };

    return {
        handleAddVariant,
        handleUploadDemoVideo,
    };
};
