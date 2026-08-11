import {S3Client} from "@aws-sdk/client-s3"
import { ENV } from "../config/env.js"

export const b2Client = new S3Client({
    endpoint : ENV.B2_BUCKET_ENDPOINT,
    region :'eu-central-003',
    credentials : {
        accessKeyId :ENV.B2_KEY_ID,
        secretAccessKey : ENV.B2_APPLICATION_KEY
    }
})