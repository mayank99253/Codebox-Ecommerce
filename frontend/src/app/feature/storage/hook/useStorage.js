import { useDispatch } from "react-redux"
import { setDownloadUrl, setDownloadUrlError, setDownloadUrlLoading, setUploadKey, setUploadKeyError, setUploadKeyLoading } from "../state/storage.slice.js"
import { attachFilesToProduct, getDownloadUrl, getUploadUrl, uploadFileToB2 } from "../services/storage.api.js"
import { toast } from "react-hot-toast"

export const useStorage = () => {
    const dispatch = useDispatch();

    const handleSellerUpload = async (productId, file ,onProgress) => {
        try {
            dispatch(setUploadKeyLoading(true));
            dispatch(setUploadKeyError(null));

            const contentType = file.type || "application/octet-stream"; // ✅ ek hi jagah decide

            const { uploadUrl, key } = await getUploadUrl(file.name, contentType);       // backend ko ye bhejo

               await uploadFileToB2(uploadUrl, file, contentType, onProgress); 

            await attachFilesToProduct(productId, key);
            dispatch(setUploadKey(key));
        } catch (error) {
            toast.error(error.message);
            console.log(error)
            dispatch(setUploadKeyError(error.message));
        } finally {
            dispatch(setUploadKeyLoading(false));
        }
    }
    const handleGetDownloadUrl = async (productId) => {
        try {
            dispatch(setDownloadUrlLoading(true));
            dispatch(setDownloadUrlError(null));
            const {downloadUrl} = await getDownloadUrl(productId);
            dispatch(setDownloadUrl(downloadUrl));
            window.open(downloadUrl, "_blank");
        } catch (error) {
            toast.error(error.message);
            dispatch(setDownloadUrlError(error.message));
        } finally {
            dispatch(setDownloadUrlLoading(false))
        }
    }

    return {
        handleGetDownloadUrl,
        handleSellerUpload
    }
}