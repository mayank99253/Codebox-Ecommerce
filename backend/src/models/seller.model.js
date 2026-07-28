import mongoose from "mongoose";
 

const sellerSchema = new mongoose.Schema({
    seller : {
        type : mongoose.Schema.Types.ObjectId,
        ref :"user",
        required : true,
    },
    desciption : {
        type : String
    },
    profile: {
        type : String,
    },
    bannerImage : {
        type : String
    }
})

export const sellerModel = mongoose.model('seller',sellerSchema);