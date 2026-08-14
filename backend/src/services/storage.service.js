import { generateUploadUrl, generateDownloadUrl } from "../repositories/storage.repository.js";
import crypto from 'crypto'

export const getUploadUrlForSeller = async (sellerId, fileName, contentType) => {
    try {
        const key = `seller/${sellerId}/${crypto.randomUUID()}-${fileName}`;
        const uploadUrl = await generateUploadUrl(key, contentType);
        return { uploadUrl, key }
    } catch (error) {
        console.error(error);

    }
};

export const getDownloadUrlForBuyer = async (fileKey) => {
    try {
        const downloadUrl = await generateDownloadUrl(fileKey);
        return downloadUrl;
    } catch (error) {
        console.error(error);
    }
}
