import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    title: {
        type : String,
        required : true,
    },
    description :{
        type :String,
        required : true,
    },
    seller : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'user',      
    },
    price :{
        amount : {
            type : String,
            required : true
        },
        currency : {
            type : String,
            enum : ["USD",'EUR','GBP','JPY','INR'],
            default : "INR"
        }
    },
    CoverImage : {
        type :  String,
        required : true
    }
})