import { useDispatch } from "react-redux"
import { setDownloadUrl, setDownloadUrlError, setDownloadUrlLoading, setUploadKey, setUploadKeyError, setUploadKeyLoading } from "../state/storage.slice.js"
import { attachFilesToProduct, getDownloadUrl, getUploadUrl, uploadFileToB2 } from "../services/storage.api.js"
import { toast } from "react-hot-toast"

export const useStorage = () => {
    const dispatch = useDispatch();

    const handleSellerUpload = async (productId, file ,onProgress) => {
        dispatch(setUploadKeyLoading(true));
    dispatch(setUploadKeyError(null));

    const contentType = file.type || "application/octet-stream";

    // Step 1: Get presigned upload URL
    let uploadUrl, key;
    try {
        const result = await getUploadUrl(file.name, contentType);
        uploadUrl = result.uploadUrl;
        key = result.key;
    } catch (error) {
        console.error("getUploadUrl failed:", error);
        toast.error(error.message || "Failed to generate upload URL");
        dispatch(setUploadKeyError(error.message));
        dispatch(setUploadKeyLoading(false));
        return;
    }

    // Step 2: Upload file to B2
    try {
        await uploadFileToB2(uploadUrl, file, contentType, onProgress);
    } catch (error) {
        console.error("uploadFileToB2 failed:", error);
        toast.error(error.message || "Failed to upload file to storage");
        dispatch(setUploadKeyError(error.message));
        dispatch(setUploadKeyLoading(false));
        return;
    }

    // Step 3: Attach file to product
    try {
        await attachFilesToProduct(productId, key);
        dispatch(setUploadKey(key));
    } catch (error) {
        console.error("attachFilesToProduct failed:", error);
        toast.error(error.message || "Failed to link file to product");
        dispatch(setUploadKeyError(error.message));
        dispatch(setUploadKeyLoading(false));
        return;
    }

    dispatch(setUploadKeyLoading(false));
    }
    const handleGetDownloadUrl = async (productId) => {
        try {
            dispatch(setDownloadUrlLoading(true));
            dispatch(setDownloadUrlError(null));
            const {downloadUrl} = await getDownloadUrl(productId);
            if (!downloadUrl) throw new Error("Download url missing in response");
            dispatch(setDownloadUrl(downloadUrl));
            window.open(downloadUrl, "_blank", "noopener,noreferrer");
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