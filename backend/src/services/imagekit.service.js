import ImageKit, { toFile } from "@imagekit/nodejs"
import { ENV } from "../config/env.js"
import fs from 'fs'

const client = new ImageKit({
    privateKey : ENV.IMAGEKIT_PRIVATE_KEY
});

export const uploadFiles = async({fileBuffer , folderName , fileName})=>{
    try {
        const imageFile = await client.files.upload({
            file : await toFile(Buffer.from(fileBuffer) , fileName),
            folder : folderName,
            fileName :fileName
        });
        return imageFile;
    } catch (error) {
        console.error(error);
        throw error
    }
}
export const uploadVideo = async({filePath , folderName , fileName})=>{
    try {
        const videoFile = await client.files.upload({
            file :  fs.createReadStream(filePath),
            folder : folderName,
            fileName :fileName
        });
        return videoFile;
    } catch (error) {
        console.error(error);
        throw error
    }
}