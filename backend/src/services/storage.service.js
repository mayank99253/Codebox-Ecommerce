import { generateUploadUrl, generateDownloadUrl } from "../repositories/storage.repository.js";
import crypto from 'crypto'

export const getUploadUrlForSeller = async (sellerId, fileName, contentType) => {
        const key = `seller/${sellerId}/${crypto.randomUUID()}-${fileName}`;
        const uploadUrl = await generateUploadUrl(key, contentType);
        return { uploadUrl, key }
};

export const getDownloadUrlForBuyer = async (fileKey) => {
        const downloadUrl = await generateDownloadUrl(fileKey);
        return downloadUrl;
}
