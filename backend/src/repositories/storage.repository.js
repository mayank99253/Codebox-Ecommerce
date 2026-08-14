import { PutObjectCommand, GetObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import { b2Client } from "../config/b2Client.js"
import { ENV } from "../config/env.js"

export const generateUploadUrl = async (key, contentType) => {
    try {
        const command = new PutObjectCommand({
            Bucket: ENV.B2_BUCKET_NAME,
            Key: key,
            ContentType: contentType,
        });
        const signedUrl = await getSignedUrl(b2Client, command, { expiresIn: 300 }); // expires in 5 min
        return signedUrl;
    } catch (error) {
        console.error(error);
        throw error
    }
}

export const generateDownloadUrl = async (key) => {
    try {
        const command = new GetObjectCommand({
            Bucket: ENV.B2_BUCKET_NAME,
            Key: key
        });
        const signedUrl = await getSignedUrl(b2Client, command, { expiresIn: 600 }); // expires in 10 min
        return signedUrl;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const checkFileExists = async (key) => {
    try {
        const command = new HeadObjectCommand({
            Bucket: ENV.B2_BUCKET_NAME,
            Key: key
        });
        const result = await b2Client.send(command);
        return {
            exists: true,
            size: result.ContentLength
        }
    } catch (error) {
        if (error.name === 'NotFound') return { exists: false };
        console.error(error);
        throw error
    }
}
